"""Download public Smart Warehouse, Inventory, Stockout/Backorder, and Supply Chain Disruption
datasets across Kaggle, Hugging Face, GitHub, and UCI into 'raw data/'.
"""

from __future__ import annotations

import io
import json
import zipfile
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Iterable

import requests

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "raw data"
RAW_DIR.mkdir(parents=True, exist_ok=True)

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}


def download_file(url: str, dest: Path, timeout: int = 180) -> dict:
    if dest.exists() and dest.stat().st_size > 0:
        print(f"[SKIP] {dest.name} ({dest.stat().st_size:,} bytes)")
        return {"file": dest.name, "status": "skipped", "bytes": dest.stat().st_size, "source": url}

    print(f"[GET]  {dest.name} <- {url}")
    with requests.get(url, headers=HEADERS, stream=True, timeout=timeout, allow_redirects=True) as r:
        r.raise_for_status()
        tmp = dest.with_suffix(dest.suffix + ".part")
        with open(tmp, "wb") as f:
            for chunk in r.iter_content(chunk_size=1024 * 1024):
                if chunk:
                    f.write(chunk)
        tmp.replace(dest)
    size = dest.stat().st_size
    print(f"[DONE] {dest.name} ({size:,} bytes)")
    return {"file": dest.name, "status": "downloaded", "bytes": size, "source": url}


def download_kaggle_zip(slug: str, prefix: str, expected_files: Iterable[str] | None = None) -> list[dict]:
    """Download a public Kaggle dataset zip and extract CSV/tabular files with clean prefix."""
    url = f"https://www.kaggle.com/api/v1/datasets/download/{slug}"
    zip_dest = RAW_DIR / f"{prefix}__archive.zip"

    if not (zip_dest.exists() and zip_dest.stat().st_size > 0):
        print(f"[GET]  Kaggle {slug}")
        with requests.get(url, headers=HEADERS, stream=True, timeout=240, allow_redirects=True) as r:
            r.raise_for_status()
            tmp = zip_dest.with_suffix(".zip.part")
            with open(tmp, "wb") as f:
                for chunk in r.iter_content(chunk_size=1024 * 1024):
                    if chunk:
                        f.write(chunk)
            tmp.replace(zip_dest)
        print(f"[ZIP]  {zip_dest.name} ({zip_dest.stat().st_size:,} bytes)")
    else:
        print(f"[SKIP] {zip_dest.name} ({zip_dest.stat().st_size:,} bytes)")

    results = []
    with zipfile.ZipFile(zip_dest, "r") as zf:
        for member in zf.namelist():
            if member.endswith("/") or not member.lower().endswith((".csv", ".parquet", ".json", ".txt")):
                continue
            base = Path(member).name
            if expected_files is not None and base not in expected_files:
                continue
            # Keep exact PPT filename when core dataset; prefix others for provenance
            out_name = base if prefix == "ppt_core" else f"{prefix}__{base}"
            out_path = RAW_DIR / out_name
            if out_path.exists() and out_path.stat().st_size > 0:
                print(f"[SKIP] {out_path.name} ({out_path.stat().st_size:,} bytes)")
                results.append({"file": out_path.name, "status": "skipped", "bytes": out_path.stat().st_size, "source": f"kaggle:{slug}/{member}"})
                continue
            with zf.open(member) as src, open(out_path, "wb") as dst:
                while True:
                    buf = src.read(1024 * 1024)
                    if not buf:
                        break
                    dst.write(buf)
            size = out_path.stat().st_size
            print(f"[EXT]  {out_path.name} ({size:,} bytes)")
            results.append({"file": out_path.name, "status": "extracted", "bytes": size, "source": f"kaggle:{slug}/{member}"})
    # Remove intermediate zip archive so raw data/ holds clean raw data files (matching PPT note)
    if prefix != "ppt_core" and zip_dest.exists():
        zip_dest.unlink()
    return results


def download_uci_zip(url: str, prefix: str) -> list[dict]:
    print(f"[GET]  UCI {prefix} <- {url}")
    r = requests.get(url, headers=HEADERS, timeout=180, allow_redirects=True)
    r.raise_for_status()
    results = []
    with zipfile.ZipFile(io.BytesIO(r.content), "r") as zf:
        for member in zf.namelist():
            if member.endswith("/"):
                continue
            base = Path(member).name
            out_path = RAW_DIR / f"{prefix}__{base}"
            if out_path.exists() and out_path.stat().st_size > 0:
                results.append({"file": out_path.name, "status": "skipped", "bytes": out_path.stat().st_size, "source": url})
                continue
            with zf.open(member) as src, open(out_path, "wb") as dst:
                dst.write(src.read())
            size = out_path.stat().st_size
            print(f"[EXT]  {out_path.name} ({size:,} bytes)")
            results.append({"file": out_path.name, "status": "extracted", "bytes": size, "source": url})
    return results


def main() -> None:
    manifest: list[dict] = []

    # ------------------------------------------------------------------
    # PLATFORM 1: KAGGLE (Core PPT Dataset + Complementary Warehouse/Disruption Data)
    # ------------------------------------------------------------------
    kaggle_jobs = [
        ("colabsss/intelligent-warehouse-inventory-dataset", "ppt_core"),
        ("colabsss/intelligent-warehouse-operations-dataset", "kaggle_wh_ops"),
        ("likithagedipudi/supply-chain-disruption-and-recovery-dataset", "kaggle_sc_disruption"),
        ("kuldeepjangra/global-supply-chain-disruption-dataset-20152026", "kaggle_global_disruption"),
        ("datasetengineer/logistics-and-supply-chain-dataset", "kaggle_logistics_sc"),
        ("anirudhchauhan/retail-store-inventory-forecasting-dataset", "kaggle_inventory_forecast"),
        ("jayjoshi37/inventory-demand-forecasting-and-stockout-risk", "kaggle_stockout_risk"),
        ("ziya07/strategic-supply-chain-demand-forecasting-dataset", "kaggle_strategic_demand"),
        ("shashwatwork/dataco-smart-supply-chain-for-big-data-analysis", "kaggle_dataco"),
        ("natasha0786/supply-chain-dataset", "kaggle_sc_general"),
        ("felixzhao/productdemandforecasting", "kaggle_wh_demand_1m"),
        ("roshaaann30/retail-supply-chain-analytics-dataset", "kaggle_retail_sc_analytics"),
        ("pratyushakar/rossmann-store-sales", "kaggle_rossmann_1m"),
        ("aslanahmedov/walmart-sales-forecast", "kaggle_walmart_421k"),
        ("kushsheth/backorder-prediction-dataset", "kaggle_kush_backorder"),
    ]

    # ------------------------------------------------------------------
    # PLATFORM 2: HUGGING FACE DATASETS
    # ------------------------------------------------------------------
    direct_jobs = [
        (
            "https://huggingface.co/datasets/rishirajpathak/warehouse-inventory-management/resolve/main/data/warehouse_district_store.csv",
            RAW_DIR / "hf_wh_district_store.csv",
        ),
        (
            "https://huggingface.co/datasets/rishirajpathak/warehouse-inventory-management/resolve/main/data/warehouse_national_central_medical_store.csv",
            RAW_DIR / "hf_wh_national_cms.csv",
        ),
        (
            "https://huggingface.co/datasets/rishirajpathak/warehouse-inventory-management/resolve/main/data/warehouse_regional_warehouse.csv",
            RAW_DIR / "hf_wh_regional.csv",
        ),
        (
            "https://huggingface.co/datasets/electricsheepafrica/nigerian_transport_and_logistics_warehouse_inventory_dispatch/resolve/main/nigerian_transport_and_logistics_warehouse_inventory_dispatch.csv",
            RAW_DIR / "hf_logistics_wh_dispatch.csv",
        ),
        (
            "https://huggingface.co/datasets/IdoTreibatch/supply-chain-analysis-assignment/resolve/main/supply_chain_disruption_recovery.csv",
            RAW_DIR / "hf_sc_disruption_recovery.csv",
        ),
        (
            "https://huggingface.co/datasets/SAMPOQ/supply-chain-10k/resolve/main/sampoq-supply-chain-2026-10-31.csv",
            RAW_DIR / "hf_sampoq_supply_chain_10k.csv",
        ),
        # ------------------------------------------------------------------
        # PLATFORM 3: GITHUB OPEN DATA REPOSITORIES
        # ------------------------------------------------------------------
        (
            "https://raw.githubusercontent.com/h2oai/h2o-tutorials/master/h2o-world-2017/automl/data/product_backorders.csv",
            RAW_DIR / "gh_h2o_product_backorders.csv",
        ),
        (
            "https://raw.githubusercontent.com/IftequarFarooqui/Warehouse-Management-Inventory-Analysis/main/warehouse_stocks.csv",
            RAW_DIR / "gh_warehouse_stocks.csv",
        ),
        (
            "https://raw.githubusercontent.com/rohanchittora/Optimum-Supply-Chain-Prediction/main/Dataset.csv",
            RAW_DIR / "gh_optimum_supply_chain.csv",
        ),
        (
            "https://raw.githubusercontent.com/SrijanMallick/Warehouse-Supply-Chain-Analysis/main/Inventory_SupplyChain_Dataset.csv",
            RAW_DIR / "gh_inventory_supply_chain.csv",
        ),
        (
            "https://raw.githubusercontent.com/sudhanvapops/warehouse_intel/main/data/inventory_demand_forecasting_dataset.csv",
            RAW_DIR / "gh_warehouse_intel_demand.csv",
        ),
        (
            "https://huggingface.co/datasets/VynFi/vynfi-supply-chain-ocel/resolve/main/events/train-00000-of-00001.parquet",
            RAW_DIR / "hf_vynfi_sc__events_train-00000-of-00001.parquet",
        ),
        (
            "https://huggingface.co/datasets/VynFi/vynfi-supply-chain-ocel/resolve/main/anomaly_labels/train-00000-of-00001.parquet",
            RAW_DIR / "hf_vynfi_sc__anomaly_labels_train-00000-of-00001.parquet",
        ),
        (
            "https://huggingface.co/datasets/VynFi/vynfi-supply-chain-ocel/resolve/main/objects/train-00000-of-00001.parquet",
            RAW_DIR / "hf_vynfi_sc__objects_train-00000-of-00001.parquet",
        ),
    ]

    with ThreadPoolExecutor(max_workers=6) as ex:
        futures = []
        for slug, prefix in kaggle_jobs:
            futures.append(("kaggle", slug, ex.submit(download_kaggle_zip, slug, prefix)))
        for url, dest in direct_jobs:
            futures.append(("direct", dest.name, ex.submit(download_file, url, dest)))
        futures.append(("uci", "uci_sku_585", ex.submit(download_uci_zip, "https://archive.ics.uci.edu/static/public/585/stock+keeping+units.zip", "uci_sku_585")))
        futures.append(("uci", "uci_online_retail_ii", ex.submit(download_uci_zip, "https://archive.ics.uci.edu/static/public/502/online+retail+ii.zip", "uci_online_retail_ii")))

        for kind, label, fut in futures:
            try:
                res = fut.result()
                if isinstance(res, list):
                    manifest.extend(res)
                else:
                    manifest.append(res)
            except Exception as exc:
                print(f"[WARN] Failed {kind} ({label}): {exc}")
                manifest.append({"file": label, "status": "failed", "error": str(exc)})

    manifest_path = RAW_DIR / "_raw_manifest.json"
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)

    ok_files = [m for m in manifest if m.get("status") != "failed"]
    print(f"\nCompleted raw acquisition: {len(ok_files)} files ready in {RAW_DIR}")


if __name__ == "__main__":
    main()

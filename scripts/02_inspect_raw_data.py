"""Inspect all downloaded raw datasets in 'raw data/' and emit a structured schema & quality audit."""

from __future__ import annotations

import json
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "raw data"
SCRIPTS_DIR = ROOT / "scripts"


def inspect_file(path: Path) -> dict:
    info: dict = {
        "file": path.name,
        "bytes": path.stat().st_size,
        "ext": path.suffix.lower(),
    }
    try:
        if path.suffix.lower() == ".csv":
            try:
                df = pd.read_csv(path, low_memory=False)
            except UnicodeDecodeError:
                df = pd.read_csv(path, encoding="latin-1", low_memory=False)
        elif path.suffix.lower() in (".xlsx", ".xls"):
            df = pd.read_excel(path)
        elif path.suffix.lower() == ".parquet":
            df = pd.read_parquet(path)
        else:
            info["status"] = "non_tabular_skipped"
            return info

        info["rows"] = int(df.shape[0])
        info["cols"] = int(df.shape[1])
        info["duplicate_rows"] = int(df.duplicated().sum())
        info["total_null_cells"] = int(df.isna().sum().sum())
        info["columns"] = list(df.columns)
        info["dtypes"] = {c: str(df[c].dtype) for c in df.columns}
        info["null_cols"] = {c: int(df[c].isna().sum()) for c in df.columns if df[c].isna().sum() > 0}
        # Sample unique counts for low-cardinality categorical/target columns
        low_card = {}
        for c in df.columns:
            if df[c].dtype == object or str(df[c].dtype) == "category" or df[c].nunique(dropna=True) <= 20:
                vc = df[c].value_counts(dropna=True).head(10).to_dict()
                if len(vc) <= 20:
                    low_card[c] = {str(k): int(v) for k, v in vc.items()}
        info["low_cardinality_samples"] = low_card
        info["status"] = "ok"
    except Exception as exc:
        info["status"] = "error"
        info["error"] = str(exc)
    return info


def main() -> None:
    files = sorted(
        p for p in RAW_DIR.iterdir()
        if p.is_file() and not p.name.startswith("_") and not p.name.endswith(".zip")
    )
    audit = []
    for p in files:
        res = inspect_file(p)
        audit.append(res)
        if res.get("status") == "ok":
            print(
                f"{res['file']:65s} | {res['rows']:>8,} x {res['cols']:<3} | "
                f"nulls={res['total_null_cells']:>7,} | dups={res['duplicate_rows']:>5,}"
            )
        else:
            print(f"{res['file']:65s} | {res.get('status')} | {res.get('error', '')}")

    out_path = SCRIPTS_DIR / "raw_schema_audit.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(audit, f, indent=2)
    print(f"\nSaved full raw schema audit -> {out_path}")


if __name__ == "__main__":
    main()

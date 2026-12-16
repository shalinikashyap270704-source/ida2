import { useEffect, useRef } from "react";
import * as THREE from "three";
import { formatWarehouse, formatZone, getStatusMeta } from "../utils/formatters";

export default function MiniZoneTwin3D({
  stockPct = 13,
  status = "Optimal",
  warehouseId = "WH_04",
  storageZone = "Ambient",
}) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ stockPct, status });
  const meta = getStatusMeta(status);

  useEffect(() => {
    stateRef.current = { stockPct, status };
  }, [stockPct, status]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let renderer;
    let rafId = 0;

    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 3.6, 0.1, 80);
    camera.position.set(5.4, 3.5, 6.1);
    camera.lookAt(0, 0.9, 0);

    scene.add(new THREE.HemisphereLight(0xfffdf8, 0xd4cbb8, 1.4));
    const key = new THREE.DirectionalLight(0xfff3dc, 1.1);
    key.position.set(6, 10, 5);
    scene.add(key);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 10),
      new THREE.MeshStandardMaterial({ color: 0xe6e0d4, roughness: 0.95 })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);
    scene.add(new THREE.GridHelper(16, 12, 0xcac1b0, 0xdcd5c7));

    const padMat = new THREE.MeshStandardMaterial({ color: 0x373c39, roughness: 0.55 });
    const stockMat = new THREE.MeshStandardMaterial({ color: 0x16794f, roughness: 0.52 });
    const centerStack = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.9, 0.98), stockMat);

    [-2.4, 0, 2.4].forEach((x, idx) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.11, 1.32), padMat);
      base.position.set(x, 0.055, 0);
      scene.add(base);

      if (idx === 1) {
        centerStack.position.set(x, 1.05, 0);
        scene.add(centerStack);
      } else {
        const pallet = new THREE.Mesh(
          new THREE.BoxGeometry(1.38, 1.28, 0.96),
          new THREE.MeshStandardMaterial({ color: idx === 0 ? 0xcab08d : 0xd3cbbd, roughness: 0.78 })
        );
        pallet.position.set(x, 0.75, 0);
        scene.add(pallet);
      }
    });

    const cart = new THREE.Group();
    const cartBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.18, 0.88),
      new THREE.MeshStandardMaterial({ color: 0x2a302d, roughness: 0.45 })
    );
    cartBase.position.y = 0.11;
    cart.add(cartBase);

    const cartTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.24, 0.56),
      new THREE.MeshStandardMaterial({ color: 0x14534b, roughness: 0.48 })
    );
    cartTop.position.y = 0.32;
    cart.add(cartTop);

    cart.position.set(-2.0, 0, 1.55);
    scene.add(cart);

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || 500;
      const h = parent?.clientHeight || 184;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = (ms) => {
      rafId = requestAnimationFrame(animate);
      const t = ms * 0.001;
      const cur = stateRef.current;
      const stMeta = getStatusMeta(cur.status);

      const scaleTarget = Math.max(0.08, Math.min(1.12, (cur.stockPct || 20) / 100));
      centerStack.scale.y += (scaleTarget - centerStack.scale.y) * 0.12;
      centerStack.position.y = 0.11 + 0.95 * centerStack.scale.y;
      stockMat.color.setHex(stMeta.hex);

      const speed = cur.status === "Understock" ? 1.45 : 0.72;
      cart.position.x = Math.sin(t * speed) * 2.4;
      camera.position.x = 5.4 + Math.sin(t * 0.25) * 0.45;
      camera.lookAt(0, 0.9, 0);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      renderer?.dispose();
    };
  }, []);

  return (
    <div className="mini-twin-wrap">
      <canvas ref={canvasRef} className="mini-twin-canvas" aria-label="Live shelf capacity preview" />
      <div className="mini-twin-caption">
        <span className="mini-twin-dot" style={{ background: meta.cssColor }} />
        <span>
          {formatWarehouse(warehouseId)} · {formatZone(storageZone)} · {meta.shortLabel} ({Number(stockPct).toFixed(0)}% full)
        </span>
      </div>
    </div>
  );
}

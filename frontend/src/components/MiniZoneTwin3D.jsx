import { useEffect, useRef } from "react";
import * as THREE from "three";

const STATUS_COLOR = {
  Optimal: 0x059669,
  Understock: 0xdc2626,
  Overstock: 0xd97706,
};

export default function MiniZoneTwin3D({ stockPct = 13, status = "Optimal", rlAction = "Standard_Replenish", warehouseId = "WH_04", storageZone = "Ambient" }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ stockPct, status, rlAction });

  useEffect(() => {
    stateRef.current = { stockPct, status, rlAction };
  }, [stockPct, status, rlAction]);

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
    const camera = new THREE.PerspectiveCamera(40, 3.6, 0.1, 80);
    camera.position.set(5.4, 3.6, 6.2);
    camera.lookAt(0, 0.9, 0);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.35));
    const key = new THREE.DirectionalLight(0xffffff, 1.0);
    key.position.set(6, 10, 5);
    scene.add(key);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 10),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.9 })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);
    scene.add(new THREE.GridHelper(16, 16, 0x94a3b8, 0xcbd5e1));

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.35, roughness: 0.5 });
    const stockMat = new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.4 });
    const centerStack = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.9, 0.95), stockMat);

    [-2.4, 0, 2.4].forEach((x, idx) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 1.25), pillarMat);
      base.position.set(x, 0.06, 0);
      scene.add(base);
      if (idx === 1) {
        centerStack.position.set(x, 1.05, 0);
        scene.add(centerStack);
      } else {
        const side = new THREE.Mesh(
          new THREE.BoxGeometry(1.35, 1.45, 0.95),
          new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.5 })
        );
        side.position.set(x, 0.85, 0);
        scene.add(side);
      }
    });

    const amr = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.24, 0.88),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.25, roughness: 0.35 })
    );
    amr.position.set(-2.2, 0.14, 1.6);
    scene.add(amr);

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || 500;
      const h = parent?.clientHeight || 162;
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
      const scaleTarget = Math.max(0.08, Math.min(1.15, (cur.stockPct || 25) / 100));
      centerStack.scale.y += (scaleTarget - centerStack.scale.y) * 0.12;
      centerStack.position.y = 0.12 + 0.95 * centerStack.scale.y;
      stockMat.color.setHex(STATUS_COLOR[cur.status] || 0x2563eb);

      const fast = cur.rlAction.includes("Transfer") || cur.rlAction.includes("Buffer");
      const speed = fast ? 2.1 : 0.9;
      amr.position.x = Math.sin(t * speed) * 2.5;
      amr.position.z = 1.55 + Math.cos(t * speed * 0.7) * 0.35;
      camera.position.x = 5.4 + Math.sin(t * 0.25) * 0.6;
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
      <canvas ref={canvasRef} className="mini-twin-canvas" aria-label="Live 3D Warehouse Zone State" />
      <div className="mini-twin-caption">
        3D Twin: {warehouseId} / {storageZone} • {status} ({Number(stockPct).toFixed(1)}% Full) • RL: {rlAction}
      </div>
    </div>
  );
}

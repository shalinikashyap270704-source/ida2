import { useEffect, useRef } from "react";
import * as THREE from "three";

const ZONES = [
  { name: "Ambient", x: -7.2, z: -2.2, color: 0x059669, fill: 0.72 },
  { name: "Bulk", x: -3.6, z: -2.2, color: 0x2563eb, fill: 0.88 },
  { name: "Cold", x: 0.0, z: -2.2, color: 0x0284c7, fill: 0.34 },
  { name: "High_Value", x: 3.6, z: -2.2, color: 0xd97706, fill: 0.25 },
  { name: "Frozen", x: 7.2, z: -2.2, color: 0x4f46e5, fill: 0.64 },
];

const CAMERA_KEYFRAMES = [
  { pos: [12.5, 8.8, 14.5], target: [0.0, 1.4, -0.5] },
  { pos: [2.2, 5.2, 8.2], target: [1.6, 1.3, -2.0] },
  { pos: [-11.5, 9.8, 10.5], target: [0.0, 1.6, -1.6] },
  { pos: [0.5, 5.0, 6.8], target: [0.0, 1.8, 2.2] },
  { pos: [0.0, 11.2, 13.0], target: [0.0, 1.8, -1.5] },
  { pos: [-6.5, 7.2, 13.5], target: [0.0, 1.6, 0.0] },
];

export default function WarehouseTwin3D({ activeChapter = 0 }) {
  const canvasRef = useRef(null);
  const chapterRef = useRef(activeChapter);

  useEffect(() => {
    chapterRef.current = activeChapter;
  }, [activeChapter]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let renderer;
    let rafId = 0;

    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf2f6fc);
    scene.fog = new THREE.Fog(0xf2f6fc, 22, 56);

    const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(...CAMERA_KEYFRAMES[0].pos);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.35);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffffff, 1.25);
    sun.position.set(14, 20, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 48;
    sun.shadow.camera.left = -16;
    sun.shadow.camera.right = 16;
    sun.shadow.camera.top = 14;
    sun.shadow.camera.bottom = -14;
    scene.add(sun);

    const floorGeo = new THREE.PlaneGeometry(46, 36);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xe6ecf5, roughness: 0.92 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(38, 38, 0x94a3b8, 0xd4dfee);
    grid.position.y = 0.01;
    scene.add(grid);

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.45, roughness: 0.4 });
    const rackFillMeshes = [];

    ZONES.forEach((zone) => {
      const bayGroup = new THREE.Group();
      bayGroup.position.set(zone.x, 0, zone.z);

      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(2.8, 0.08, 6.2),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 })
      );
      pad.position.y = 0.04;
      pad.receiveShadow = true;
      bayGroup.add(pad);

      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.095, 0.24),
        new THREE.MeshStandardMaterial({ color: zone.color, roughness: 0.35 })
      );
      strip.position.set(0, 0.05, 3.0);
      bayGroup.add(strip);

      [-1.05, 1.05].forEach((px) => {
        [-2.3, 0, 2.3].forEach((pz) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 3.8, 0.11), pillarMat);
          post.position.set(px, 1.9, pz);
          post.castShadow = true;
          bayGroup.add(post);
        });
      });

      const bayFills = [];
      for (let tier = 0; tier < 3; tier += 1) {
        const shelf = new THREE.Mesh(
          new THREE.BoxGeometry(2.15, 0.08, 4.9),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.2, roughness: 0.6 })
        );
        shelf.position.y = 0.35 + tier * 1.18;
        shelf.castShadow = true;
        bayGroup.add(shelf);

        const crateMat = new THREE.MeshStandardMaterial({
          color: tier / 3 < zone.fill ? zone.color : 0xe2e8f0,
          transparent: tier / 3 >= zone.fill,
          opacity: tier / 3 >= zone.fill ? 0.45 : 0.96,
          roughness: 0.45,
        });
        const crates = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.78, 4.2), crateMat);
        crates.position.y = 0.78 + tier * 1.18;
        crates.castShadow = true;
        bayGroup.add(crates);
        bayFills.push({ crates, baseY: crates.position.y });
      }
      rackFillMeshes.push(bayFills);
      scene.add(bayGroup);
    });

    // Central RFID Portal
    const rfidGroup = new THREE.Group();
    rfidGroup.position.set(0, 0, 2.6);
    const archMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.45, roughness: 0.35 });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.65,
    });
    [-1.4, 1.4].forEach((gx) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.9, 0.28), archMat);
      col.position.set(gx, 1.45, 0);
      col.castShadow = true;
      rfidGroup.add(col);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.24, 0.34), glowMat);
    beam.position.set(0, 2.85, 0);
    rfidGroup.add(beam);
    scene.add(rfidGroup);

    // Disruption Pulse Ring (Problem zone highlight)
    const shockRing = new THREE.Mesh(
      new THREE.RingGeometry(1.4, 1.85, 42),
      new THREE.MeshBasicMaterial({ color: 0xdc2626, side: THREE.DoubleSide, transparent: true, opacity: 0.5 })
    );
    shockRing.rotation.x = -Math.PI / 2;
    shockRing.position.set(ZONES[3].x, 0.12, ZONES[3].z);
    scene.add(shockRing);

    // Deep RL Cross-Warehouse Transfer Arc (Bulk -> High_Value)
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(ZONES[1].x, 2.8, ZONES[1].z),
      new THREE.Vector3(0.0, 6.2, -2.2),
      new THREE.Vector3(ZONES[3].x, 2.8, ZONES[3].z)
    );
    const arcGeo = new THREE.TubeGeometry(curve, 36, 0.08, 12, false);
    const arcMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x60a5fa,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.35,
    });
    const transferArc = new THREE.Mesh(arcGeo, arcMat);
    scene.add(transferArc);

    const shuttlePod = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 20, 20),
      new THREE.MeshStandardMaterial({ color: 0x059669, emissive: 0x10b981, emissiveIntensity: 0.65 })
    );
    scene.add(shuttlePod);

    // 4 Autonomous Mobile Robots (AMRs)
    const amrs = [];
    for (let i = 0; i < 4; i += 1) {
      const bot = new THREE.Group();
      const chassis = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 0.26, 1.15),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.4 })
      );
      chassis.position.y = 0.17;
      chassis.castShadow = true;
      bot.add(chassis);

      const led = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.14, 0.65),
        new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x3b82f6, emissiveIntensity: 0.45 })
      );
      led.position.y = 0.36;
      bot.add(led);

      bot.userData = { laneOffset: i * 1.65, speed: 0.55 + i * 0.12 };
      scene.add(bot);
      amrs.push(bot);
    }

    let mouseX = 0;
    let mouseY = 0;
    const handlePointerMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 1.4;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.8;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    const curPos = new THREE.Vector3(...CAMERA_KEYFRAMES[0].pos);
    const curLook = new THREE.Vector3(...CAMERA_KEYFRAMES[0].target);

    const animate = (ms) => {
      rafId = requestAnimationFrame(animate);
      const t = ms * 0.001;

      const idx = Math.max(0, Math.min(CAMERA_KEYFRAMES.length - 1, chapterRef.current));
      const kf = CAMERA_KEYFRAMES[idx];
      const targetPos = new THREE.Vector3(kf.pos[0] + mouseX, kf.pos[1] - mouseY * 0.6, kf.pos[2]);
      const targetLook = new THREE.Vector3(...kf.target);

      curPos.lerp(targetPos, 0.06);
      curLook.lerp(targetLook, 0.07);
      camera.position.copy(curPos);
      camera.lookAt(curLook);

      amrs.forEach((bot, i) => {
        const s = t * bot.userData.speed + bot.userData.laneOffset;
        bot.position.x = Math.sin(s) * 7.8;
        bot.position.z = 2.6 + (i % 2 === 0 ? 1.1 : 3.2) + Math.cos(s * 0.7) * 0.45;
        bot.rotation.y = Math.cos(s) >= 0 ? Math.PI / 2 : -Math.PI / 2;
      });

      const podT = (t * 0.38) % 1;
      shuttlePod.position.copy(curve.getPointAt(podT));

      const isRlFocus = idx === 4 || idx === 5;
      arcMat.opacity = isRlFocus ? 0.88 : 0.25;
      shuttlePod.visible = idx >= 3 || true;

      const pulseScale = 1 + Math.sin(t * 3.2) * 0.24;
      shockRing.scale.set(pulseScale, pulseScale, 1);
      shockRing.material.opacity = idx === 1 ? 0.78 : 0.25;

      rackFillMeshes.forEach((bay, bIdx) => {
        bay.forEach((item, tier) => {
          item.crates.position.y = item.baseY + Math.sin(t * 1.4 + bIdx + tier) * 0.015;
        });
      });

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      renderer?.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="warehouse-3d-canvas" aria-label="Interactive 3D Smart Warehouse Twin" />;
}

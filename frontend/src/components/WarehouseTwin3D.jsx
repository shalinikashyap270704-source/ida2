import { useEffect, useRef } from "react";
import * as THREE from "three";

const ZONES = [
  { name: "Ambient", x: -7.4, z: -2.1, accent: 0x16794f, fill: 0.72, crateColor: 0xd4b996 },
  { name: "Bulk", x: -3.7, z: -2.1, accent: 0x14534b, fill: 0.88, crateColor: 0xcab08d },
  { name: "Cold", x: 0.0, z: -2.1, accent: 0x1f5f7a, fill: 0.42, crateColor: 0xbad0d9 },
  { name: "High Value", x: 3.7, z: -2.1, accent: 0xc86432, fill: 0.28, crateColor: 0xd9a88c },
  { name: "Frozen", x: 7.4, z: -2.1, accent: 0x4c6878, fill: 0.64, crateColor: 0xc8d5db },
];

const CAMERA_KEYFRAMES = [
  { pos: [13.2, 8.8, 15.2], target: [-2.2, 1.5, -0.8] },
  { pos: [4.2, 5.2, 8.8], target: [1.6, 1.3, -2.0] },
  { pos: [-11.4, 9.4, 11.2], target: [0.0, 1.5, -1.6] },
  { pos: [0.8, 10.6, 13.6], target: [0.0, 1.9, -1.5] },
  { pos: [-6.8, 7.6, 13.8], target: [0.0, 1.5, -0.2] },
];

function makeLabelSprite(text, hexColor) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 72;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const hex = `#${hexColor.toString(16).padStart(6, "0")}`;

  // Soft white rounded pill
  ctx.fillStyle = "rgba(255, 253, 249, 0.94)";
  ctx.strokeStyle = "rgba(23, 27, 25, 0.14)";
  ctx.lineWidth = 3;
  const r = 24;
  ctx.beginPath();
  ctx.moveTo(12 + r, 10);
  ctx.lineTo(244 - r, 10);
  ctx.quadraticCurveTo(244, 10, 244, 10 + r);
  ctx.lineTo(244, 62 - r);
  ctx.quadraticCurveTo(244, 62, 244 - r, 62);
  ctx.lineTo(12 + r, 62);
  ctx.quadraticCurveTo(12, 62, 12, 62 - r);
  ctx.lineTo(12, 10 + r);
  ctx.quadraticCurveTo(12, 10, 12 + r, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Accent dot
  ctx.fillStyle = hex;
  ctx.beginPath();
  ctx.arc(42, 36, 9, 0, Math.PI * 2);
  ctx.fill();

  // Crisp label text
  ctx.fillStyle = "#171b19";
  ctx.font = '700 24px "Plus Jakarta Sans", "Segoe UI", sans-serif';
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText(text, 64, 37);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.55, 0.72, 1);
  return { sprite, tex };
}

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
    const textures = [];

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
    renderer.toneMappingExposure = 1.04;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xefeae0);
    scene.fog = new THREE.Fog(0xefeae0, 22, 54);

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(...CAMERA_KEYFRAMES[0].pos);

    // Warm architectural daylight lighting
    const hemi = new THREE.HemisphereLight(0xfffdf8, 0xd4cbb8, 1.38);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff3dc, 1.32);
    sun.position.set(13, 21, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 48;
    sun.shadow.camera.left = -16;
    sun.shadow.camera.right = 16;
    sun.shadow.camera.top = 14;
    sun.shadow.camera.bottom = -14;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0xd9e8e3, 0.45);
    rim.position.set(-14, 10, -10);
    scene.add(rim);

    // Smooth stone-concrete warehouse floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(54, 42),
      new THREE.MeshStandardMaterial({ color: 0xe6e0d4, roughness: 0.94, metalness: 0.0 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(40, 26, 0xcac1b0, 0xdad2c3);
    grid.position.y = 0.01;
    scene.add(grid);

    // Main aisle lane markings
    const laneMat = new THREE.MeshStandardMaterial({ color: 0x14534b, roughness: 0.8 });
    [-0.1, 5.1].forEach((lz) => {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(19.6, 0.015, 0.09), laneMat);
      stripe.position.set(0, 0.012, lz + 1.5);
      stripe.receiveShadow = true;
      scene.add(stripe);
    });

    // Back architectural wall backdrop (gives cozy depth & framing)
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf6f2ea, roughness: 0.96 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(28, 6.2, 0.35), wallMat);
    backWall.position.set(0, 3.1, -6.5);
    backWall.receiveShadow = true;
    scene.add(backWall);

    const wallTrim = new THREE.Mesh(
      new THREE.BoxGeometry(28.2, 0.22, 0.46),
      new THREE.MeshStandardMaterial({ color: 0x3b3d3a, roughness: 0.7 })
    );
    wallTrim.position.set(0, 6.2, -6.5);
    scene.add(wallTrim);

    const uprightMat = new THREE.MeshStandardMaterial({ color: 0x373c39, metalness: 0.32, roughness: 0.52 });
    const woodDeckMat = new THREE.MeshStandardMaterial({ color: 0xc9b08e, roughness: 0.82 });
    const shelfMetalMat = new THREE.MeshStandardMaterial({ color: 0xd5cec1, metalness: 0.16, roughness: 0.65 });
    const floatingCrates = [];

    ZONES.forEach((zone, zIdx) => {
      const bayGroup = new THREE.Group();
      bayGroup.position.set(zone.x, 0, zone.z);

      // Raised light concrete zone pad
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(2.9, 0.09, 6.3),
        new THREE.MeshStandardMaterial({ color: 0xfbf8f2, roughness: 0.9 })
      );
      pad.position.y = 0.045;
      pad.receiveShadow = true;
      bayGroup.add(pad);

      // Subtle color indicator strip on front edge
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(2.55, 0.1, 0.2),
        new THREE.MeshStandardMaterial({ color: zone.accent, roughness: 0.42 })
      );
      strip.position.set(0, 0.055, 2.98);
      bayGroup.add(strip);

      // Rack uprights
      [-1.08, 1.08].forEach((px) => {
        [-2.35, 0, 2.35].forEach((pz) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 4.0, 0.11), uprightMat);
          post.position.set(px, 2.0, pz);
          post.castShadow = true;
          bayGroup.add(post);
        });
      });

      // Three shelf levels with individual realistic parcel stacks
      const zoneBoxes = [];
      for (let tier = 0; tier < 3; tier += 1) {
        const shelfY = 0.38 + tier * 1.2;
        const beam = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 4.95), shelfMetalMat);
        beam.position.y = shelfY;
        beam.castShadow = true;
        beam.receiveShadow = true;
        bayGroup.add(beam);

        const isFilled = tier / 3 < zone.fill;
        if (isFilled) {
          [-1.45, 0, 1.45].forEach((bz, bIdx) => {
            const skipOne = zone.fill < 0.45 && tier === 0 && bIdx === 2;
            if (skipOne) return;

            const pallet = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.09, 1.2), woodDeckMat);
            pallet.position.set(0, shelfY + 0.085, bz);
            pallet.castShadow = true;
            bayGroup.add(pallet);

            const boxH = 0.62 + ((zIdx + tier + bIdx) % 3) * 0.1;
            const useAccent = (tier + bIdx) % 2 === 0;
            const boxMat = new THREE.MeshStandardMaterial({
              color: useAccent ? zone.accent : zone.crateColor,
              roughness: 0.68,
            });
            const crate = new THREE.Mesh(new THREE.BoxGeometry(1.52, boxH, 1.02), boxMat);
            crate.position.set((bIdx % 2 === 0 ? -1 : 1) * 0.04, shelfY + 0.13 + boxH / 2, bz);
            crate.castShadow = true;
            crate.receiveShadow = true;
            bayGroup.add(crate);

            // Subtle tape stripe across top of box
            const tape = new THREE.Mesh(
              new THREE.BoxGeometry(1.53, 0.02, 0.14),
              new THREE.MeshStandardMaterial({ color: 0xf4ece0, roughness: 0.85 })
            );
            tape.position.set(crate.position.x, shelfY + 0.13 + boxH + 0.005, bz);
            bayGroup.add(tape);

            zoneBoxes.push({ mesh: crate, baseY: crate.position.y, tape, tapeBaseY: tape.position.y });
          });
        }
      }
      floatingCrates.push(zoneBoxes);

      // Subtle floating zone sign above bay
      const label = makeLabelSprite(zone.name, zone.accent);
      if (label) {
        label.sprite.position.set(0, 4.75, 0.4);
        bayGroup.add(label.sprite);
        textures.push(label.tex);
      }

      scene.add(bayGroup);
    });

    // Architectural Dispatch Gate (clean charcoal & sage bar, warm subtle light)
    const gateGroup = new THREE.Group();
    gateGroup.position.set(0, 0, 2.5);
    const gatePostMat = new THREE.MeshStandardMaterial({ color: 0x2d3330, roughness: 0.45, metalness: 0.25 });
    [-1.48, 1.48].forEach((gx) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.75, 0.22), gatePostMat);
      col.position.set(gx, 1.375, 0);
      col.castShadow = true;
      gateGroup.add(col);
    });
    const lintel = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.24, 0.3),
      new THREE.MeshStandardMaterial({ color: 0x14534b, roughness: 0.4 })
    );
    lintel.position.set(0, 2.75, 0);
    lintel.castShadow = true;
    gateGroup.add(lintel);
    scene.add(gateGroup);

    // Subtle attention ring around Low-Stock zone (High Value)
    const shockRing = new THREE.Mesh(
      new THREE.RingGeometry(1.5, 1.82, 48),
      new THREE.MeshBasicMaterial({
        color: 0xc86432,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      })
    );
    shockRing.rotation.x = -Math.PI / 2;
    shockRing.position.set(ZONES[3].x, 0.11, ZONES[3].z);
    scene.add(shockRing);

    // Smooth transfer arc (Bulk -> High Value)
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(ZONES[1].x, 3.15, ZONES[1].z),
      new THREE.Vector3(0.0, 6.1, -2.1),
      new THREE.Vector3(ZONES[3].x, 3.15, ZONES[3].z)
    );
    const arcGeo = new THREE.TubeGeometry(curve, 44, 0.065, 12, false);
    const arcMat = new THREE.MeshStandardMaterial({
      color: 0x14534b,
      roughness: 0.4,
      transparent: true,
      opacity: 0.28,
    });
    scene.add(new THREE.Mesh(arcGeo, arcMat));

    const shuttlePod = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.34, 0.46),
      new THREE.MeshStandardMaterial({ color: 0xc86432, roughness: 0.45 })
    );
    shuttlePod.castShadow = true;
    scene.add(shuttlePod);

    // 3 Warm Cream & Forest Autonomous Floor Carts
    const carts = [];
    for (let i = 0; i < 3; i += 1) {
      const bot = new THREE.Group();
      const chassis = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.22, 1.1),
        new THREE.MeshStandardMaterial({ color: 0x2a302d, roughness: 0.42, metalness: 0.28 })
      );
      chassis.position.y = 0.14;
      chassis.castShadow = true;
      bot.add(chassis);

      const shell = new THREE.Mesh(
        new THREE.BoxGeometry(0.86, 0.12, 0.96),
        new THREE.MeshStandardMaterial({ color: 0xf7f3eb, roughness: 0.55 })
      );
      shell.position.y = 0.3;
      bot.add(shell);

      const parcel = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.38, 0.58),
        new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xcab08d : 0x16794f, roughness: 0.72 })
      );
      parcel.position.y = 0.55;
      parcel.castShadow = true;
      bot.add(parcel);

      bot.userData = { laneOffset: i * 2.1, speed: 0.42 + i * 0.08, laneZ: i === 1 ? 5.2 : 3.7 };
      scene.add(bot);
      carts.push(bot);
    }

    let mouseX = 0;
    let mouseY = 0;
    const handlePointerMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 1.15;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.65;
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
      const targetPos = new THREE.Vector3(kf.pos[0] + mouseX, kf.pos[1] - mouseY * 0.5, kf.pos[2]);
      const targetLook = new THREE.Vector3(...kf.target);

      curPos.lerp(targetPos, 0.05);
      curLook.lerp(targetLook, 0.06);
      camera.position.copy(curPos);
      camera.lookAt(curLook);

      carts.forEach((bot) => {
        const s = t * bot.userData.speed + bot.userData.laneOffset;
        bot.position.x = Math.sin(s) * 7.6;
        bot.position.z = bot.userData.laneZ;
        bot.rotation.y = Math.cos(s) >= 0 ? Math.PI / 2 : -Math.PI / 2;
      });

      const podT = (t * 0.3) % 1;
      shuttlePod.position.copy(curve.getPointAt(podT));
      shuttlePod.rotation.y = t * 0.9;

      arcMat.opacity = idx === 3 || idx === 4 ? 0.78 : 0.22;

      const pulseScale = 1 + Math.sin(t * 2.4) * 0.18;
      shockRing.scale.set(pulseScale, pulseScale, 1);
      shockRing.material.opacity = idx === 1 ? 0.72 : 0.24;

      floatingCrates.forEach((bay, bIdx) => {
        bay.forEach((item, cIdx) => {
          const drift = Math.sin(t * 1.1 + bIdx * 0.8 + cIdx * 0.5) * 0.008;
          item.mesh.position.y = item.baseY + drift;
          item.tape.position.y = item.tapeBaseY + drift;
        });
      });

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      textures.forEach((tx) => tx.dispose());
      renderer?.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="warehouse-3d-canvas" aria-label="Interactive warehouse floor preview" />;
}

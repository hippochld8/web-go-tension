"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroScene3DProps {
  rollTrigger: number;
  onRollResult?: (value: number) => void;
}

// Target Euler angles (x, y) to show each die face (1..6) facing the camera (+Z)
const FACE_ROTATIONS: Record<number, { x: number; y: number }> = {
  1: { x: 0, y: 0 },
  2: { x: 0, y: -Math.PI / 2 },
  3: { x: Math.PI / 2, y: 0 },
  4: { x: -Math.PI / 2, y: 0 },
  5: { x: 0, y: Math.PI / 2 },
  6: { x: Math.PI, y: 0 },
};

function createRoundedBoxGeometry(
  size: number,
  radius: number,
  smoothness: number
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const eps = 0.00001;
  const r = radius - eps;
  const half = size / 2 - radius;

  shape.absarc(-half, -half, r, Math.PI, Math.PI * 1.5, false);
  shape.absarc(half, -half, r, Math.PI * 1.5, Math.PI * 2, false);
  shape.absarc(half, half, r, 0, Math.PI * 0.5, false);
  shape.absarc(-half, half, r, Math.PI * 0.5, Math.PI, false);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: size - radius * 2,
    bevelEnabled: true,
    bevelSegments: smoothness * 2,
    steps: 1,
    bevelSize: r,
    bevelThickness: radius,
    curveSegments: smoothness,
  });

  geometry.center();
  return geometry;
}

function buildDiceMesh(): THREE.Group {
  const diceGroup = new THREE.Group();

  const bodyGeo = createRoundedBoxGeometry(1.68, 0.22, 5);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.26,
    metalness: 0.08,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  diceGroup.add(bodyMesh);

  // Subtle golden edge trim ring inside bevel feel via pip materials
  const pipGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.04, 24);
  const pipMat = new THREE.MeshStandardMaterial({
    color: 0xfff8e7,
    roughness: 0.2,
    metalness: 0.05,
  });
  const accentPipMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.22,
    metalness: 0.18,
  });

  const d = 0.42;
  const faceOffset = 0.845;

  const pipLayouts: Record<number, [number, number][]> = {
    1: [[0, 0]],
    2: [
      [-d, d],
      [d, -d],
    ],
    3: [
      [-d, d],
      [0, 0],
      [d, -d],
    ],
    4: [
      [-d, d],
      [d, d],
      [-d, -d],
      [d, -d],
    ],
    5: [
      [-d, d],
      [d, d],
      [0, 0],
      [-d, -d],
      [d, -d],
    ],
    6: [
      [-d, d],
      [d, d],
      [-d, 0],
      [d, 0],
      [-d, -d],
      [d, -d],
    ],
  };

  const addFacePips = (
    face: number,
    axis: "z+" | "z-" | "x+" | "x-" | "y+" | "y-"
  ) => {
    const coords = pipLayouts[face];
    coords.forEach(([u, v]) => {
      const mesh = new THREE.Mesh(
        pipGeo,
        face === 1 ? accentPipMat : pipMat
      );
      if (axis === "z+") {
        mesh.rotation.x = Math.PI / 2;
        mesh.position.set(u, v, faceOffset);
      } else if (axis === "z-") {
        mesh.rotation.x = Math.PI / 2;
        mesh.position.set(u, v, -faceOffset);
      } else if (axis === "x+") {
        mesh.rotation.z = Math.PI / 2;
        mesh.position.set(faceOffset, v, -u);
      } else if (axis === "x-") {
        mesh.rotation.z = Math.PI / 2;
        mesh.position.set(-faceOffset, v, u);
      } else if (axis === "y+") {
        mesh.position.set(u, faceOffset, -v);
      } else {
        mesh.position.set(u, -faceOffset, v);
      }
      diceGroup.add(mesh);
    });
  };

  addFacePips(1, "z+");
  addFacePips(6, "z-");
  addFacePips(2, "x+");
  addFacePips(5, "x-");
  addFacePips(3, "y+");
  addFacePips(4, "y-");

  return diceGroup;
}

function buildPawnMesh(colorHex: number): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.28,
    metalness: 0.1,
  });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.16, 28), mat);
  base.position.y = -0.52;
  group.add(base);

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.36, 0.72, 28), mat);
  body.position.y = -0.08;
  group.add(body);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 14, 28), mat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.28;
  group.add(collar);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.29, 28, 24), mat);
  head.position.y = 0.56;
  group.add(head);

  return group;
}

export function HeroScene3D({ rollTrigger, onRollResult }: HeroScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rollCallbackRef = useRef(onRollResult);
  rollCallbackRef.current = onRollResult;

  const rollStateRef = useRef({
    rolling: false,
    startTime: 0,
    duration: 950,
    startRotX: 0.35,
    startRotY: -0.55,
    targetRotX: 0.35,
    targetRotY: -0.55,
    targetFace: 6,
  });

  // Trigger a 3D roll whenever rollTrigger increments
  useEffect(() => {
    if (rollTrigger === 0) return;
    const face = Math.floor(Math.random() * 6) + 1;
    const target = FACE_ROTATIONS[face];
    const st = rollStateRef.current;
    st.rolling = true;
    st.startTime = performance.now();
    st.targetFace = face;
    // Spin at least 2 full turns + slight friendly viewing tilt
    st.targetRotX = target.x + Math.PI * 4 + 0.22;
    st.targetRotY = target.y + Math.PI * 4 - 0.28;
  }, [rollTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;
    const aspect = width / height;
    const camera = new THREE.PerspectiveCamera(38, aspect, 0.1, 100);
    const computeCameraZ = (a: number) => (a < 1.05 ? 8.3 / Math.max(0.75, a) : 8.1);
    camera.position.set(0, 0.1, computeCameraZ(aspect));

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Warm studio lighting tailored to Red / Orange / Yellow palette
    const ambient = new THREE.AmbientLight(0xfff4e0, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff1cc, 2.2);
    keyLight.position.set(4.5, 5.5, 6);
    scene.add(keyLight);

    const rimOrange = new THREE.PointLight(0xf97316, 4.5, 16);
    rimOrange.position.set(-4.2, -1.8, 3.2);
    scene.add(rimOrange);

    const rimYellow = new THREE.PointLight(0xfacc15, 3.2, 14);
    rimYellow.position.set(3.5, -3.0, 2.5);
    scene.add(rimYellow);

    // Master stage group for pointer + scroll parallax
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Central tactile 3D Die
    const dice = buildDiceMesh();
    dice.rotation.set(0.38, -0.52, 0.12);
    stageGroup.add(dice);

    // Orbiting board track ring with stepping tiles
    const trackGroup = new THREE.Group();
    trackGroup.rotation.set(Math.PI * 0.36, 0.25, -0.18);
    stageGroup.add(trackGroup);

    const ringGeo = new THREE.TorusGeometry(2.05, 0.045, 16, 72);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.35,
      metalness: 0.25,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    trackGroup.add(ringMesh);

    const tileGeo = new THREE.BoxGeometry(0.24, 0.12, 0.08);
    const tileColors = [0xdc2626, 0xf97316, 0xfacc15, 0xfff3d6];
    const tileMats = tileColors.map(
      (c) =>
        new THREE.MeshStandardMaterial({
          color: c,
          roughness: 0.3,
          metalness: 0.1,
        })
    );

    const tileCount = 12;
    for (let i = 0; i < tileCount; i++) {
      const angle = (i / tileCount) * Math.PI * 2;
      const tile = new THREE.Mesh(tileGeo, tileMats[i % tileMats.length]);
      tile.position.set(Math.cos(angle) * 2.05, Math.sin(angle) * 2.05, 0);
      tile.rotation.z = angle;
      trackGroup.add(tile);
    }

    // Two sculpted board-game pawns framed cleanly inside canvas
    const orangePawn = buildPawnMesh(0xf97316);
    orangePawn.scale.setScalar(0.8);
    orangePawn.position.set(-1.76, -0.74, 0.42);
    orangePawn.rotation.z = -0.2;
    stageGroup.add(orangePawn);

    const yellowPawn = buildPawnMesh(0xfacc15);
    yellowPawn.scale.setScalar(0.72);
    yellowPawn.position.set(1.8, 0.76, -0.25);
    yellowPawn.rotation.z = 0.24;
    stageGroup.add(yellowPawn);

    // Pointer & scroll tracking
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollFactor = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    const onScroll = () => {
      scrollFactor = Math.min(1.5, window.scrollY / 600);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          const nextAspect = w / h;
          camera.aspect = nextAspect;
          camera.position.z = computeCameraZ(nextAspect);
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId = 0;
    const startClock = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = (now - startClock) * 0.001;
      const st = rollStateRef.current;

      // Smooth pointer interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.07;
      pointer.y += (pointer.targetY - pointer.y) * 0.07;

      if (!reducedMotion) {
        stageGroup.rotation.y = pointer.x * 0.32;
        stageGroup.rotation.x = -pointer.y * 0.2 + scrollFactor * 0.22;
        stageGroup.position.y = -scrollFactor * 0.32;

        trackGroup.rotation.z = -0.18 + t * 0.16;

        orangePawn.position.y = -0.78 + Math.sin(t * 1.4) * 0.1;
        orangePawn.rotation.y = t * 0.4;

        yellowPawn.position.y = 0.78 + Math.cos(t * 1.2) * 0.1;
        yellowPawn.rotation.y = -t * 0.35;

        if (st.rolling) {
          const elapsed = now - st.startTime;
          const p = Math.min(1, elapsed / st.duration);
          // Smooth cubic ease-out
          const eased = 1 - Math.pow(1 - p, 3);
          dice.rotation.x =
            st.startRotX + (st.targetRotX - st.startRotX) * eased;
          dice.rotation.y =
            st.startRotY + (st.targetRotY - st.startRotY) * eased;
          dice.position.y = Math.sin(p * Math.PI) * 0.65;

          if (p >= 1) {
            st.rolling = false;
            st.startRotX = st.targetRotX % (Math.PI * 2);
            st.startRotY = st.targetRotY % (Math.PI * 2);
            dice.rotation.x = st.startRotX;
            dice.rotation.y = st.startRotY;
            dice.position.y = 0;
            rollCallbackRef.current?.(st.targetFace);
          }
        } else {
          dice.rotation.y += 0.0045;
          dice.rotation.x = st.startRotX + Math.sin(t * 0.85) * 0.08;
          st.startRotY = dice.rotation.y;
        }
      } else if (st.rolling) {
        st.rolling = false;
        const target = FACE_ROTATIONS[st.targetFace];
        dice.rotation.set(target.x + 0.22, target.y - 0.28, 0);
        rollCallbackRef.current?.(st.targetFace);
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      resizeObserver.disconnect();
      io.disconnect();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}

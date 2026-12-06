"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "@/components/layout/theme-provider";

interface Ai3dCoreProps {
  accentHex?: number;
  className?: string;
}

/**
 * Interactive 3D Three.js Neural Core:
 * Counter-rotating geodesic polyhedra, tilted gyroscopic rings,
 * orbiting satellite data nodes, and pointer-reactive camera tilt.
 */
export function Ai3dCore({ accentHex = 0x8a64d6, className = "" }: Ai3dCoreProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const accentRef = useRef(accentHex);

  useEffect(() => {
    accentRef.current = accentHex;
  }, [accentHex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 320;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 7.4;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const coreGroup = new THREE.Group();
      scene.add(coreGroup);

      const isLight = theme === "light";

      // 1. Outer wireframe icosahedron shell
      const outerGeo = new THREE.IcosahedronGeometry(1.75, 1);
      const outerMat = new THREE.MeshBasicMaterial({
        color: accentRef.current,
        wireframe: true,
        transparent: true,
        opacity: isLight ? 0.5 : 0.42,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      coreGroup.add(outerMesh);

      // 2. Inner glowing dodecahedron core
      const innerGeo = new THREE.DodecahedronGeometry(0.95, 0);
      const innerMat = new THREE.MeshBasicMaterial({
        color: isLight ? 0x6d28d9 : 0xc4b5fd,
        wireframe: true,
        transparent: true,
        opacity: isLight ? 0.65 : 0.55,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      coreGroup.add(innerMesh);

      // 3. Solid glowing nucleus sphere
      const nucleusGeo = new THREE.SphereGeometry(0.42, 24, 24);
      const nucleusMat = new THREE.MeshBasicMaterial({
        color: accentRef.current,
        transparent: true,
        opacity: 0.85,
      });
      const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
      coreGroup.add(nucleus);

      // 4. Three tilted gyroscopic rings + orbiting satellites
      const ringConfigs = [
        { radius: 2.35, tiltX: 1.05, tiltY: 0.35, speed: 0.012, color: accentRef.current },
        { radius: 2.65, tiltX: -0.75, tiltY: 0.9, speed: -0.009, color: 0x38bdf8 },
        { radius: 2.95, tiltX: 0.4, tiltY: -1.1, speed: 0.007, color: 0xf59e0b },
      ];

      const ringGroups: Array<{ group: THREE.Group; speed: number }> = [];
      const disposables: Array<{ dispose: () => void }> = [
        outerGeo,
        outerMat,
        innerGeo,
        innerMat,
        nucleusGeo,
        nucleusMat,
      ];

      ringConfigs.forEach((cfg) => {
        const rg = new THREE.Group();
        rg.rotation.x = cfg.tiltX;
        rg.rotation.y = cfg.tiltY;

        const torusGeo = new THREE.TorusGeometry(cfg.radius, 0.016, 12, 96);
        const torusMat = new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: isLight ? 0.45 : 0.35,
        });
        const torus = new THREE.Mesh(torusGeo, torusMat);
        rg.add(torus);

        // Orbiting satellite node
        const satGeo = new THREE.SphereGeometry(0.085, 12, 12);
        const satMat = new THREE.MeshBasicMaterial({ color: cfg.color });
        const sat = new THREE.Mesh(satGeo, satMat);
        sat.position.set(cfg.radius, 0, 0);
        rg.add(sat);

        disposables.push(torusGeo, torusMat, satGeo, satMat);
        coreGroup.add(rg);
        ringGroups.push({ group: rg, speed: cfg.speed });
      });

      // 5. Floating neural particle cloud
      const pCount = 80;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 2.0 + Math.random() * 1.4;
        pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pPos[i * 3 + 2] = r * Math.cos(phi);
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        color: isLight ? 0x7c3aed : 0xa78bfa,
        size: 0.06,
        transparent: true,
        opacity: 0.7,
      });
      const points = new THREE.Points(pGeo, pMat);
      coreGroup.add(points);
      disposables.push(pGeo, pMat);

      let hoverBoost = 1;
      let targetTiltX = 0;
      let targetTiltY = 0;

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
        targetTiltY = nx * 0.45;
        targetTiltX = ny * 0.35;
      };
      const onPointerEnter = () => {
        hoverBoost = 2.1;
      };
      const onPointerLeave = () => {
        hoverBoost = 1;
        targetTiltX = 0;
        targetTiltY = 0;
      };
      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 320;
        const h = container.clientHeight || 320;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerenter", onPointerEnter);
      container.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("resize", onResize);

      let t = 0;
      const targetColor = new THREE.Color();

      const animate = () => {
        if (!renderer) return;

        targetColor.setHex(accentRef.current);
        outerMat.color.lerp(targetColor, 0.08);
        nucleusMat.color.lerp(targetColor, 0.08);

        if (!prefersReducedMotion) {
          t += 0.016;
          outerMesh.rotation.y += 0.0045 * hoverBoost;
          outerMesh.rotation.x += 0.002 * hoverBoost;
          innerMesh.rotation.y -= 0.007 * hoverBoost;
          innerMesh.rotation.z += 0.004 * hoverBoost;
          points.rotation.y += 0.0025;

          const pulse = 1 + Math.sin(t * 2.4) * 0.08;
          nucleus.scale.set(pulse, pulse, pulse);

          ringGroups.forEach((rg) => {
            rg.group.rotation.z += rg.speed * hoverBoost;
          });

          coreGroup.rotation.x += (targetTiltX - coreGroup.rotation.x) * 0.06;
          coreGroup.rotation.y += (targetTiltY - coreGroup.rotation.y) * 0.06;
        }

        renderer.render(scene, camera);

        if (!prefersReducedMotion) {
          frameId = requestAnimationFrame(animate);
        }
      };

      animate();

      return () => {
        cancelAnimationFrame(frameId);
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerenter", onPointerEnter);
        container.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("resize", onResize);
        disposables.forEach((d) => d.dispose());
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentElement === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return undefined;
    }
  }, [theme]);

  return (
    <div
      ref={mountRef}
      className={`h-[260px] w-full sm:h-[310px] cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D GOGO AI Intelligence Core"
    />
  );
}

"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface Ai3dCoreProps {
  accentHex?: number;
  className?: string;
}

/**
 * Interactive Three.js 3D Neural Core for the AI service & Intelligence showcase.
 */
export function Ai3dCore({ accentHex = 0x8c67ce, className = "" }: Ai3dCoreProps) {
  const mountRef = useRef<HTMLDivElement>(null);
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
      const width = container.clientWidth || 260;
      const height = container.clientHeight || 220;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 7.2;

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

      const outerGeo = new THREE.IcosahedronGeometry(1.65, 1);
      const outerMat = new THREE.MeshBasicMaterial({
        color: accentRef.current,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      coreGroup.add(outerMesh);

      const innerGeo = new THREE.DodecahedronGeometry(0.9, 0);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0x18181b,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      coreGroup.add(innerMesh);

      const nucleusGeo = new THREE.SphereGeometry(0.4, 24, 24);
      const nucleusMat = new THREE.MeshBasicMaterial({
        color: accentRef.current,
        transparent: true,
        opacity: 0.88,
      });
      const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
      coreGroup.add(nucleus);

      const ringConfigs = [
        { radius: 2.25, tiltX: 1.05, tiltY: 0.35, speed: 0.012, color: 0x8c67ce },
        { radius: 2.55, tiltX: -0.75, tiltY: 0.9, speed: -0.009, color: 0x15ad41 },
        { radius: 2.85, tiltX: 0.4, tiltY: -1.1, speed: 0.007, color: 0xfbca00 },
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

        const torusGeo = new THREE.TorusGeometry(cfg.radius, 0.018, 12, 90);
        const torusMat = new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.5,
        });
        const torus = new THREE.Mesh(torusGeo, torusMat);
        rg.add(torus);

        const satGeo = new THREE.SphereGeometry(0.09, 12, 12);
        const satMat = new THREE.MeshBasicMaterial({ color: cfg.color });
        const sat = new THREE.Mesh(satGeo, satMat);
        sat.position.set(cfg.radius, 0, 0);
        rg.add(sat);

        disposables.push(torusGeo, torusMat, satGeo, satMat);
        coreGroup.add(rg);
        ringGroups.push({ group: rg, speed: cfg.speed });
      });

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
        hoverBoost = 2.0;
      };
      const onPointerLeave = () => {
        hoverBoost = 1;
        targetTiltX = 0;
        targetTiltY = 0;
      };
      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 260;
        const h = container.clientHeight || 220;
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
          outerMesh.rotation.y += 0.005 * hoverBoost;
          outerMesh.rotation.x += 0.002 * hoverBoost;
          innerMesh.rotation.y -= 0.007 * hoverBoost;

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
  }, []);

  return (
    <div
      ref={mountRef}
      className={`h-[210px] w-full sm:h-[240px] cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D GOGO AI Neural Core"
    />
  );
}

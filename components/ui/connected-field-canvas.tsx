"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "@/components/layout/theme-provider";

interface ConnectedFieldCanvasProps {
  className?: string;
  variant?: "hero" | "cta";
}

/**
 * Theme-aware Three.js ambient particle & data-lattice field.
 * Uses subtle violet/amber particles in Cover.webp light mode and luminous violet in dark mode.
 */
export function ConnectedFieldCanvas({
  className = "",
  variant = "hero",
}: ConnectedFieldCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        55,
        container.clientWidth / Math.max(container.clientHeight, 1),
        0.1,
        100
      );
      camera.position.z = variant === "hero" ? 18 : 15;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const nodeCount = variant === "hero" ? 90 : 70;
      const positions = new Float32Array(nodeCount * 3);
      const velocities: Array<{ x: number; y: number; z: number }> = [];

      const spreadX = 28;
      const spreadY = 14;
      const spreadZ = 8;

      for (let i = 0; i < nodeCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * spreadX;
        positions[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
        positions[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;
        velocities.push({
          x: (Math.random() - 0.5) * 0.008,
          y: (Math.random() - 0.5) * 0.006,
          z: (Math.random() - 0.5) * 0.004,
        });
      }

      const particleGeom = new THREE.BufferGeometry();
      particleGeom.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );

      const isLight = theme === "light";
      const particleMat = new THREE.PointsMaterial({
        color: isLight ? 0x8a64d6 : variant === "hero" ? 0xa78bfa : 0x818cf8,
        size: isLight ? 0.13 : 0.11,
        transparent: true,
        opacity: isLight ? 0.45 : 0.6,
      });

      const particles = new THREE.Points(particleGeom, particleMat);
      scene.add(particles);

      const maxConnections = nodeCount * 6;
      const linePositions = new Float32Array(maxConnections * 6);
      const lineGeom = new THREE.BufferGeometry();
      lineGeom.setAttribute(
        "position",
        new THREE.BufferAttribute(linePositions, 3)
      );
      const lineMat = new THREE.LineBasicMaterial({
        color: isLight ? 0x8a64d6 : 0x7c5ce6,
        transparent: true,
        opacity: isLight ? 0.13 : 0.14,
      });
      const lines = new THREE.LineSegments(lineGeom, lineMat);
      scene.add(lines);

      const updateConnections = () => {
        let vertexIdx = 0;
        const maxDistSq = 18.5;
        for (let i = 0; i < nodeCount; i++) {
          for (let j = i + 1; j < nodeCount; j++) {
            const dx = positions[i * 3] - positions[j * 3];
            const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
            const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < maxDistSq && vertexIdx < maxConnections * 2 - 2) {
              linePositions[vertexIdx * 3] = positions[i * 3];
              linePositions[vertexIdx * 3 + 1] = positions[i * 3 + 1];
              linePositions[vertexIdx * 3 + 2] = positions[i * 3 + 2];
              vertexIdx++;
              linePositions[vertexIdx * 3] = positions[j * 3];
              linePositions[vertexIdx * 3 + 1] = positions[j * 3 + 1];
              linePositions[vertexIdx * 3 + 2] = positions[j * 3 + 2];
              vertexIdx++;
            }
          }
        }
        lineGeom.setDrawRange(0, vertexIdx);
        lineGeom.attributes.position.needsUpdate = true;
      };

      updateConnections();

      let pointerX = 0;
      let pointerY = 0;
      const onPointerMove = (e: PointerEvent) => {
        pointerX = (e.clientX / window.innerWidth - 0.5) * 0.8;
        pointerY = (e.clientY / window.innerHeight - 0.5) * 0.5;
      };

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth;
        const h = Math.max(container.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("resize", onResize);

      const animate = () => {
        if (!renderer) return;

        if (!prefersReducedMotion) {
          for (let i = 0; i < nodeCount; i++) {
            positions[i * 3] += velocities[i].x;
            positions[i * 3 + 1] += velocities[i].y;
            positions[i * 3 + 2] += velocities[i].z;

            if (Math.abs(positions[i * 3]) > spreadX / 2) velocities[i].x *= -1;
            if (Math.abs(positions[i * 3 + 1]) > spreadY / 2)
              velocities[i].y *= -1;
            if (Math.abs(positions[i * 3 + 2]) > spreadZ / 2)
              velocities[i].z *= -1;
          }
          particleGeom.attributes.position.needsUpdate = true;
          updateConnections();

          camera.position.x += (pointerX - camera.position.x) * 0.03;
          camera.position.y += (-pointerY - camera.position.y) * 0.03;
          camera.lookAt(0, 0, 0);
        }

        renderer.render(scene, camera);

        if (!prefersReducedMotion) {
          animationFrameId = requestAnimationFrame(animate);
        }
      };

      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", onResize);
        particleGeom.dispose();
        particleMat.dispose();
        lineGeom.dispose();
        lineMat.dispose();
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
  }, [variant, theme]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}

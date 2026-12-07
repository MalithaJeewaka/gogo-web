"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface ConnectedFieldCanvasProps {
  className?: string;
  variant?: "hero" | "cta";
}

/**
 * 3D WebGL Spatial Lattice:
 * - On white studio hero: restrained #8C67CE purple & #FBCA00 yellow spatial geometry
 * - On #18181B dark closing CTA: luminous #8C67CE & #FBCA00 constellation
 */
export function ConnectedFieldCanvas({
  className = "",
  variant = "hero",
}: ConnectedFieldCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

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
        50,
        container.clientWidth / Math.max(container.clientHeight, 1),
        0.1,
        120
      );
      camera.position.z = variant === "hero" ? 19 : 16;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const isCta = variant === "cta";
      const nodeCount = isCta ? 60 : 75;
      const positions = new Float32Array(nodeCount * 3);
      const velocities: Array<{ x: number; y: number; z: number }> = [];

      const spreadX = 30;
      const spreadY = 15;
      const spreadZ = 10;

      for (let i = 0; i < nodeCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * spreadX;
        positions[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
        positions[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;
        velocities.push({
          x: (Math.random() - 0.5) * 0.009,
          y: (Math.random() - 0.5) * 0.006,
          z: (Math.random() - 0.5) * 0.005,
        });
      }

      const particleGeom = new THREE.BufferGeometry();
      particleGeom.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );

      const particleMat = new THREE.PointsMaterial({
        color: isCta ? 0xa78bfa : 0x8c67ce,
        size: isCta ? 0.13 : 0.12,
        transparent: true,
        opacity: isCta ? 0.6 : 0.42,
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
        color: 0x8c67ce,
        transparent: true,
        opacity: isCta ? 0.16 : 0.11,
      });
      const lines = new THREE.LineSegments(lineGeom, lineMat);
      scene.add(lines);

      // Subtle floating 3D orbital torus rings
      const ringGeo1 = new THREE.TorusGeometry(6.5, 0.025, 12, 110);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x8c67ce,
        transparent: true,
        opacity: isCta ? 0.22 : 0.14,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.position.set(isCta ? 0 : 4.5, 0.3, -4);
      ring1.rotation.set(1.1, 0.35, 0);
      scene.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(4.4, 0.022, 12, 96);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xfbca00,
        transparent: true,
        opacity: isCta ? 0.22 : 0.22,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.position.set(isCta ? 0 : 4.5, 0.3, -4);
      ring2.rotation.set(-0.8, 0.7, 0.4);
      scene.add(ring2);

      const updateConnections = () => {
        let vertexIdx = 0;
        const maxDistSq = 19;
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
        pointerX = (e.clientX / window.innerWidth - 0.5) * 1.2;
        pointerY = (e.clientY / window.innerHeight - 0.5) * 0.8;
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

          ring1.rotation.z += 0.002;
          ring2.rotation.z -= 0.0028;

          camera.position.x += (pointerX - camera.position.x) * 0.035;
          camera.position.y += (-pointerY - camera.position.y) * 0.035;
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
        ringGeo1.dispose();
        ringMat1.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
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
  }, [variant]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}

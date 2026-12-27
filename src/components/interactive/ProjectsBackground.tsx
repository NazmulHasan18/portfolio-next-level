"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";

const FRAME_SPECS = [
  { width: 3.8, height: 2.55, x: 0.15, y: 0.1, z: -1.6, rx: -0.12, ry: 0.28, rz: -0.08 },
  { width: 2.9, height: 1.95, x: 1.45, y: -1.28, z: 0.05, rx: 0.14, ry: -0.34, rz: 0.12 },
  { width: 2.35, height: 1.58, x: -0.72, y: 1.48, z: 1.12, rx: -0.18, ry: 0.2, rz: 0.1 },
];

export default function ProjectsBackground() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const section = host?.parentElement;
    if (!host || !section) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.z = 10;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    const rig = new THREE.Group();
    scene.add(rig);

    const gallery = new THREE.Group();
    rig.add(gallery);

    const frameGeometries: THREE.BufferGeometry[] = [];
    const frameMaterials: THREE.Material[] = [];

    FRAME_SPECS.forEach(({ width, height, x, y, z, rx, ry, rz }, index) => {
      const panelGeometry = new THREE.BoxGeometry(width, height, 0.045);
      const panelMaterial = new THREE.MeshBasicMaterial({
        color: 0xd8c7a8,
        transparent: true,
        opacity: 0.045 + index * 0.012,
        depthWrite: false,
      });
      const panel = new THREE.Mesh(panelGeometry, panelMaterial);
      panel.position.set(x, y, z);
      panel.rotation.set(rx, ry, rz);
      gallery.add(panel);

      const edgeGeometry = new THREE.EdgesGeometry(panelGeometry);
      const edgeMaterial = new THREE.LineBasicMaterial({
        color: 0xd8c7a8,
        transparent: true,
        opacity: 0.38 - index * 0.055,
        depthWrite: false,
      });
      const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
      edges.position.copy(panel.position);
      edges.rotation.copy(panel.rotation);
      gallery.add(edges);

      frameGeometries.push(panelGeometry, edgeGeometry);
      frameMaterials.push(panelMaterial, edgeMaterial);
    });

    const render = () => renderer.render(scene, camera);
    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 640 ? 12 : 10;
      gallery.position.set(width < 640 ? 0.2 : 2.1, 0, 0);
      camera.updateProjectionMatrix();
      render();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pointerTween: gsap.core.Tween | undefined;
    let idleTween: gsap.core.Tween | undefined;

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion.matches) return;
      const bounds = section.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      pointerTween?.kill();
      pointerTween = gsap.to(rig.rotation, {
        x: y * -0.035,
        y: x * 0.055,
        duration: 0.8,
        ease: "power3.out",
        overwrite: "auto",
        onUpdate: render,
      });
    };

    const handlePointerLeave = () => {
      pointerTween?.kill();
      if (!reducedMotion.matches) {
        pointerTween = gsap.to(rig.rotation, {
          x: 0,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          onUpdate: render,
        });
      }
    };

    section.addEventListener("pointermove", handlePointerMove, { passive: true });
    section.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    const updateTheme = () => {
      const isDark = document.documentElement.classList.contains("dark");
      frameMaterials.forEach((material, index) => {
        const color = isDark ? "#d8c7a8" : "#8b7355";
        if (material instanceof THREE.MeshBasicMaterial) {
          material.color.set(color);
          material.opacity = 0.045 + Math.floor(index / 2) * 0.012;
        } else if (material instanceof THREE.LineBasicMaterial) {
          material.color.set(color);
          material.opacity = isDark ? 0.38 - Math.floor(index / 2) * 0.055 : 0.24 - Math.floor(index / 2) * 0.035;
        }
      });
      render();
    };
    const themeObserver = new MutationObserver(updateTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    updateTheme();

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        pointerTween?.kill();
        idleTween?.kill();
        idleTween = undefined;
        rig.rotation.set(0, 0, 0);
        gallery.rotation.set(0, 0, 0);
        render();
      } else if (!idleTween) {
        idleTween = gsap.to(gallery.rotation, {
          y: 0.18,
          z: -0.035,
          duration: 8,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          onUpdate: render,
        });
      }
    };
    reducedMotion.addEventListener("change", handleMotionChange);

    if (!reducedMotion.matches) {
      idleTween = gsap.to(gallery.rotation, {
        y: 0.18,
        z: -0.035,
        duration: 8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        onUpdate: render,
      });
    }

    return () => {
      pointerTween?.kill();
      idleTween?.kill();
      reducedMotion.removeEventListener("change", handleMotionChange);
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      frameGeometries.forEach((geometry) => geometry.dispose());
      frameMaterials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-85 dark:opacity-90"
      style={{ maskImage: "radial-gradient(ellipse 82% 68% at 50% 43%, black 10%, transparent 100%)" }}
    />
  );
}

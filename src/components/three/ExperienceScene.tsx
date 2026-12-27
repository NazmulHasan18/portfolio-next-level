"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";

export default function ExperienceScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }

    const dark = resolvedTheme !== "light";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0, 9);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const rig = new THREE.Group();
    rig.position.set(1.25, 0.1, 0);
    scene.add(rig);

    const blue = new THREE.Color(dark ? "#f4f0e9" : "#24211d");
    const cyan = new THREE.Color(dark ? "#d8c7a8" : "#8b7355");
    const violet = new THREE.Color(dark ? "#b8a58a" : "#b8a58a");
    const orbitMaterial = (color: THREE.Color, opacity: number) =>
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

    const orbit = new THREE.Group();
    rig.add(orbit);

    const orbitSpecs = [
      { radius: 2.55, tube: 0.008, color: blue, opacity: dark ? 0.34 : 0.2 },
      { radius: 1.95, tube: 0.006, color: cyan, opacity: dark ? 0.28 : 0.18 },
      { radius: 1.34, tube: 0.005, color: violet, opacity: dark ? 0.28 : 0.16 },
    ];

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const nodes: THREE.Mesh[] = [];

    orbitSpecs.forEach(({ radius, tube, color, opacity }, index) => {
      const geometry = new THREE.TorusGeometry(radius, tube, 4, 160);
      const material = orbitMaterial(color, opacity);
      const ring = new THREE.Mesh(geometry, material);
      ring.rotation.set(0.62 + index * 0.33, 0.35 - index * 0.18, index * 0.9);
      orbit.add(ring);
      geometries.push(geometry);
      materials.push(material);

      const nodeGeometry = new THREE.IcosahedronGeometry(index === 0 ? 0.075 : 0.06, 1);
      const nodeMaterial = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 });
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      const angle = 0.5 + index * 1.95;
      node.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.18 + index * 0.08);
      orbit.add(node);
      nodes.push(node);
      geometries.push(nodeGeometry);
      materials.push(nodeMaterial);
    });

    const coreGeometry = new THREE.IcosahedronGeometry(0.78, 1);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: blue,
      wireframe: true,
      transparent: true,
      opacity: dark ? 0.25 : 0.14,
      depthWrite: false,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    rig.add(core);
    geometries.push(coreGeometry);
    materials.push(coreMaterial);

    const dustPositions = new Float32Array(240 * 3);
    for (let index = 0; index < 240; index++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.1 + Math.random() * 2.3;
      dustPositions[index * 3] = Math.cos(angle) * radius;
      dustPositions[index * 3 + 1] = Math.sin(angle) * radius;
      dustPositions[index * 3 + 2] = (Math.random() - 0.5) * 1.6;
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({
      color: dark ? 0xa4c8ff : 0x4b7fc9,
      size: 0.025,
      transparent: true,
      opacity: dark ? 0.65 : 0.4,
      depthWrite: false,
    });
    rig.add(new THREE.Points(dustGeometry, dustMaterial));
    geometries.push(dustGeometry);
    materials.push(dustMaterial);

    const render = () => renderer.render(scene, camera);
    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 640 ? 10.5 : 9;
      camera.updateProjectionMatrix();
      render();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    let rigTween: gsap.core.Tween | undefined;
    let coreTween: gsap.core.Tween | undefined;
    const nodeTweens: gsap.core.Tween[] = [];
    if (!reducedMotion) {
      rigTween = gsap.to(orbit.rotation, {
        z: Math.PI * 2,
        duration: 42,
        ease: "none",
        repeat: -1,
        onUpdate: render,
      });
      coreTween = gsap.to(core.rotation, {
        x: Math.PI * 2,
        y: Math.PI * 2,
        duration: 34,
        ease: "none",
        repeat: -1,
        onUpdate: render,
      });
      nodes.forEach((node, index) => {
        nodeTweens.push(
          gsap.to(node.scale, {
            x: 1.3,
            y: 1.3,
            z: 1.3,
            duration: 1.8 + index * 0.25,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            delay: index * 0.2,
            onUpdate: render,
          }),
        );
      });
    }

    return () => {
      observer.disconnect();
      rigTween?.kill();
      coreTween?.kill();
      nodeTweens.forEach((tween) => tween.kill());
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [resolvedTheme]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full opacity-[0.23] dark:opacity-[0.3] sm:w-[80%] lg:w-[65%]"
      style={{ maskImage: "linear-gradient(to left, black 5%, transparent 100%)" }}
    />
  );
}

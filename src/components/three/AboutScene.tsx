"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";

export default function AboutScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.z = 7.6;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const rig = new THREE.Group();
    scene.add(rig);

    const gold = new THREE.Color("#d8c7a8");
    const pale = new THREE.Color("#f1e8d7");
    const muted = new THREE.Color("#8b7355");
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const pulseObjects: THREE.Mesh[] = [];

    const coreGeometry = new THREE.IcosahedronGeometry(0.73, 1);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: pale,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    rig.add(core);
    geometries.push(coreGeometry);
    materials.push(coreMaterial);

    const innerGeometry = new THREE.OctahedronGeometry(0.36, 1);
    const innerMaterial = new THREE.MeshBasicMaterial({
      color: gold,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    });
    const inner = new THREE.Mesh(innerGeometry, innerMaterial);
    rig.add(inner);
    geometries.push(innerGeometry);
    materials.push(innerMaterial);

    const ringSpecs = [
      { radius: 1.28, rotation: [0.7, 0.2, 0.1], opacity: 0.56 },
      { radius: 1.72, rotation: [1.13, 0.1, 0.8], opacity: 0.32 },
      { radius: 2.05, rotation: [0.15, 1.2, 1.25], opacity: 0.22 },
    ] as const;

    ringSpecs.forEach(({ radius, rotation, opacity }, index) => {
      const geometry = new THREE.TorusGeometry(radius, index === 0 ? 0.007 : 0.005, 5, 160);
      const material = new THREE.MeshBasicMaterial({
        color: index === 1 ? muted : gold,
        transparent: true,
        opacity,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(geometry, material);
      ring.rotation.set(rotation[0], rotation[1], rotation[2]);
      rig.add(ring);
      geometries.push(geometry);
      materials.push(material);
    });

    const nodePoints = [
      new THREE.Vector3(-1.65, 0.22, 0.42),
      new THREE.Vector3(0.9, 1.28, -0.12),
      new THREE.Vector3(1.62, -0.58, 0.18),
      new THREE.Vector3(-0.65, -1.42, -0.22),
      new THREE.Vector3(0.25, 0.48, 1.25),
    ];
    const nodeGeometry = new THREE.IcosahedronGeometry(0.075, 1);
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: pale });
    geometries.push(nodeGeometry);
    materials.push(nodeMaterial);

    nodePoints.forEach((point, index) => {
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      node.position.copy(point);
      rig.add(node);
      pulseObjects.push(node);

      const linkGeometry = new THREE.BufferGeometry().setFromPoints([
        point.clone().multiplyScalar(0.72),
        point,
      ]);
      const linkMaterial = new THREE.LineBasicMaterial({
        color: index % 2 === 0 ? gold : muted,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      });
      rig.add(new THREE.Line(linkGeometry, linkMaterial));
      geometries.push(linkGeometry);
      materials.push(linkMaterial);
    });

    const stars = new Float32Array(100 * 3);
    for (let index = 0; index < 100; index++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.25 + Math.random() * 1.35;
      stars[index * 3] = Math.cos(angle) * radius;
      stars[index * 3 + 1] = Math.sin(angle) * radius;
      stars[index * 3 + 2] = (Math.random() - 0.5) * 1.8;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(stars, 3));
    const starMaterial = new THREE.PointsMaterial({
      color: gold,
      size: 0.018,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    rig.add(new THREE.Points(starGeometry, starMaterial));
    geometries.push(starGeometry);
    materials.push(starMaterial);

    const render = () => renderer.render(scene, camera);
    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 520 ? 8.6 : 7.6;
      camera.updateProjectionMatrix();
      render();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    const visibleObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reducedMotion) idle.play();
      else idle.pause();
    });
    visibleObserver.observe(host);

    const idle = gsap.to(rig.rotation, {
      z: Math.PI * 2,
      duration: 48,
      ease: "none",
      repeat: -1,
      paused: true,
      onUpdate: render,
    });

    const pulses = reducedMotion
      ? []
      : pulseObjects.map((node, index) =>
          gsap.to(node.scale, {
            x: 1.75,
            y: 1.75,
            z: 1.75,
            duration: 1.8 + index * 0.22,
            delay: index * 0.27,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            onUpdate: render,
          }),
        );

    const rotateXTo = gsap.quickTo(rig.rotation, "x", { duration: 0.7, ease: "power2.out", onUpdate: render });
    const rotateYTo = gsap.quickTo(rig.rotation, "y", { duration: 0.7, ease: "power2.out", onUpdate: render });

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const bounds = host.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      rotateXTo(y * 0.22);
      rotateYTo(x * 0.3);
    };

    const onPointerLeave = () => {
      if (reducedMotion) return;
      rotateXTo(0);
      rotateYTo(0);
    };

    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerleave", onPointerLeave);

    return () => {
      observer.disconnect();
      visibleObserver.disconnect();
      idle.kill();
      pulses.forEach((tween) => tween.kill());
      gsap.killTweensOf(rig.rotation);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />;
}

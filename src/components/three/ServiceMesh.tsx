"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FaAws, FaBrain } from "react-icons/fa6";
import {
  SiLangchain,
  SiLanggraph,
  SiNextdotjs,
  SiPostgresql,
  SiRabbitmq,
  SiReact,
  SiRedis,
} from "react-icons/si";
import * as THREE from "three";

/**
 * Hero backdrop: a small backend system drawn in 3D around the portrait.
 * Requests (the bright dots) travel between the services. Clicking the hero
 * fires a burst; scrolling turns and pushes back the whole system.
 *
 * Positions are in units of "half the portrait width", so the system stays
 * wrapped around `anchor` at every screen size.
 */
const ORBIT_RADIUS = 1.72;

const NODES = [
  { name: "AWS", icon: FaAws, color: "#ff9900" },
  { name: "RAG", icon: FaBrain, color: "#b69cff" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
  { name: "Redis", icon: SiRedis, color: "#d82c20" },
  { name: "RabbitMQ", icon: SiRabbitmq, color: "#ff6600" },
  { name: "LangGraph", icon: SiLanggraph, color: "#1c3c3c" },
  { name: "LangChain", icon: SiLangchain, color: "#1c3c3c" },
  { name: "Next.js", icon: SiNextdotjs, color: "#f4f1ea" },
] as const;

// Keep every node on the same circle, with a small per-load angular variation.
const nodePositions = NODES.map((_, index) => {
  const spacing = (Math.PI * 2) / NODES.length;
  const jitter = (Math.random() - 0.5) * 0.2;
  const angle = Math.PI / 2 + index * spacing + jitter;
  return [
    Math.cos(angle) * ORBIT_RADIUS,
    Math.sin(angle) * ORBIT_RADIUS,
    (Math.random() - 0.5) * 0.65,
  ] as const;
});

const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 0],
  // Inner paths show the retrieval and orchestration flow.
  [1, 5], // RAG → LangGraph
  [1, 6], // RAG → LangChain
  [0, 4], // AWS → RabbitMQ
  [7, 1], // Next.js → RAG
];

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.7)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function labelTexture(text: string, dark: boolean) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const g = c.getContext("2d")!;
  g.font = "500 30px ui-monospace, 'DM Mono', monospace";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = dark ? "rgba(235,225,207,0.86)" : "rgba(78,65,48,0.86)";
  g.fillText(text, 128, 32);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function serviceMarkTexture(icon: typeof SiReact, color: string) {
  const svg = renderToStaticMarkup(createElement(icon, { size: 96, color }))
    .replace(/currentColor/g, color)
    .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
  const texture = new THREE.TextureLoader().load(
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
  );
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function ServiceMesh({ anchor }: { anchor: React.RefObject<HTMLElement | null> }) {
  const mount = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const host = mount.current;
    const section = host?.closest("section");
    if (!host || !section) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the hero still works, just without the 3D layer
    }

    const dark = resolvedTheme !== "light";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const line = new THREE.Color(dark ? "#d8c6a4" : "#b9a27f");
    const hot = new THREE.Color(dark ? "#f5e4c3" : "#a98350");
    const blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.z = 12;

    const rig = new THREE.Group(); // placed over the portrait
    const system = new THREE.Group(); // rotates
    rig.add(system);
    scene.add(rig);

    scene.add(new THREE.AmbientLight(0xffffff, dark ? 0.5 : 1.4));
    const key = new THREE.DirectionalLight(0x9cc4ff, 2.6);
    key.position.set(-3, 4, 6);
    const rim = new THREE.PointLight(0x5eead4, 24, 30);
    rim.position.set(4, -2, 3);
    scene.add(key, rim);

    const glow = glowTexture();
    const textures: THREE.Texture[] = [glow];

    // ── service nodes
    const shell = new THREE.IcosahedronGeometry(0.15, 0);
    const edges = new THREE.EdgesGeometry(shell);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: dark ? 0x9b8058 : 0xc5ad83,
      transparent: true,
      opacity: dark ? 0.1 : 0.16,
      roughness: 0.28,
      metalness: 0.42,
      clearcoat: 0.8,
      flatShading: true,
      depthWrite: false,
    });
    const edgeMat = new THREE.LineBasicMaterial({
      color: line,
      transparent: true,
      opacity: dark ? 0.72 : 0.82,
      depthWrite: false,
    });
    const nodes = NODES.map(({ name, icon, color }, index) => {
      const g = new THREE.Group();
      const pos = nodePositions[index];
      g.position.set(pos[0], pos[1], pos[2]);
      const markTexture = serviceMarkTexture(icon, color);
      textures.push(markTexture);
      const shellGroup = new THREE.Group();
      shellGroup.add(new THREE.Mesh(shell, shellMat), new THREE.LineSegments(edges, edgeMat));
      const logo = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: markTexture, transparent: true, depthWrite: false }),
      );
      logo.scale.set(0.12, 0.12, 1);
      const haloMat = new THREE.SpriteMaterial({
        map: glow,
        color: line,
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
        blending,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.setScalar(0.65);
      const tex = labelTexture(name, dark);
      textures.push(tex);
      const label = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }),
      );
      label.scale.set(0.8, 0.2, 1);
      label.position.y = -0.26;
      g.add(halo, shellGroup, logo, label);
      system.add(g);
      return { g, shellGroup, logo, halo, haloMat, base: g.position.clone(), flash: 0 };
    });

    // ── connections
    const linkMat = new THREE.LineBasicMaterial({
      color: line,
      transparent: true,
      opacity: dark ? 0.24 : 0.32,
    });
    const curves = LINKS.map(([a, b]) => {
      const from = nodes[a].base;
      const to = nodes[b].base;
      const mid = from.clone().add(to).multiplyScalar(0.5);
      mid.multiplyScalar(1.16); // bow outward, away from the portrait
      mid.z -= 0.25;
      const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
      system.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)), linkMat));
      return curve;
    });

    // ── requests
    const packetMat = new THREE.SpriteMaterial({
      map: glow,
      color: hot,
      transparent: true,
      depthWrite: false,
      blending,
    });
    const packets = Array.from({ length: 34 }, () => {
      const sprite = new THREE.Sprite(packetMat);
      sprite.visible = false;
      system.add(sprite);
      return { sprite, link: 0, t: 0, speed: 0 };
    });
    const send = () => {
      const p = packets.find((x) => !x.sprite.visible);
      if (!p) return;
      p.link = Math.floor(Math.random() * LINKS.length);
      p.t = 0;
      p.speed = 0.35 + Math.random() * 0.45;
      p.sprite.visible = true;
    };

    // ── dust for depth
    const count = window.innerWidth < 768 ? 140 : 380;
    const dustPos = new Float32Array(count * 3);
    const dustColors = new Float32Array(count * 3);
    const dustPhase = new Float32Array(count);
    const dustDrift = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 18;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 2;
      dustPhase[i] = Math.random() * Math.PI * 2;
      dustDrift[i * 3] = 0.025 + Math.random() * 0.035;
      dustDrift[i * 3 + 1] = 0.025 + Math.random() * 0.035;
      dustDrift[i * 3 + 2] = 0.01 + Math.random() * 0.02;
      dustColors[i * 3] = dustColors[i * 3 + 1] = dustColors[i * 3 + 2] = 0.15;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute("color", new THREE.BufferAttribute(dustColors, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        map: glow,
        color: line,
        size: 0.065,
        transparent: true,
        opacity: dark ? 0.82 : 0.68,
        depthWrite: false,
        blending,
        vertexColors: true,
      }),
    );
    scene.add(dust);

    // ── layout
    let width = 0;
    let height = 0;
    let unit = 1;
    const home = new THREE.Vector3();
    const place = () => {
      width = host.clientWidth;
      height = host.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const worldPerPx =
        (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z) / height;
      const h = host.getBoundingClientRect();
      const a = anchor.current?.getBoundingClientRect();
      const cx = a ? a.left - h.left + a.width / 2 : width / 2;
      const cy = a ? a.top - h.top + a.height / 2 : height / 2;
      const half = a ? a.width / 2 : 160;
      home.set((cx - width / 2) * worldPerPx, (height / 2 - cy) * worldPerPx, 0);
      // keep the outer nodes on screen on narrow phones
      unit = Math.min(half, (Math.min(cx, width - cx) - 28) / 1.6) * worldPerPx;
    };

    // ── input
    const pointer = new THREE.Vector2();
    const onPointer = (e: PointerEvent) => {
      pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest("a,button")) return;
      for (let i = 0; i < 12; i++) send();
    };

    // ── loop
    const clock = new THREE.Clock();
    let elapsed = 0;
    let nextSend = 0;
    const frame = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;
      const scroll = Math.min(1, Math.max(0, window.scrollY / (section.offsetHeight || 1)));
      const intro = reduced ? 1 : 1 - Math.pow(1 - Math.min(1, elapsed / 1.8), 3);

      rig.position.set(home.x, home.y + scroll * 1.2, -scroll * 3);
      rig.scale.setScalar(unit * (0.6 + 0.4 * intro));
      system.rotation.y +=
        (pointer.x * 0.22 +
          Math.sin(elapsed * 0.25) * 0.1 +
          scroll * 1.6 +
          (1 - intro) * -1.4 -
          system.rotation.y) *
        0.07;
      system.rotation.x += (pointer.y * 0.12 - system.rotation.x) * 0.06;

      nodes.forEach((n, i) => {
        n.g.position.y = n.base.y + Math.sin(elapsed * 0.8 + i * 1.7) * 0.035;
        n.shellGroup.rotation.x = elapsed * 0.3 + i;
        n.shellGroup.rotation.y = elapsed * 0.4 + i;
        n.logo.material.rotation = Math.sin(elapsed * 0.45 + i) * 0.04;
        n.flash = Math.max(0, n.flash - dt * 1.8);
        n.logo.scale.setScalar(0.12 * (1 + n.flash * 0.2));
        n.haloMat.opacity = 0.17 + n.flash * 0.42;
      });

      if (elapsed > nextSend) {
        send();
        nextSend = elapsed + 0.28;
      }
      for (const p of packets) {
        if (!p.sprite.visible) continue;
        p.t += dt * p.speed;
        if (p.t >= 1) {
          p.sprite.visible = false;
          nodes[LINKS[p.link][1]].flash = 1;
          continue;
        }
        curves[p.link].getPoint(p.t, p.sprite.position);
        p.sprite.scale.setScalar(0.08 + Math.sin(p.t * Math.PI) * 0.1);
      }

      const dustAttribute = dustGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const phase = dustPhase[i];
        const offset = i * 3;
        dustAttribute.array[offset] = dustPos[offset] + Math.sin(elapsed * 0.11 + phase) * dustDrift[offset];
        dustAttribute.array[offset + 1] =
          dustPos[offset + 1] + Math.sin(elapsed * 0.085 + phase * 1.3) * dustDrift[offset + 1];
        dustAttribute.array[offset + 2] =
          dustPos[offset + 2] + Math.sin(elapsed * 0.07 + phase * 0.7) * dustDrift[offset + 2];
      }
      dustAttribute.needsUpdate = true;
      const dustColorAttribute = dustGeo.getAttribute("color") as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        // Keep every mote visible while its glow gently pulses.
        const twinkle =
          0.58 + Math.pow((Math.sin(elapsed * (1.25 + (i % 7) * 0.16) + dustPhase[i]) + 1) / 2, 2) * 0.42;
        const offset = i * 3;
        dustColorAttribute.array[offset] = twinkle;
        dustColorAttribute.array[offset + 1] = twinkle;
        dustColorAttribute.array[offset + 2] = twinkle;
      }
      dustColorAttribute.needsUpdate = true;
      dust.position.y = scroll * 1.2;
      renderer.render(scene, camera);
    };

    place();
    const ro = new ResizeObserver(() => {
      place();
    });
    ro.observe(host);
    if (anchor.current) ro.observe(anchor.current);
    // fonts and images can shift the portrait after first paint
    const settle = window.setTimeout(() => {
      place();
    }, 1200);

    clock.getDelta();
    renderer.setAnimationLoop(frame);

    if (!reduced) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      section.addEventListener("click", onClick);
    }

    return () => {
      window.clearTimeout(settle);
      renderer.setAnimationLoop(null);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      section.removeEventListener("click", onClick);
      scene.traverse((o) => {
        const obj = o as THREE.Mesh;
        obj.geometry?.dispose();
        const m = obj.material as THREE.Material | undefined;
        m?.dispose();
      });
      shell.dispose();
      edges.dispose();
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [resolvedTheme, anchor]);

  return <div ref={mount} aria-hidden className="pointer-events-none absolute inset-0 -z-10" />;
}

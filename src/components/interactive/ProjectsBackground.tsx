"use client";

import { useEffect, useRef } from "react";

/**
 * ProjectsBackground
 * ------------------
 * An ambient, interactive circuit-trace background for the Projects section.
 *
 * Concept: orthogonal (right-angle) traces like a PCB, with small "signal"
 * pulses that travel the traces in the same accent colors used by the
 * project cards. Moving the cursor over the board brightens nearby traces
 * and nodes, like touching a live circuit — a nod to full-stack work
 * (client <-> server, request <-> response).
 *
 * Usage: place as the first child of a `relative` section, absolutely
 * positioned to fill it, with your actual content given `relative z-10`.
 *
 *   <section id="projects" className="relative isolate ...">
 *     <ProjectsBackground />
 *     <div className="relative z-10"> ...existing content... </div>
 *   </section>
 *
 * Respects prefers-reduced-motion (renders a static board, no pulses).
 */

type Node = {
  x: number;
  y: number;
  active: number; // 0..1, eased toward 1 near the cursor
};

type Edge = {
  a: number;
  b: number;
};

type Pulse = {
  points: { x: number; y: number }[];
  segLengths: number[];
  totalLength: number;
  dist: number;
  speed: number;
  color: string;
  life: number; // 0..1 fade in/out
};

const ACCENTS = ["#3F72AF", "#10B981", "#F59E0B", "#8B5CF6"];
const SPACING = 72; // grid spacing in px
const JITTER = 10; // px of random offset per node
const KEEP_EDGE_RATIO = 0.42; // sparsity of the circuit
const HOVER_RADIUS = 150;

export default function ProjectsBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let isDark = document.documentElement.classList.contains("dark");
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let nodes: Node[] = [];
    let edges: Edge[] = [];
    let adjacency: number[][] = [];
    let pulses: Pulse[] = [];

    const mouse = { x: -9999, y: -9999 };

    function buildBoard() {
      nodes = [];
      edges = [];

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;

      const indexOf = (c: number, r: number) => r * cols + c;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          nodes.push({
            x: c * SPACING + (Math.random() - 0.5) * JITTER,
            y: r * SPACING + (Math.random() - 0.5) * JITTER,
            active: 0,
          });
        }
      }

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (c < cols - 1 && Math.random() < KEEP_EDGE_RATIO) {
            edges.push({ a: indexOf(c, r), b: indexOf(c + 1, r) });
          }
          if (r < rows - 1 && Math.random() < KEEP_EDGE_RATIO) {
            edges.push({ a: indexOf(c, r), b: indexOf(c, r + 1) });
          }
        }
      }

      adjacency = nodes.map(() => []);
      edges.forEach((e, i) => {
        adjacency[e.a].push(i);
        adjacency[e.b].push(i);
      });

      pulses = [];
    }

    function resize() {
      const rect = container!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildBoard();
    }

    function otherEnd(edge: Edge, nodeIdx: number) {
      return edge.a === nodeIdx ? edge.b : edge.a;
    }

    function spawnPulse() {
      if (edges.length === 0) return;

      const startEdgeIdx = Math.floor(Math.random() * edges.length);
      const startEdge = edges[startEdgeIdx];
      let currentNode = Math.random() < 0.5 ? startEdge.a : startEdge.b;

      const path: { x: number; y: number }[] = [{ x: nodes[currentNode].x, y: nodes[currentNode].y }];

      const steps = 3 + Math.floor(Math.random() * 3);
      let lastEdgeIdx = -1;

      for (let i = 0; i < steps; i++) {
        const candidates = adjacency[currentNode].filter((idx) => idx !== lastEdgeIdx);
        if (candidates.length === 0) break;
        const edgeIdx = candidates[Math.floor(Math.random() * candidates.length)];
        const nextNode = otherEnd(edges[edgeIdx], currentNode);
        path.push({ x: nodes[nextNode].x, y: nodes[nextNode].y });
        currentNode = nextNode;
        lastEdgeIdx = edgeIdx;
      }

      if (path.length < 2) return;

      const segLengths: number[] = [];
      let totalLength = 0;
      for (let i = 0; i < path.length - 1; i++) {
        const dx = path[i + 1].x - path[i].x;
        const dy = path[i + 1].y - path[i].y;
        const len = Math.sqrt(dx * dx + dy * dy);
        segLengths.push(len);
        totalLength += len;
      }

      pulses.push({
        points: path,
        segLengths,
        totalLength,
        dist: 0,
        speed: 90 + Math.random() * 60, // px/sec
        color: ACCENTS[Math.floor(Math.random() * ACCENTS.length)],
        life: 0,
      });
    }

    function pointAt(pulse: Pulse) {
      let remaining = pulse.dist;
      for (let i = 0; i < pulse.segLengths.length; i++) {
        if (remaining <= pulse.segLengths[i]) {
          const t = pulse.segLengths[i] === 0 ? 0 : remaining / pulse.segLengths[i];
          const p0 = pulse.points[i];
          const p1 = pulse.points[i + 1];
          return { x: p0.x + (p1.x - p0.x) * t, y: p0.y + (p1.y - p0.y) * t };
        }
        remaining -= pulse.segLengths[i];
      }
      const last = pulse.points[pulse.points.length - 1];
      return { x: last.x, y: last.y };
    }

    let lastTime = performance.now();
    let spawnTimer = 0;

    function draw(now: number) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const traceColor = isDark ? "55, 65, 81" : "63, 114, 175"; // gray-dark / primary-light rgb
      const nodeColor = isDark ? "63, 142, 252" : "63, 114, 175"; // primary-dark / primary-light

      ctx!.clearRect(0, 0, width, height);

      // Update node activity based on cursor proximity
      for (const node of nodes) {
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const target = dist < HOVER_RADIUS ? 1 - dist / HOVER_RADIUS : 0;
        node.active += (target - node.active) * 0.12;
      }

      // Draw traces
      ctx!.lineWidth = 1;
      for (const edge of edges) {
        const n1 = nodes[edge.a];
        const n2 = nodes[edge.b];
        const activity = Math.max(n1.active, n2.active);
        const alpha = isDark ? 0.14 + activity * 0.5 : 0.16 + activity * 0.45;
        ctx!.strokeStyle = `rgba(${traceColor}, ${alpha})`;
        ctx!.beginPath();
        ctx!.moveTo(n1.x, n1.y);
        ctx!.lineTo(n2.x, n2.y);
        ctx!.stroke();
      }

      // Draw nodes
      for (const node of nodes) {
        const r = 1.4 + node.active * 2.2;
        const alpha = (isDark ? 0.25 : 0.3) + node.active * 0.6;
        ctx!.fillStyle = `rgba(${nodeColor}, ${alpha})`;
        ctx!.beginPath();
        ctx!.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx!.fill();

        if (node.active > 0.05) {
          ctx!.fillStyle = `rgba(${nodeColor}, ${node.active * 0.12})`;
          ctx!.beginPath();
          ctx!.arc(node.x, node.y, r * 4, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      // Update + draw pulses
      if (!prefersReducedMotion) {
        spawnTimer -= dt;
        if (spawnTimer <= 0 && pulses.length < 5) {
          spawnPulse();
          spawnTimer = 0.9 + Math.random() * 1.4;
        }

        pulses = pulses.filter((p) => p.dist < p.totalLength);
        for (const pulse of pulses) {
          pulse.dist += pulse.speed * dt;
          pulse.life = Math.min(pulse.life + dt * 3, 1);
          const fadeOut =
            pulse.dist > pulse.totalLength - 20 ? Math.max((pulse.totalLength - pulse.dist) / 20, 0) : 1;

          const pos = pointAt(pulse);
          const alpha = pulse.life * fadeOut;

          ctx!.fillStyle = pulse.color;
          ctx!.globalAlpha = alpha;
          ctx!.beginPath();
          ctx!.arc(pos.x, pos.y, 3, 0, Math.PI * 2);
          ctx!.fill();

          ctx!.globalAlpha = alpha * 0.25;
          ctx!.beginPath();
          ctx!.arc(pos.x, pos.y, 8, 0, Math.PI * 2);
          ctx!.fill();
          ctx!.globalAlpha = 1;
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    function handlePointerMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }

    function handlePointerLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(container);
    resize();

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden mask-[radial-gradient(ellipse_80%_70%_at_50%_40%,black_40%,transparent_100%)]"
    >
      <canvas ref={canvasRef} className="block" />
    </div>
  );
}

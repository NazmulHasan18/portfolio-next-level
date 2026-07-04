"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface CircuitNode {
  x: number;
  y: number;
}

interface CircuitEdge {
  a: CircuitNode;
  b: CircuitNode;
  corner: { x: number; y: number };
  split: number; // fraction of the path (0-1) where the elbow corner sits
}

interface Pulse {
  edge: CircuitEdge;
  start: number;
  duration: number;
  reverse: boolean;
}

// Matches the site's existing accent tokens (#3F72AF light / #3F8EFC dark)
const LIGHT_LINE = "63, 114, 175";
const DARK_LINE = "63, 142, 252";

export default function AboutBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas === null) return;
    const canvasEl: HTMLCanvasElement = canvas;
    const ctx = canvas.getContext("2d");
    if (ctx === null) return;
    const ctxEl: CanvasRenderingContext2D = ctx;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const rgb = resolvedTheme === "dark" ? DARK_LINE : LIGHT_LINE;

    let width = 0;
    let height = 0;
    let nodes: CircuitNode[] = [];
    let edges: CircuitEdge[] = [];
    let pulses: Pulse[] = [];
    const mouse = { x: -9999, y: -9999 };
    let rafId = 0;
    let lastPulseAt = 0;

    function makeEdge(a: CircuitNode, b: CircuitNode): CircuitEdge {
      const horizontalFirst = Math.random() > 0.5;
      const corner = horizontalFirst ? { x: b.x, y: a.y } : { x: a.x, y: b.y };
      const seg1Len = Math.hypot(corner.x - a.x, corner.y - a.y);
      const seg2Len = Math.hypot(b.x - corner.x, b.y - corner.y);
      const total = seg1Len + seg2Len || 1;
      return { a, b, corner, split: seg1Len / total };
    }

    function pointOnEdge(edge: CircuitEdge, t: number) {
      if (t <= edge.split) {
        const lt = edge.split === 0 ? 0 : t / edge.split;
        return {
          x: edge.a.x + (edge.corner.x - edge.a.x) * lt,
          y: edge.a.y + (edge.corner.y - edge.a.y) * lt,
        };
      }
      const lt = edge.split === 1 ? 0 : (t - edge.split) / (1 - edge.split);
      return {
        x: edge.corner.x + (edge.b.x - edge.corner.x) * lt,
        y: edge.corner.y + (edge.b.y - edge.corner.y) * lt,
      };
    }

    function buildGrid() {
      const cols = Math.max(6, Math.floor(width / 150));
      const rows = Math.max(4, Math.floor(height / 130));
      const cellW = width / cols;
      const cellH = height / rows;
      const grid: CircuitNode[][] = [];

      for (let r = 0; r <= rows; r++) {
        const row: CircuitNode[] = [];
        for (let c = 0; c <= cols; c++) {
          row.push({
            x: c * cellW + (Math.random() - 0.5) * cellW * 0.35,
            y: r * cellH + (Math.random() - 0.5) * cellH * 0.35,
          });
        }
        grid.push(row);
      }

      nodes = grid.flat();
      edges = [];

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const a = grid[r][c];
          if (c < cols && Math.random() > 0.35) edges.push(makeEdge(a, grid[r][c + 1]));
          if (r < rows && Math.random() > 0.35) edges.push(makeEdge(a, grid[r + 1][c]));
        }
      }
    }

    function resize() {
      const parent = canvasEl.parentElement;
      if (parent === null) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = width * dpr;
      canvasEl.height = height * dpr;
      canvasEl.style.width = `${width}px`;
      canvasEl.style.height = `${height}px`;
      ctxEl.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
    }

    function handleMouseMove(e: MouseEvent) {
      const rect = canvasEl.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }

    function handleMouseLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }

    function draw(time: number) {
      ctxEl.clearRect(0, 0, width, height);

      if (!prefersReducedMotion && time - lastPulseAt > 900 && edges.length) {
        lastPulseAt = time;
        const edge = edges[Math.floor(Math.random() * edges.length)];
        pulses.push({
          edge,
          start: time,
          duration: 1100 + Math.random() * 500,
          reverse: Math.random() > 0.5,
        });
        if (pulses.length > 10) pulses.shift();
      }

      const glowRadius = 190;

      for (const edge of edges) {
        const midX = (edge.a.x + edge.corner.x + edge.b.x) / 3;
        const midY = (edge.a.y + edge.corner.y + edge.b.y) / 3;
        const dist = Math.hypot(midX - mouse.x, midY - mouse.y);
        const boost = Math.max(0, 1 - dist / glowRadius);
        const alpha = 0.07 + boost * 0.35;

        ctxEl.strokeStyle = `rgba(${rgb}, ${alpha})`;
        ctxEl.lineWidth = 1;
        ctxEl.beginPath();
        ctxEl.moveTo(edge.a.x, edge.a.y);
        ctxEl.lineTo(edge.corner.x, edge.corner.y);
        ctxEl.lineTo(edge.b.x, edge.b.y);
        ctxEl.stroke();
      }

      for (const node of nodes) {
        const dist = Math.hypot(node.x - mouse.x, node.y - mouse.y);
        const boost = Math.max(0, 1 - dist / glowRadius);
        const alpha = 0.12 + boost * 0.55;
        const size = 1.4 + boost * 1.6;
        ctxEl.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctxEl.beginPath();
        ctxEl.arc(node.x, node.y, size, 0, Math.PI * 2);
        ctxEl.fill();
      }

      if (!prefersReducedMotion) {
        pulses = pulses.filter((p) => time - p.start < p.duration);
        for (const pulse of pulses) {
          const progress = (time - pulse.start) / pulse.duration;
          const t = pulse.reverse ? 1 - progress : progress;

          for (let i = 0; i < 6; i++) {
            const trailT = Math.min(1, Math.max(0, t - i * 0.025));
            const pos = pointOnEdge(pulse.edge, trailT);
            const trailAlpha = (1 - progress) * (1 - i * 0.15) * 0.9;
            if (trailAlpha <= 0) continue;
            ctxEl.fillStyle = `rgba(${rgb}, ${trailAlpha})`;
            ctxEl.beginPath();
            ctxEl.arc(pos.x, pos.y, 2.2 - i * 0.25, 0, Math.PI * 2);
            ctxEl.fill();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [resolvedTheme]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

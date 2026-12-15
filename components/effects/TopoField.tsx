"use client";

import { useEffect, useRef } from "react";
import { reduceMotion } from "@/lib/gsap";

/* A live topographic map: the contour lines of a slowly drifting height field, traced with marching squares on a canvas.
   The pointer raises a summit and lights the lines near it, like a lamp held over the survey sheet; a press sends a ripple
   out across the terrain. Decorative only (aria-hidden). Under reduced motion it draws one still frame and stops. */

const CELL = 14; // grid step in CSS px: smaller is smoother and slower
const LEVELS = Array.from({ length: 22 }, (_, i) => -1.1 + i * 0.13);
const SCALE = 1 / 560; // terrain feature size in px

// Seeded 2D simplex noise (Gustavson), about -1..1.
function makeNoise(seed: number) {
  const perm = new Uint8Array(512);
  const base = Array.from({ length: 256 }, (_, i) => i);
  let s = seed;
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [base[i], base[j]] = [base[j], base[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = base[i & 255];
  const GX = [1, -1, 1, -1, 1, -1, 0, 0], GY = [1, 1, -1, -1, 0, 0, 1, -1];
  const F2 = 0.5 * (Math.sqrt(3) - 1), G2 = (3 - Math.sqrt(3)) / 6;
  const corner = (g: number, x: number, y: number) => {
    const t = 0.5 - x * x - y * y;
    return t > 0 ? t * t * t * t * (GX[g & 7] * x + GY[g & 7] * y) : 0;
  };
  return (x: number, y: number) => {
    const k = (x + y) * F2, i = Math.floor(x + k), j = Math.floor(y + k);
    const u = (i + j) * G2, x0 = x - i + u, y0 = y - j + u;
    const i1 = x0 > y0 ? 1 : 0, j1 = 1 - i1;
    const ii = i & 255, jj = j & 255;
    return 70 * (
      corner(perm[ii + perm[jj]], x0, y0) +
      corner(perm[ii + i1 + perm[jj + j1]], x0 - i1 + G2, y0 - j1 + G2) +
      corner(perm[ii + 1 + perm[jj + 1]], x0 - 1 + 2 * G2, y0 - 1 + 2 * G2)
    );
  };
}

// Marching squares: for each of the 16 corner cases, the cell edges a contour segment joins (0 top, 1 right, 2 bottom, 3 left).
const CASES: number[][] = [[], [3, 2], [2, 1], [3, 1], [0, 1], [3, 0, 2, 1], [0, 2], [3, 0], [3, 0], [0, 2], [0, 1, 3, 2], [0, 1], [3, 1], [2, 1], [3, 2], []];

const rgb = (hex: string) => {
  const h = hex.trim().replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

export function TopoField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const host = canvas?.closest<HTMLElement>(".hero");
    if (!canvas || !ctx || !host) return;

    const still = reduceMotion();
    const noise = makeNoise(11);
    const ink = () => rgb(getComputedStyle(canvas).getPropertyValue("--ink") || "#1c1b18");
    let line = ink();
    let w = 0, h = 0, cols = 0, rows = 0, field = new Float32Array(0);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, lift: 0, on: false };
    const ripples: { x: number; y: number; t0: number }[] = [];
    const start = performance.now();
    let frame = 0, last = 0, visible = true;

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL) + 1; rows = Math.ceil(h / CELL) + 1;
      field = new Float32Array(cols * rows);
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const drift = still ? 0 : t;
      // Ease the pointer and its summit, so the terrain swells and settles rather than snapping.
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      pointer.lift += ((pointer.on ? 1 : 0) - pointer.lift) * 0.06;
      while (ripples.length && t - ripples[0].t0 > 3) ripples.shift();

      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          const x = gx * CELL, y = gy * CELL;
          let v = 0.68 * noise(x * SCALE + drift * 0.018, y * SCALE - drift * 0.006)
            + 0.32 * noise(x * SCALE * 2.3 - drift * 0.012 + 7.1, y * SCALE * 2.3 + drift * 0.01 + 3.3);
          if (pointer.lift > 0.01) {
            const dx = x - pointer.x, dy = y - pointer.y;
            v += 1.05 * pointer.lift * Math.exp(-(dx * dx + dy * dy) / (2 * 150 * 150));
          }
          for (const r of ripples) {
            const age = t - r.t0, d = Math.hypot(x - r.x, y - r.y) - age * 380;
            v += 0.42 * Math.exp(-age / 1.1) * Math.exp(-(d * d) / (2 * 46 * 46));
          }
          field[gy * cols + gx] = v;
        }
      }

      ctx.clearRect(0, 0, w, h);
      // The map prints in: levels appear lowest first as the page curtain lifts.
      const shown = still ? LEVELS.length : Math.min(LEVELS.length, Math.floor(LEVELS.length * Math.max(0, (t - 0.9) / 1.6)));
      const lit = pointer.lift > 0.01;
      const lamp = (a: number, b: number) => {
        if (!lit) return `rgba(${line}, ${a})`;
        const g = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 340);
        g.addColorStop(0, `rgba(${line}, ${a + (b - a) * pointer.lift})`);
        g.addColorStop(1, `rgba(${line}, ${a})`);
        return g;
      };
      for (let li = 0; li < shown; li++) {
        const level = LEVELS[li];
        const index = li % 5 === 2; // every fifth line is an index contour, heavier, as on a printed map
        ctx.setLineDash(!index && li % 3 === 1 ? [3, 7] : []); // some dashed, like the static backdrop
        ctx.beginPath();
        for (let gy = 0; gy < rows - 1; gy++) {
          for (let gx = 0; gx < cols - 1; gx++) {
            const i = gy * cols + gx;
            const a = field[i], b = field[i + 1], c = field[i + cols + 1], d = field[i + cols];
            const segs = CASES[(a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0)];
            if (!segs.length) continue;
            const x = gx * CELL, y = gy * CELL;
            const edge = (e: number): [number, number] =>
              e === 0 ? [x + CELL * (level - a) / (b - a), y]
              : e === 1 ? [x + CELL, y + CELL * (level - b) / (c - b)]
              : e === 2 ? [x + CELL * (level - d) / (c - d), y + CELL]
              : [x, y + CELL * (level - a) / (d - a)];
            for (let s = 0; s < segs.length; s += 2) {
              const p = edge(segs[s]), q = edge(segs[s + 1]);
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
            }
          }
        }
        ctx.lineWidth = index ? 1.2 : 1;
        ctx.strokeStyle = index ? lamp(0.2, 0.5) : lamp(0.1, 0.34);
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (!visible || now - last < 33) return; // about 30 fps, and nothing while off screen
      last = now;
      draw(now);
    };

    size();
    // The palette picker swaps tokens on <html>; the lines follow it.
    const mo = new MutationObserver(() => { line = ink(); if (still) draw(performance.now()); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-palette"] });
    if (still) {
      draw(performance.now());
      const ro = new ResizeObserver(() => { size(); draw(performance.now()); });
      ro.observe(canvas);
      return () => { ro.disconnect(); mo.disconnect(); };
    }

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return; // touch gets ripples, not a summit that would stick under the finger
      const p = local(e);
      if (!pointer.on) { pointer.x = p.x; pointer.y = p.y; }
      pointer.tx = p.x; pointer.ty = p.y; pointer.on = true;
    };
    const leave = () => { pointer.on = false; };
    const press = (e: PointerEvent) => {
      if ((e.target as Element).closest("a, button")) return;
      const p = local(e);
      ripples.push({ ...p, t0: (performance.now() - start) / 1000 });
      if (ripples.length > 4) ripples.shift();
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointerdown", press);
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(canvas);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      mo.disconnect();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointerdown", press);
    };
  }, []);

  return <canvas className="hero__topo" ref={ref} aria-hidden="true" />;
}

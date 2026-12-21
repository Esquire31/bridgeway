"use client";

import { useEffect, useRef } from "react";
import { reduceMotion } from "@/lib/gsap";

const SCALE = 0.5; // drawn at half resolution: the trail is soft anyway, and the dot screen (CSS) stays sharp
const BRUSH = 130; // brush radius, CSS px
const LEFT = 0.12; // share of the trail still showing after a second
const LIFE = 1600; // ms a point of the trail uncovers the stacking cards' photos, about as long as the trail shows

/* A trail of light the pointer leaves as it moves, gone a second or so after it stops, after the hero of
   outsourceconsultants.com/services. One canvas laid over the page and blended in (pointer-glow.css), so it tints what it
   passes over: photos and the opaque stacking cards included. Fine pointers only; nothing under reduced motion. */
export function PointerGlow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduceMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const ctx = canvas.getContext("2d")!;

    // The brush: a soft dot in the palette's accent (the canvas's CSS color), redrawn when the palette changes.
    const brush = document.createElement("canvas");
    let colour = "";
    const tint = () => {
      const c = getComputedStyle(canvas).color;
      if (c === colour) return;
      colour = c;
      const r = BRUSH * SCALE;
      brush.width = brush.height = r * 2;
      const b = brush.getContext("2d")!;
      const g = b.createRadialGradient(r, r, 0, r, r, r);
      g.addColorStop(0, "rgba(0,0,0,0.5)");
      g.addColorStop(0.5, "rgba(0,0,0,0.22)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      b.fillStyle = g;
      b.fillRect(0, 0, r * 2, r * 2);
      b.globalCompositeOperation = "source-in"; // colour the soft shape; a gradient to a transparent colour would grey its edge
      b.fillStyle = c;
      b.fillRect(0, 0, r * 2, r * 2);
    };
    const size = () => { canvas.width = window.innerWidth * SCALE; canvas.height = window.innerHeight * SCALE; };
    size();

    // The stacking cards' photos (CardStack) show only where the trail is (card-stack.css): each on-screen photo is masked
    // by soft dots at the trail's recent points, fading with age as the trail does.
    document.documentElement.classList.add("has-trail");
    const photos = document.getElementsByClassName("card-stack__photo") as HTMLCollectionOf<HTMLElement>;
    const points: { x: number; y: number; t: number }[] = [];
    const reveal = (now: number) => {
      while (points.length && now - points[0].t > LIFE) points.shift();
      for (const p of photos) {
        const r = p.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        if (!points.length) { p.style.removeProperty("--reveal"); continue; }
        p.style.setProperty("--reveal", points.map((q) =>
          `radial-gradient(circle ${BRUSH}px at ${Math.round(q.x - r.left)}px ${Math.round(q.y - r.top)}px, rgb(0 0 0 / ${(1 - (now - q.t) / LIFE).toFixed(2)}) 30%, transparent)`,
        ).join(","));
      }
    };

    // The brush eases after the pointer and stamps along the way it went; the canvas fades every frame.
    let x = -1, y = -1, tx = 0, ty = 0, raf = 0, last = 0, still = 0;
    const frame = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = `rgba(0,0,0,${1 - Math.pow(LEFT, dt / 1000)})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "source-over";
      const nx = x + (tx - x) * 0.3, ny = y + (ty - y) * 0.3;
      const dist = Math.hypot(nx - x, ny - y);
      if (dist > 0.5) {
        const steps = Math.ceil(dist / 8), r = BRUSH * SCALE;
        for (let i = 1; i <= steps; i++) {
          ctx.drawImage(brush, (x + ((nx - x) * i) / steps) * SCALE - r, (y + ((ny - y) * i) / steps) * SCALE - r);
        }
        still = 0;
        const p = points[points.length - 1];
        if (!p || Math.hypot(nx - p.x, ny - p.y) > 24) points.push({ x: nx, y: ny, t: now });
        if (points.length > 48) points.shift();
      } else still += dt;
      x = nx;
      y = ny;
      reveal(now);
      // Two seconds still and the trail has faded: clear what rounding leaves and stop drawing until the pointer moves.
      if (still > 2000) { ctx.clearRect(0, 0, canvas.width, canvas.height); raf = 0; }
      else raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (x < 0) { x = tx; y = ty; }
      tint(); // cheap when the colour has not changed; the palette can change at any time
      if (!raf) { still = 0; last = performance.now(); raf = requestAnimationFrame(frame); }
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", size);
      document.documentElement.classList.remove("has-trail");
    };
  }, []);

  return <canvas className="pointer-glow" ref={ref} aria-hidden="true" />;
}

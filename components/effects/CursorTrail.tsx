"use client";

import { useEffect, useRef } from "react";
import { reduceMotion } from "@/lib/gsap";

const TRAIL = 14;
const LINK = "a, button, [role='button'], label, summary, select, input[type='checkbox'], input[type='radio']";

/* A ring that follows the pointer, with a chain of dots trailing behind it. Fine pointers only; the native cursor is hidden while it runs. */
export function CursorTrail() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const ring = ringRef.current;
    if (!root || !ring) return;
    if (!window.matchMedia("(pointer: fine)").matches || reduceMotion()) return;

    const dots = Array.from(root.querySelectorAll<HTMLElement>(".cursor__dot"));
    const target = { x: 0, y: 0 };
    const head = { x: 0, y: 0 };
    const chain = dots.map(() => ({ x: 0, y: 0 }));
    let scale = 1;
    let goal = 1;
    let visible = false;
    let pressed = false;
    let frame = 0;

    document.documentElement.classList.add("has-cursor");

    const show = () => {
      if (visible) return;
      visible = true;
      root.style.opacity = "1";
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (!visible) {
        // First move since the pointer entered: start the ring and its trail under the pointer, not at the corner.
        head.x = e.clientX;
        head.y = e.clientY;
        chain.forEach((p) => { p.x = e.clientX; p.y = e.clientY; });
      }
      target.x = e.clientX;
      target.y = e.clientY;
      const over = e.target instanceof Element && e.target.closest(LINK);
      goal = over ? 1.9 : pressed ? 0.7 : 1;
      show();
      request();
    };
    const onDown = () => { pressed = true; goal = 0.7; request(); };
    const onUp = () => { pressed = false; goal = 1; request(); };
    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      visible = false;
      root.style.opacity = "0";
    };

    const tick = () => {
      frame = 0;
      head.x += (target.x - head.x) * 0.24;
      head.y += (target.y - head.y) * 0.24;
      scale += (goal - scale) * 0.2;
      ring.style.transform = `translate3d(${head.x}px, ${head.y}px, 0) translate(-50%, -50%) scale(${scale})`;

      let leader = head;
      let moving = false;
      chain.forEach((p, i) => {
        const ease = 0.38 - i * 0.02;
        const dx = leader.x - p.x;
        const dy = leader.y - p.y;
        p.x += dx * ease;
        p.y += dy * ease;
        if (Math.abs(dx) + Math.abs(dy) > 0.1) moving = true;
        const s = 1 - (i / TRAIL) * 0.75;
        dots[i].style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${s})`;
        dots[i].style.opacity = String(1 - (i / TRAIL) * 0.85);
        leader = p;
      });
      // Keep ticking until the ring has settled, then stop until the next pointer move.
      if (moving || Math.abs(target.x - head.x) + Math.abs(target.y - head.y) > 0.1 || Math.abs(goal - scale) > 0.001) request();
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(tick); };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerout", onOut);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerout", onOut);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div className="cursor" ref={rootRef} aria-hidden="true">
      {Array.from({ length: TRAIL }, (_, i) => (
        <span className="cursor__dot" key={i} />
      ))}
      <div className="cursor__ring" ref={ringRef} />
    </div>
  );
}

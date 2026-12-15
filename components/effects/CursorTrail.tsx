"use client";

import { useEffect, useRef } from "react";
import { reduceMotion } from "@/lib/gsap";

const LINK = "a, button, [role='button'], label, summary, select, input[type='checkbox'], input[type='radio']";

/* A ring that follows the pointer and opens up over links. Fine pointers only. The native cursor always stays visible:
   the ring is a companion to it, never a replacement. */
export function CursorTrail() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const ring = ringRef.current;
    if (!root || !ring) return;
    if (!window.matchMedia("(pointer: fine)").matches || reduceMotion()) return;

    const target = { x: 0, y: 0 };
    const head = { x: 0, y: 0 };
    let scale = 1;
    let goal = 1;
    let visible = false;
    let pressed = false;
    let frame = 0;

    const show = () => {
      if (visible) return;
      visible = true;
      root.style.opacity = "1";
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (!visible) {
        // First move since the pointer entered: start the ring under the pointer, not at the corner.
        head.x = e.clientX;
        head.y = e.clientY;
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

      // Keep ticking until the ring has settled, then stop until the next pointer move.
      if (Math.abs(target.x - head.x) + Math.abs(target.y - head.y) > 0.1 || Math.abs(goal - scale) > 0.001) request();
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
    };
  }, []);

  return (
    <div className="cursor" ref={rootRef} aria-hidden="true">
      <div className="cursor__ring" ref={ringRef} />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

const KEY = "bw-palette";

/* TEMP: switches between the current palette and the trial palette. Remove this file, its layout mount and the palette CSS once decided. */
export function PaletteToggle() {
  const [trial, setTrial] = useState(false);

  useEffect(() => {
    setTrial(document.documentElement.dataset.palette === "trial");
  }, []);

  const toggle = () => {
    const next = !trial;
    setTrial(next);
    if (next) document.documentElement.dataset.palette = "trial";
    else delete document.documentElement.dataset.palette;
    try {
      localStorage.setItem(KEY, next ? "trial" : "neutral");
    } catch {
      // Storage can be blocked; the toggle still works for this page view.
    }
  };

  return (
    <button type="button" className="palette-toggle" onClick={toggle} aria-pressed={trial}>
      Trial palette: {trial ? "on" : "off"}
    </button>
  );
}

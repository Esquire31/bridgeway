"use client";

import { useEffect, useState } from "react";

const KEY = "bw-palette";

/* Ids match html[data-palette="…"] in styles/base/palettes.css; "" is the committed palette in tokens.css. */
const PALETTES = [
  { id: "", label: "Bone & moss (current)" },
  { id: "oxblood", label: "Oat & oxblood" },
  { id: "clay", label: "Sand, bottle green & clay" },
  { id: "stonecobalt", label: "Stone & cobalt" },
  { id: "graphitered", label: "Graphite & vermilion" },
  { id: "inklime", label: "Ink & lime" },
];

/* TEMP: picks a palette to compare. Remove this file, its layout mount and styles/base/palettes.css once decided. */
export function PaletteToggle() {
  const [palette, setPalette] = useState("");

  useEffect(() => {
    const saved = document.documentElement.dataset.palette ?? "";
    // A palette saved before the trial set was cut no longer exists: fall back to the committed one.
    if (PALETTES.some((p) => p.id === saved)) setPalette(saved);
    else pick("");
  }, []);

  const pick = (id: string) => {
    setPalette(id);
    if (id) document.documentElement.dataset.palette = id;
    else delete document.documentElement.dataset.palette;
    try {
      localStorage.setItem(KEY, id || "neutral");
    } catch {
      // Storage can be blocked; the picker still works for this page view.
    }
  };

  return (
    <label className="palette-toggle">
      Palette
      <select value={palette} onChange={(e) => pick(e.target.value)}>
        {PALETTES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
      </select>
    </label>
  );
}

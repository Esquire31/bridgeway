"use client";

import { useEffect, useState } from "react";

const KEY = "bw-palette";

/* Ids match html[data-palette="…"] in styles/base/palettes.css; "" is the committed palette in tokens.css. */
const PALETTES = [
  { id: "", label: "Bone & moss (current)" },
  { id: "tangerine", label: "Navy & tangerine" },
  { id: "signal", label: "Bone & signal" },
  { id: "signalground", label: "Signal & graphite" },
  { id: "slatemustard", label: "Slate & mustard" },
  { id: "slatemint", label: "Slate & mint" },
  { id: "slateblush", label: "Slate & blush" },
  { id: "slatelilac", label: "Slate & lilac" },
  { id: "clnavy", label: "Terracotta & navy" },
  { id: "clforest", label: "Terracotta & forest" },
  { id: "clplum", label: "Terracotta & plum" },
  { id: "clolive", label: "Terracotta & olive" },
  { id: "topo", label: "Topo map" },
  { id: "blueprint", label: "Blueprint & redline" },
  { id: "manila", label: "Manila & stamp red" },
  { id: "carbon", label: "Carbon copy" },
  { id: "cobalt", label: "Cobalt & yellow" },
  { id: "forest", label: "Forest & coral" },
  { id: "terracotta", label: "Terracotta & teal" },
  { id: "ochre", label: "Ochre & plum" },
  { id: "lilac", label: "Lilac & pine" },
  { id: "mint", label: "Mint & magenta" },
  { id: "sky", label: "Sky & rust" },
  { id: "bubblegum", label: "Bubblegum & ultramarine" },
  { id: "chartreuse", label: "Chartreuse & violet" },
];

/* TEMP: picks a palette to compare. Remove this file, its layout mount and styles/base/palettes.css once decided.
   Hidden from visitors: add ?palettes to any address to show it; it then stays for the rest of the tab. */
export function PaletteToggle() {
  const [palette, setPalette] = useState("");
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setPalette(document.documentElement.dataset.palette ?? "");
    try {
      if (new URLSearchParams(window.location.search).has("palettes")) sessionStorage.setItem("bw-palettes", "1");
      setShown(sessionStorage.getItem("bw-palettes") === "1");
    } catch {
      setShown(new URLSearchParams(window.location.search).has("palettes"));
    }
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

  if (!shown) return null;

  return (
    <label className="palette-toggle">
      Palette
      <select value={palette} onChange={(e) => pick(e.target.value)}>
        {PALETTES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
      </select>
    </label>
  );
}

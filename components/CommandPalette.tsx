"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

export const PALETTE_EVENT = "portfolio:palette";

// The dialog's code loads the first time it is opened.
const PaletteDialog = dynamic(() => import("./PaletteDialog"), { ssr: false });

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setUsed(true);
        setOpen((o) => !o);
      }
    };
    const onOpen = () => {
      setUsed(true);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, onOpen);
    };
  }, []);

  return used ? <PaletteDialog open={open} setOpen={setOpen} /> : null;
}

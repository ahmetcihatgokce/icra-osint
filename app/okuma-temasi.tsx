"use client";
import { useEffect, useRef } from "react";

export default function ReaderTheme() {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const main = button.current?.closest("main");
    if (main) {
      try { main.dataset.theme = localStorage.getItem("icra-theme") || "light"; } catch {}
    }
  }, []);
  return <button type="button" className="theme" data-reader-theme="" aria-label="Temayı değiştir" ref={button}
    onClick={() => {
      const main = button.current?.closest("main");
      if (!main) return;
      main.dataset.theme = main.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("icra-theme", main.dataset.theme); } catch {}
    }}>◐</button>;
}

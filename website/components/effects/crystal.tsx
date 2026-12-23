"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { canRunHeavyEffects, loadScript } from "./load-script";

// The hero diamond (MetalForge Crystal Glass, free edition). A still render is the LCP image;
// the live WebGL gem fades in over it on capable desktops once the page has loaded.
const ATTRS: Record<string, string> = {
  shape: "diamond",
  showword: "false",
  lights: "false",
  tint: "#fffaf0",
  lightcolor: "#efe3c2",
  glowcolor: "#C2A24B",
  glowamount: "0.12",
  bgcenter: "#141416",
  bgedge: "#0B0B0C",
  fire: "3.2",
  sparkle: "0.2",
  bloom: "0.34",
  size: "1.05",
  speed: "0.26",
};

export function Crystal({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (window.innerWidth < 900 || !canRunHeavyEffects()) return;

    let gem: HTMLElement | null = null;
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      gem = document.createElement("crystal-glass");
      for (const [k, v] of Object.entries(ATTRS)) gem.setAttribute(k, v);
      gem.style.cssText = "position:absolute;inset:0;display:block;width:100%;height:100%";
      gem.addEventListener("ready", () => setTimeout(() => !cancelled && setLive(true), 250), { once: true });
      el.appendChild(gem);
      loadScript("/vendor/metalforge/crystal-glass.js").catch(() => {});
    };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (document.readyState === "complete") (idle ?? setTimeout)(start);
    else window.addEventListener("load", () => (idle ?? setTimeout)(start), { once: true });

    return () => {
      cancelled = true;
      gem?.remove();
    };
  }, []);

  return (
    <div
      className={className || "relative"}
      style={{
        maskImage: "radial-gradient(closest-side, #000 68%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(closest-side, #000 68%, transparent 100%)",
      }}
    >
      <Image
        src="/media/crystal-poster.webp"
        alt=""
        fill
        priority
        sizes="(max-width: 900px) 90vw, 600px"
        className={"object-cover transition-opacity duration-1000 " + (live ? "opacity-0" : "opacity-100")}
      />
      <div
        ref={host}
        aria-hidden
        className={"absolute inset-0 transition-opacity duration-1000 " + (live ? "opacity-100" : "opacity-0")}
      />
    </div>
  );
}

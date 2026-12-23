"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { loadScript, prefersReducedMotion } from "./load-script";

export type Folder = { name: string; glass?: "clear" | "smoke"; pages: { src: string; alt: string }[] };

// Three glass folders that open to show sample deliverables (MetalForge Glass Folders, free edition).
// Before the script loads, or without JS, a plain grid of the same pages is shown.
export function CaseFolders({ folders }: { folders: Folder[] }) {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let gf: HTMLElement | null = null;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        gf = document.createElement("glass-folders");
        const attrs: Record<string, string> = {
          appearance: "dark",
          folders: String(folders.length),
          "count-text": "{nn} pages",
          "ground-dark": "#121214",
          "show-ground": "true",
          "folder-w": el.clientWidth < 760 ? "150" : "220",
          "folder-h": el.clientWidth < 760 ? "110" : "160",
          gap: el.clientWidth < 760 ? "12" : "64",
          "name-size": "13",
          "max-photos": "3",
          speed: prefersReducedMotion() ? "2" : "1",
        };
        for (const [k, v] of Object.entries(attrs)) gf.setAttribute(k, v);
        for (const f of folders) {
          const folder = document.createElement("glass-folder");
          folder.setAttribute("name", f.name);
          folder.setAttribute("glass", f.glass ?? "clear");
          for (const p of f.pages) {
            const img = document.createElement("img");
            img.src = p.src;
            img.alt = p.alt;
            folder.appendChild(img);
          }
          gf.appendChild(folder);
        }
        gf.style.cssText = "display:block;width:100%;height:100%";
        el.appendChild(gf);
        loadScript("/vendor/metalforge/glass-folders.js")
          .then(() => setLive(true))
          .catch(() => gf?.remove());
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      gf?.remove();
    };
  }, [folders]);

  return (
    <div className="relative h-[320px] overflow-hidden rounded-2xl border hairline bg-panel md:h-[560px]">
      <div ref={host} className={"absolute inset-0 " + (live ? "" : "pointer-events-none opacity-0")} />
      {!live && (
        <div className="absolute inset-0 grid grid-cols-3 gap-4 p-6 md:gap-8 md:p-12">
          {folders.map((f) => (
            <div key={f.name} className="flex flex-col gap-3">
              <p className="kicker">{f.name}</p>
              {f.pages.slice(0, 2).map((p) => (
                <Image key={p.src} src={p.src} alt={p.alt} width={432} height={300} className="rounded-md" />
              ))}
            </div>
          ))}
        </div>
      )}
      <p className="mono pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10.5px] md:text-[11px] tracking-[0.12em] text-slate">
        {live ? "TAP A FOLDER · SAMPLE PAGES" : "SAMPLE PAGES"}
      </p>
    </div>
  );
}

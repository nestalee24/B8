"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./load-script";

const B8Launch = dynamic(() => import("@/vendor/metalforge/b8-launch.jsx"), { ssr: false });

const words = {
  kicker: "KICKOFF TO LIVE · 15 WORKING DAYS",
  title: ["Three weeks", "to liftoff."],
  text: "Book 20 minutes. We'll find your bottleneck together, and tell you on the call whether it's worth killing.",
  primary: { label: "Book a 20-minute call", href: "/book" },
  secondary: { label: "Take the Scorecard", href: "/scorecard" },
  waiting: "Ready on the pad",
  hint: "click to launch",
};

// Brand palette for the pixel scene (docs/02-brand.md): obsidian page, bone ink, brass button, signal flame.
const look = {
  appearance: "dark",
  pageDark: "#0B0B0C",
  inkDark: "#F5F2EA",
  mutedDark: "#8A8A90",
  lineDark: "#2A2A2E",
  buttonDark: "#C2A24B",
  buttonInkDark: "#14110A",
  accentDark: "#C2A24B",
  blueDark: "#4A4A50",
  fieldDark: "#18181B",
  flameDark: "#E8512F",
  cell: 7,
  wait: 7,
};

export function Launch() {
  const host = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && (setShow(true), io.disconnect()), {
      rootMargin: "400px",
    });
    if (host.current) io.observe(host.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} className="relative h-[640px] overflow-hidden border-y hairline">
      {show ? (
        <B8Launch words={words} height={640} auto={!prefersReducedMotion()} {...look} />
      ) : (
        <div className="wrap flex h-full flex-col justify-center">
          <p className="kicker">{words.kicker}</p>
          <h2 className="display mt-4 text-[clamp(48px,6.6vw,104px)]">
            Three weeks
            <br />
            to liftoff.
          </h2>
          <p className="lede mt-5 max-w-md">{words.text}</p>
          <div className="mt-7 flex gap-3">
            <Link href="/book" className="btn btn-brass">
              Book a 20-minute call
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

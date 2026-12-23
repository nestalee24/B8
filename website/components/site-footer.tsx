import Link from "next/link";
import { Wordmark } from "./brand";
import { site } from "@/lib/site";

const links = [
  { href: "/scorecard", label: "Scorecard" },
  { href: "/book", label: "Book a call" },
  { href: "/receptionist", label: "AI Receptionist" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-[24px] text-bone" aria-label="B8 home">
          <Wordmark />
        </Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-bone-2">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-bone">
              {l.label}
            </Link>
          ))}
          <a href={`mailto:${site.contactEmail}`} className="hover:text-bone">
            {site.contactEmail}
          </a>
        </nav>
      </div>
      <div className="wrap mono flex flex-col gap-2 pb-8 text-[11.5px] text-slate sm:flex-row sm:justify-between">
        <span>© 2026 B8 · Nairobi, working US Eastern hours</span>
        <a href="https://metalforge.xyz" className="hover:text-bone-2">
          Effects made with MetalForge
        </a>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Wordmark } from "./brand";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t hairline">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="text-[28px] text-bone">
            <Wordmark />
          </Link>
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-slate">
            Find the bottleneck. Kill it. AI automation for operations and sales teams in the US. The team works from
            Nairobi on US Eastern hours.
          </p>
        </div>
        <FooterCol
          title="Work with us"
          links={[
            { href: "/scorecard", label: "Bottleneck Scorecard" },
            { href: "/book", label: "Book a 20-minute call" },
            { href: "/#pricing", label: "Pricing" },
          ]}
        />
        <FooterCol
          title="Small business"
          links={[
            { href: "/receptionist", label: "AI Receptionist" },
            { href: "/receptionist#pricing", label: "Receptionist pricing" },
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            { href: `mailto:${site.contactEmail}`, label: site.contactEmail },
            { href: "/privacy", label: "Privacy" },
            { href: "/terms", label: "Terms" },
          ]}
        />
      </div>
      <div className="wrap flex flex-col gap-2 border-t hairline py-6 text-[12px] text-slate sm:flex-row sm:items-center sm:justify-between">
        <span className="mono">© 2026 B8 — Building Infinity</span>
        <span className="mono">
          Visual effects{" "}
          <a href="https://metalforge.xyz" className="underline decoration-line-2 underline-offset-4 hover:text-bone-2">
            made with MetalForge
          </a>
        </span>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="kicker">{title}</p>
      <ul className="mt-4 space-y-2.5 text-[14px]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-bone-2 transition-colors hover:text-bone">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

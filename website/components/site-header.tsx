import Link from "next/link";
import { Wordmark } from "./brand";

const links = [
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/scorecard", label: "Scorecard" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b hairline bg-obsidian/80 backdrop-blur-md supports-[backdrop-filter]:bg-obsidian/60">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="text-[22px] text-bone" aria-label="B8 home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[14px] text-bone-2 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-bone">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/book" className="btn btn-ghost btn-sm">
          Book a call
        </Link>
      </div>
    </header>
  );
}

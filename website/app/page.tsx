import Link from "next/link";
import { Crystal } from "@/components/effects/crystal";
import { CaseFolders, type Folder } from "@/components/effects/case-folders";
import { Launch } from "@/components/effects/launch";
import { site, prices } from "@/lib/site";

const usd = (n: number) => "$" + n.toLocaleString("en-US");

const pages = (k: string, alts: string[]) =>
  alts.map((alt, i) => ({ src: `/media/deliverables/${k}-${i + 1}.webp`, alt: `Sample: ${alt}` }));

const folders: Folder[] = [
  { name: "Audit", pages: pages("audit", ["bottleneck report", "process map", "options ranked"]) },
  { name: "Sprint", pages: pages("sprint", ["workflow", "eval set", "results report"]) },
  { name: "Run", glass: "smoke", pages: pages("run", ["monthly review", "incident log", "automation backlog"]) },
];

const steps = [
  { n: "01", name: "Audit", time: "5 days", line: "We find the bottleneck and put a dollar figure on it." },
  { n: "02", name: "Sprint", time: "15 days", line: "We automate it and put it live." },
  { n: "03", name: "Run", time: "Monthly", line: "We keep it running and ship one new automation a month." },
];

const tiers = [
  { name: "Audit", price: usd(prices.audit), unit: "one-time", items: ["Bottleneck report", "Options ranked by payback"], primary: true },
  { name: "Sprint", price: usd(prices.sprint), unit: "from", items: ["One workflow, live", "Tested on your real cases"] },
  { name: "Run", price: usd(prices.run), unit: "from / month", items: ["Monitoring and fixes", "One new automation a month"] },
];

export default function Home() {
  return (
    <>
      <section className="relative">
        <div className="wrap grid min-h-[calc(100svh-4rem)] items-center gap-4 py-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative z-10">
            <h1 className="display text-[clamp(56px,8.6vw,124px)]">
              Find the
              <br />
              bottleneck.
              <br />
              <span className="bg-gradient-to-r from-brass-2 via-[#f0d9a0] to-signal bg-clip-text text-transparent">
                Kill it.
              </span>
            </h1>
            <p className="lede mt-8 max-w-[28rem]">
              We automate the one process slowing your team down. Live in three weeks, or we keep working free.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/scorecard" className="btn btn-brass">
                Take the Scorecard <span aria-hidden>→</span>
              </Link>
              <Link href="/book" className="btn btn-ghost">
                Book a call
              </Link>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[620px] lg:-mr-10">
            <Crystal className="absolute inset-0 mix-blend-screen" />
            <div className="glass absolute bottom-[10%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-5 py-2.5">
              <span className="result text-[17px]">
                <span className="from">9 h</span> <span className="text-slate">→</span> <span className="to">4 min</span>
              </span>
              <span className="mono ml-3 text-[10.5px] uppercase tracking-[0.12em] text-slate">illustrative</span>
            </div>
          </div>
        </div>
      </section>

      <section id="how">
        <div className="wrap py-24 md:py-32">
          <h2 className="h2" data-reveal>
            Audit. Sprint. Run.
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-3" data-reveal>
            {steps.map((s) => (
              <li key={s.n} className="glass rounded-2xl p-7">
                <div className="flex items-baseline justify-between">
                  <span className="mono text-[12px] text-slate">{s.n}</span>
                  <span className="mono text-[12px] text-bone-2">{s.time}</span>
                </div>
                <h3 className="mt-6 text-[28px] font-semibold tracking-[-0.03em]">{s.name}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-bone-2">{s.line}</p>
              </li>
            ))}
          </ol>
          <div className="mt-4" data-reveal>
            <CaseFolders folders={folders} />
          </div>
        </div>
      </section>

      <section id="pricing">
        <div className="wrap py-24 md:py-32">
          <h2 className="h2" data-reveal>
            Priced per bottleneck.
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3" data-reveal>
            {tiers.map((t) => (
              <div key={t.name} className={"glass flex flex-col rounded-2xl p-8 " + (t.primary ? "!border-brass/50" : "")}>
                <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{t.name}</h3>
                <p className="mono mt-6 text-[46px] leading-none tracking-[-0.04em]">{t.price}</p>
                <p className="mono mt-2 text-[12px] text-slate">{t.unit}</p>
                <ul className="mt-7 flex-1 space-y-2.5 text-[15px] text-bone-2">
                  {t.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <Link href="/book" className={"btn mt-8 " + (t.primary ? "btn-brass" : "btn-ghost")}>
                  {t.primary ? "Start here" : "Ask about " + t.name}
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-2 text-[15px] text-bone-2 md:flex-row md:justify-between" data-reveal>
            <p>Miss the agreed number and we work free until we hit it.</p>
            <p className="mono text-[13px]">
              Founding clients ({site.founding.placesTotal} places): Audit {usd(site.founding.auditPrice)}, Sprint{" "}
              {usd(site.founding.sprintPrice)}
            </p>
          </div>
        </div>
      </section>

      <Launch />
    </>
  );
}

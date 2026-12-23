import Link from "next/link";
import { Crystal } from "@/components/effects/crystal";
import { CaseFolders, type Folder } from "@/components/effects/case-folders";
import { Launch } from "@/components/effects/launch";
import { site, prices } from "@/lib/site";

const usd = (n: number) => "$" + n.toLocaleString("en-US");

const bottlenecks = [
  { fn: "Sales & RevOps", pain: "New leads wait hours for a first reply", build: "Lead Response Agent", from: "4 h", to: "5 min" },
  { fn: "Reporting", pain: "The Monday deck is rebuilt by hand", build: "Ops Reporting Autopilot", from: "9 h", to: "4 min" },
  { fn: "Finance ops", pain: "Invoices are typed into the ERP one by one", build: "Document-to-System", from: "12 h/wk", to: "1 h/wk" },
  { fn: "Support", pain: "The same 40 questions, every single day", build: "Triage + answer drafts", from: "6 h", to: "15 min" },
  { fn: "HR & onboarding", pain: "300 applications screened by hand", build: "Screening + onboarding flows", from: "3 days", to: "4 h" },
  { fn: "Field & logistics", pain: "Proof of delivery chased by phone", build: "Dispatch + POD workflow", from: "2 days", to: "same day" },
];

const folders: Folder[] = [
  {
    name: "Audit",
    pages: [
      { src: "/media/deliverables/audit-1.webp", alt: "Sample Bottleneck Report cover: the weekly ops report is the bottleneck" },
      { src: "/media/deliverables/audit-2.webp", alt: "Sample process map: where 27 hours a week go" },
      { src: "/media/deliverables/audit-3.webp", alt: "Sample options ranked by payback" },
    ],
  },
  {
    name: "Sprint",
    pages: [
      { src: "/media/deliverables/sprint-1.webp", alt: "Sample workflow diagram for a reporting autopilot" },
      { src: "/media/deliverables/sprint-2.webp", alt: "Sample eval set: 48 of 50 cases passed" },
      { src: "/media/deliverables/sprint-3.webp", alt: "Sample results report on day 15" },
    ],
  },
  {
    name: "Run",
    glass: "smoke",
    pages: [
      { src: "/media/deliverables/run-1.webp", alt: "Sample monthly review" },
      { src: "/media/deliverables/run-2.webp", alt: "Sample incident log" },
      { src: "/media/deliverables/run-3.webp", alt: "Sample micro-automation backlog" },
    ],
  },
];

const steps = [
  {
    n: "01",
    name: "Audit",
    time: "5 working days",
    price: usd(prices.audit),
    body: "We map the process, time every step and put a dollar figure on the slowest one. You get a 12-page Bottleneck Report and a 30-minute readout.",
  },
  {
    n: "02",
    name: "Sprint",
    time: "15 working days",
    price: "from " + usd(prices.sprint),
    body: "We build the fix, test it against 20 to 50 of your real past cases, pilot it with a human checking every output, then put it live.",
  },
  {
    n: "03",
    name: "Run",
    time: "Monthly",
    price: "from " + usd(prices.run) + "/mo",
    body: "We watch it, fix what breaks, review the numbers with you every month and ship one new small automation each month.",
  },
];

const faqs = [
  {
    q: "What if our process isn't a good fit for AI?",
    a: "Then the Audit says so, in writing, with the next best fix. Some bottlenecks need a form or a rule, not a model. You still get the map and the numbers.",
  },
  {
    q: "Is our data safe?",
    a: "We work inside your accounts with the least access the job needs, keep staging and production separate, and log every automated action. Nothing is used to train anything without your written consent. We'll sign your NDA and DPA.",
  },
  {
    q: "Do you work with our IT and security teams?",
    a: "Yes, from day one. We bring an architecture note, a data-flow diagram and the access list before we build, so security reviews the real thing.",
  },
  {
    q: "What happens if it breaks?",
    a: "Every build ships with a human fallback and an off switch. On Run, we're watching it; without Run, you get a runbook that says exactly what to check and who to call.",
  },
  {
    q: "Where are you based?",
    a: "B8 works with US companies. The team works from Nairobi, Kenya, on US Eastern hours, so calls and support happen during your business day.",
  },
  {
    q: "Who owns what you build?",
    a: "You do. The workflows, prompts and eval set are handed over at the end of the Sprint.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="wrap grid items-center gap-6 pb-16 pt-14 md:pt-20 lg:grid-cols-[1.12fr_1fr] lg:gap-2 lg:pb-24">
          <div className="relative z-10">
            <p className="kicker">AI automation for operations &amp; sales teams</p>
            <h1 className="display mt-6 text-[clamp(54px,8.2vw,118px)]">
              Find the
              <br />
              bottleneck.
              <br />
              <span className="text-bone-2">Kill it.</span>
            </h1>
            <p className="lede mt-8 max-w-[34rem]">
              Every team has one manual process eating more hours than it should. We find it in 5 days, automate it in
              3 weeks, and agree the number before we start. Miss it, and we keep working for free.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/scorecard" className="btn btn-brass">
                Take the 3-minute Scorecard <span aria-hidden>→</span>
              </Link>
              <Link href="/book" className="btn btn-ghost">
                Book a 20-minute call
              </Link>
            </div>
            <p className="mono mt-6 text-[12.5px] text-slate">
              Founding offer: {site.founding.placesTotal} places · Audit {usd(site.founding.auditPrice)}{" "}
              <s className="opacity-60">{usd(prices.audit)}</s>
            </p>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[600px] lg:-mr-10">
            <Crystal className="absolute inset-0" />
            <div className="absolute bottom-[9%] left-1/2 w-[min(86%,360px)] -translate-x-1/2 rounded-xl border hairline bg-obsidian/70 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="kicker text-[10.5px]">Weekly ops report</span>
                <span className="tag-illustrative">Illustrative</span>
              </div>
              <p className="result mt-2 text-[30px]">
                <span className="from">9 hours</span> <span className="text-slate">→</span>{" "}
                <span className="to">4 minutes</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTLENECK MAP */}
      <section className="border-t hairline">
        <div className="wrap py-24 md:py-32">
          <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-end" data-reveal>
            <h2 className="h2">Where the hours go.</h2>
            <p className="lede max-w-xl md:justify-self-end">
              It's rarely the whole department. It's one step: the copy-paste, the chase, the rebuild. Here's where we
              usually find it.
            </p>
          </div>

          <div className="mt-14 border-t hairline" data-reveal>
            <div className="hidden grid-cols-[1.1fr_2fr_1.5fr_1.4fr] gap-6 border-b hairline py-3 md:grid">
              <span className="kicker">Function</span>
              <span className="kicker">The bottleneck</span>
              <span className="kicker">What we build</span>
              <span className="kicker text-right">Example · illustrative</span>
            </div>
            {bottlenecks.map((b) => (
              <div
                key={b.fn}
                className="group grid gap-1 border-b hairline py-6 transition-colors hover:bg-panel/60 md:grid-cols-[1.1fr_2fr_1.5fr_1.4fr] md:items-center md:gap-6 md:px-2"
              >
                <span className="kicker md:text-[12px]">{b.fn}</span>
                <span className="text-[19px] tracking-[-0.015em] text-bone md:text-[20px]">{b.pain}</span>
                <span className="text-[15px] text-bone-2">{b.build}</span>
                <span className="result text-[19px] md:text-right">
                  <span className="from">{b.from}</span> <span className="text-slate">→</span>{" "}
                  <span className="to">{b.to}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="mono mt-5 text-[12px] text-slate">
            Results are examples of what's typical for each kind of build, not client results. Real ones get published
            with permission as they land.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS + FOLDERS */}
      <section id="how" className="border-t hairline">
        <div className="wrap py-24 md:py-32">
          <div className="max-w-3xl" data-reveal>
            <p className="kicker">How it works</p>
            <h2 className="h2 mt-5">Three steps. Each one ends in something you can hold.</h2>
          </div>

          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border hairline bg-line md:grid-cols-3" data-reveal>
            {steps.map((s) => (
              <li key={s.n} className="flex flex-col bg-obsidian p-7 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[26px] font-semibold tracking-[-0.03em]">
                    <span className="mono mr-3 text-[13px] text-slate">{s.n}</span>
                    {s.name}
                  </h3>
                  <span className="mono text-[12.5px] text-bone-2">{s.time}</span>
                </div>
                <p className="mt-4 flex-1 text-[15.5px] leading-relaxed text-bone-2">{s.body}</p>
                <p className="mono mt-5 text-[13px] text-slate">{s.price}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6" data-reveal>
            <CaseFolders folders={folders} />
          </div>
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="relative overflow-hidden border-t hairline bg-panel">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div data-reveal>
            <p className="kicker">The metric guarantee</p>
            <p className="display mt-6 text-[clamp(38px,5.4vw,76px)]">
              We agree the number before we start.{" "}
              <span className="text-bone-2">Miss it, and we work free until we hit it.</span>
            </p>
          </div>
          <div className="space-y-6" data-reveal>
            <div className="rounded-xl border hairline bg-obsidian p-6">
              <p className="kicker text-[10.5px]">Signed before day 1 · example</p>
              <p className="mono mt-3 text-[17px] leading-relaxed text-bone">
                First response under 5 minutes on 95% of inbound leads.
              </p>
            </div>
            <ul className="space-y-3 text-[15.5px] text-bone-2">
              <li className="flex gap-3">
                <span className="mono text-slate">01</span> Target missed at day 15: we keep working at no charge for
                up to 30 days.
              </li>
              <li className="flex gap-3">
                <span className="mono text-slate">02</span> Still missed after that: we refund 50% of the Sprint fee.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="border-t hairline">
        <div className="wrap py-24 md:py-32">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end" data-reveal>
            <h2 className="h2">Priced per bottleneck, not per hour.</h2>
            <p className="lede max-w-md md:justify-self-end">
              50% up front, 50% on delivery. Run is monthly, three months minimum. No retainers you didn't ask for.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border hairline bg-line md:grid-cols-3" data-reveal>
            {[
              {
                name: "Audit",
                price: usd(prices.audit),
                unit: "one-time",
                time: "5 working days",
                items: ["Process map, timed step by step", "12-page Bottleneck Report", "Options ranked by payback", "30-minute readout"],
                cta: { href: "/book", label: "Start with an Audit" },
                feature: true,
              },
              {
                name: "Sprint",
                price: usd(prices.sprint),
                unit: "from · scoped in the Audit",
                time: "15 working days",
                items: ["One workflow live in production", "Eval set of your real cases", "Human fallback + off switch", "Results report + metric guarantee"],
                cta: { href: "/book", label: "Talk about a Sprint" },
              },
              {
                name: "Run",
                price: usd(prices.run),
                unit: "from · per month",
                time: "3-month minimum",
                items: ["Monitoring and fixes", "Monthly metrics review", "One new micro-automation a month", "Priority support on ET hours"],
                cta: { href: "/book", label: "Ask about Run" },
              },
            ].map((t) => (
              <div key={t.name} className="flex flex-col bg-obsidian p-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{t.name}</h3>
                  <span className="mono text-[12px] text-slate">{t.time}</span>
                </div>
                <p className="mono mt-6 text-[44px] tracking-[-0.04em]">{t.price}</p>
                <p className="mono text-[12px] text-slate">{t.unit}</p>
                <ul className="mt-7 flex-1 space-y-3 text-[15px] text-bone-2">
                  {t.items.map((i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-[9px] h-px w-3 shrink-0 bg-slate" />
                      {i}
                    </li>
                  ))}
                </ul>
                <Link href={t.cta.href} className={"btn mt-8 " + (t.feature ? "btn-brass" : "btn-ghost")}>
                  {t.cta.label}
                </Link>
              </div>
            ))}
          </div>

          <div
            className="mt-6 flex flex-col gap-4 rounded-2xl border border-dashed border-line-2 p-6 md:flex-row md:items-center md:justify-between md:p-8"
            data-reveal
          >
            <div>
              <p className="kicker">Founding Client Program · {site.founding.placesTotal} places</p>
              <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-bone-2">
                Audit at <span className="mono text-bone">{usd(site.founding.auditPrice)}</span>, first Sprint at{" "}
                <span className="mono text-bone">{usd(site.founding.sprintPrice)}</span>. In return: your before-and-after
                numbers, a testimonial, a case study (named or anonymous) and one introduction to a peer.
              </p>
            </div>
            <Link href="/book" className="btn btn-ghost shrink-0">
              Apply for a place
            </Link>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="border-t hairline">
        <div className="wrap py-24 md:py-32">
          <h2 className="h2 max-w-3xl" data-reveal>
            Not a consultancy. Not a freelancer.
          </h2>
          <div className="mt-12 overflow-x-auto" data-reveal>
            <table className="w-full min-w-[720px] border-collapse text-left text-[15.5px]">
              <thead>
                <tr className="border-b hairline">
                  <th className="py-4 pr-6 font-normal" />
                  <th className="kicker py-4 pr-6 font-normal">Consultancy</th>
                  <th className="kicker py-4 pr-6 font-normal">Freelancer</th>
                  <th className="kicker py-4 font-normal text-bone">B8</th>
                </tr>
              </thead>
              <tbody className="text-bone-2">
                {[
                  ["You get", "A deck of recommendations", "A build, if the brief was right", "One workflow live, with its number"],
                  ["Time to value", "Months", "Weeks, then it depends", "5 days to diagnosis, 15 days to live"],
                  ["Success is", "Delivered on time", "Delivered", "A metric agreed before we start"],
                  ["When it breaks", "New engagement", "Hard to reach", "Fallback, off switch, runbook, Run"],
                ].map(([label, a, b, c]) => (
                  <tr key={label} className="border-b hairline">
                    <td className="kicker py-5 pr-6">{label}</td>
                    <td className="py-5 pr-6">{a}</td>
                    <td className="py-5 pr-6">{b}</td>
                    <td className="py-5 text-bone">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t hairline">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-[0.8fr_1.4fr]">
          <h2 className="h2" data-reveal>
            Questions buyers ask on the first call.
          </h2>
          <div className="border-t hairline" data-reveal>
            {faqs.map((f) => (
              <details key={f.q} className="group border-b hairline">
                <summary className="flex items-center justify-between gap-6 py-6 text-[18px] tracking-[-0.015em]">
                  {f.q}
                  <span className="faq-plus mono text-[20px] text-slate transition-transform">+</span>
                </summary>
                <p className="-mt-1 max-w-2xl pb-7 text-[15.5px] leading-relaxed text-bone-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <Launch />
    </>
  );
}

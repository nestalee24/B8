import type { Metadata } from "next";
import Link from "next/link";
import { prices, site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Receptionist for service businesses",
  description:
    "An AI receptionist that answers every call, 24/7, books the job into your calendar and texts back anyone it misses. Live in 5 working days.",
};

const usd = (n: number) => "$" + n.toLocaleString("en-US");

const transcript: [string, string][] = [
  ["AI", "Thanks for calling Demo Plumbing Co. I'm the AI assistant, and this call is recorded. How can I help?"],
  ["Caller", "Hi, my water heater's leaking. Can someone come out tomorrow?"],
  ["AI", "I can book that. I have 8 to 10 am or 1 to 3 pm. Which works?"],
  ["Caller", "Eight to ten."],
  ["AI", "Booked. You'll get a text confirmation now."],
];

export default function ReceptionistPage() {
  const line = site.demoLine;
  const booking = site.receptionistBookingUrl || "/book";
  return (
    <>
      <section className="wrap grid items-center gap-14 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="kicker">AI Receptionist</p>
          <h1 className="display mt-6 text-[clamp(50px,7vw,100px)]">
            Every call answered.
            <br />
            <span className="text-bone-2">Every job booked.</span>
          </h1>
          <p className="lede mt-7 max-w-[32rem]">
            Picks up 24/7, books the job into your calendar, texts back anyone it misses.
          </p>

          <div className="mt-9 glass rounded-2xl !border-brass/40 p-6">
            <p className="kicker text-brass">Hear it before you buy it</p>
            {line ? (
              <a href={telHref(line)} className="mono mt-3 block text-[clamp(28px,3.4vw,40px)] tracking-[-0.03em] text-bone hover:text-brass">
                Call {line}
              </a>
            ) : (
              <p className="mt-3 text-[20px] font-semibold tracking-[-0.02em]">Demo line opening soon.</p>
            )}
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href={booking} className="btn btn-brass">
              Book a 15-minute demo
            </Link>
            <a href="#pricing" className="btn btn-ghost">
              See pricing
            </a>
          </div>
        </div>

        <figure className="glass rounded-2xl p-6 md:p-7">
          <div className="flex items-center justify-between">
            <span className="kicker text-[10.5px]">6:42 pm · after hours</span>
            <span className="tag-illustrative">Sample call</span>
          </div>
          <ol className="mt-6 space-y-4">
            {transcript.map(([who, text], i) => (
              <li key={i} className={"flex gap-3 " + (who === "Caller" ? "justify-end" : "")}>
                <p
                  className={
                    "max-w-[85%] rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed " +
                    (who === "AI" ? "rounded-tl-sm bg-white/[0.07] text-bone" : "rounded-tr-sm bg-bone text-obsidian")
                  }
                >
                  {text}
                </p>
              </li>
            ))}
          </ol>
          <figcaption className="mt-6 border-t hairline pt-5">
            <p className="kicker text-[10.5px]">Summary texted to the owner</p>
            <p className="mono mt-2 text-[13px] leading-relaxed text-bone-2">
              New booking · water heater leak (slow) · Wed 8–10 am · confirmation sent
            </p>
          </figcaption>
        </figure>
      </section>

      <section id="pricing">
        <div className="wrap grid gap-12 py-24 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div data-reveal>
            <p className="kicker">Pricing</p>
            <p className="mono mt-6 text-[clamp(56px,7vw,96px)] leading-none tracking-[-0.05em]">
              {usd(prices.receptionistMonthly)}
              <span className="text-[0.32em] tracking-normal text-slate">/month</span>
            </p>
            <p className="mono mt-4 text-[15px] text-bone-2">
              + {usd(prices.receptionistSetup)} setup · month to month
            </p>
            <p className="mono mt-6 text-[13px] text-brass">Setup waived for the first 3 businesses.</p>
          </div>
          <div className="space-y-8" data-reveal>
            <ul className="space-y-3 text-[15.5px] text-bone-2">
              {[
                "Answers 24/7 in your business's name",
                "Books into your calendar",
                "Missed-call text-back",
                "Urgent calls go straight to you",
              ].map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-[11px] h-px w-3 shrink-0 bg-slate" />
                  {i}
                </li>
              ))}
            </ul>
            <p className="text-[17px] leading-relaxed text-bone">
              Under 95% of calls answered in month one? That month is free.
            </p>
            <Link href={booking} className="btn btn-brass">
              Book a 15-minute demo
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}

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
  ["AI", "I can book that. Is it a slow drip or is water pooling on the floor?"],
  ["Caller", "Slow drip, but it's getting worse."],
  ["AI", "Got it. I have 8:00 to 10:00 tomorrow morning or 1:00 to 3:00 in the afternoon. Which works?"],
  ["Caller", "Eight to ten."],
  ["AI", "Booked for 8:00 to 10:00 tomorrow. You'll get a text confirmation now. Turn the cold-water valve above the tank a quarter turn to slow the leak."],
];

const steps = [
  ["Day 1", "30-minute intake call", "We learn your services, prices you're happy to quote, service area and what counts as urgent."],
  ["Day 2–3", "We build and test it", "Script and FAQ from your site and the call, your calendar connected, 20 test calls run: booking, urgent, angry caller, wrong number, spam."],
  ["Day 4–5", "Forward your line", "You keep your number. Calls forward to the receptionist on no-answer, after hours or always. You choose."],
  ["Every call", "You get a summary", "Who called, what they wanted, what was booked. Urgent calls and existing customers transfer straight to you."],
];

const faqs = [
  {
    q: "Will callers know it's an AI?",
    a: "Yes. The first sentence says it's an AI assistant and that the call is recorded. Several states require all-party consent to record, so it's said on every call.",
  },
  {
    q: "What if it can't answer something?",
    a: "It takes a message, tells the caller someone will call back, and texts you a summary right away. Urgent calls transfer to your phone.",
  },
  {
    q: "Do I have to change my phone number?",
    a: "No. You forward your existing line to it. Turn forwarding off and calls go back to ringing you, which is also the off switch.",
  },
  {
    q: "Is there a contract?",
    a: `No. ${usd(prices.receptionistMonthly)} a month, month to month. Cancel with 30 days' notice.`,
  },
  {
    q: "Which calendars does it book into?",
    a: "Google Calendar, Outlook and most field-service tools that sync with them. We'll check yours on the intake call.",
  },
];

export default function ReceptionistPage() {
  const line = site.demoLine;
  const booking = site.receptionistBookingUrl || "/book";
  return (
    <>
      <section className="wrap grid items-center gap-14 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="kicker">AI Receptionist · for service businesses</p>
          <h1 className="display mt-6 text-[clamp(50px,7vw,100px)]">
            Every call answered.
            <br />
            <span className="text-bone-2">Every job booked.</span>
          </h1>
          <p className="lede mt-7 max-w-[32rem]">
            When you're on a job, the phone still rings. Our AI receptionist picks up 24/7, answers questions from your
            own FAQ, books the job into your calendar and texts back anyone it misses.
          </p>

          <div className="mt-9 rounded-2xl border border-brass/40 bg-brass/[0.06] p-6">
            <p className="kicker text-brass">Hear it before you buy it</p>
            {line ? (
              <a href={telHref(line)} className="mono mt-3 block text-[clamp(28px,3.4vw,40px)] tracking-[-0.03em] text-bone hover:text-brass">
                Call {line}
              </a>
            ) : (
              <p className="mt-3 text-[20px] font-semibold tracking-[-0.02em]">Demo line opening soon.</p>
            )}
            <p className="mt-2 text-[14px] text-bone-2">
              {line
                ? "Ask it anything: prices, how it works, what happens after hours. It can book you a 15-minute demo."
                : "Book a 15-minute demo and we'll call you from it."}
            </p>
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

        <figure className="rounded-2xl border hairline bg-panel p-6 md:p-7">
          <div className="flex items-center justify-between">
            <span className="kicker text-[10.5px]">Tue 6:42 pm · after hours</span>
            <span className="tag-illustrative">Sample call</span>
          </div>
          <ol className="mt-6 space-y-4">
            {transcript.map(([who, text], i) => (
              <li key={i} className={"flex gap-3 " + (who === "Caller" ? "justify-end" : "")}>
                <p
                  className={
                    "max-w-[85%] rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed " +
                    (who === "AI" ? "rounded-tl-sm bg-obsidian text-bone" : "rounded-tr-sm bg-bone text-obsidian")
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

      <section className="border-t hairline">
        <div className="wrap py-24">
          <h2 className="h2 max-w-3xl" data-reveal>
            How many calls went to voicemail last week?
          </h2>
          <p className="lede mt-5 max-w-2xl" data-reveal>
            Most owners don't know. Your monthly report shows it: calls answered, after-hours calls, jobs booked and
            missed-call texts sent, before and after.
          </p>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border hairline bg-line md:grid-cols-4" data-reveal>
            {steps.map(([when, title, body]) => (
              <li key={title} className="bg-obsidian p-7">
                <p className="mono text-[12px] text-slate">{when}</p>
                <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.025em]">{title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-bone-2">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="border-t hairline bg-panel">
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
            <p className="mt-8 max-w-md rounded-xl border border-dashed border-line-2 p-5 text-[15px] leading-relaxed text-bone-2">
              <span className="kicker block text-brass">Founding offer · first 3 businesses</span>
              <span className="mt-2 block">
                Setup waived. In return, you share your before-and-after numbers and let us publish them.
              </span>
            </p>
          </div>
          <div className="space-y-8" data-reveal>
            <ul className="space-y-3 text-[15.5px] text-bone-2">
              {[
                "Answers 24/7, in your business's name",
                "Books into your calendar, texts a confirmation",
                "Missed-call text-back",
                "Urgent calls and existing customers transfer to you",
                "A summary of every call",
                "Monthly report and tune-up",
              ].map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-[11px] h-px w-3 shrink-0 bg-slate" />
                  {i}
                </li>
              ))}
            </ul>
            <div className="rounded-xl border hairline bg-obsidian p-6">
              <p className="kicker text-[10.5px]">The guarantee</p>
              <p className="mt-3 text-[17px] leading-relaxed text-bone">
                If it doesn't answer at least 95% of forwarded calls in your first 30 days, that month is free.
              </p>
            </div>
            <Link href={booking} className="btn btn-brass">
              Book a 15-minute demo
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t hairline">
        <div className="wrap grid gap-12 py-24 lg:grid-cols-[0.8fr_1.4fr]">
          <h2 className="h2" data-reveal>
            Before you ask.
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
    </>
  );
}

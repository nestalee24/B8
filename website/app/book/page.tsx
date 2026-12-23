import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a 20-minute call",
  description: "20 minutes on US Eastern hours. We find your bottleneck together and tell you whether it's worth killing.",
};

const agenda = [
  ["0–5", "What the team does and where the hours go"],
  ["5–15", "The one step that's slowest or most expensive"],
  ["15–20", "Whether it's worth automating, and what an Audit would cost"],
];

export default function BookPage() {
  const url = site.bookingUrl;
  return (
    <section className="wrap grid gap-14 pb-28 pt-14 md:pt-20 lg:grid-cols-[0.9fr_1.3fr]">
      <div>
        <p className="kicker">Bottleneck call · 20 minutes</p>
        <h1 className="display mt-5 text-[clamp(44px,5.6vw,76px)]">Bring one process. Leave with a number.</h1>
        <ol className="mt-10 border-t hairline">
          {agenda.map(([t, s]) => (
            <li key={t} className="grid grid-cols-[70px_1fr] gap-4 border-b hairline py-4 text-[15.5px] text-bone-2">
              <span className="mono text-[13px] text-slate">{t} min</span>
              {s}
            </li>
          ))}
        </ol>
        <p className="mt-8 text-[15px] leading-relaxed text-slate">
          Calls run 09:30–16:30 US Eastern, Monday to Friday. No pitch deck. If automation isn't the answer, we'll say
          so.
        </p>
      </div>
      <div className="min-h-[720px] overflow-hidden rounded-2xl border hairline bg-panel">
        {url ? (
          <iframe src={url} title="Book a call with B8" className="h-[760px] w-full border-0" loading="lazy" />
        ) : (
          <div className="flex h-full min-h-[720px] flex-col items-start justify-center gap-5 p-10">
            <p className="kicker">Calendar</p>
            <p className="max-w-sm text-[22px] font-semibold tracking-[-0.02em]">
              Email us two times that suit you and we'll send an invite within one business day.
            </p>
            <a
              href={`mailto:${site.contactEmail}?subject=${encodeURIComponent("Bottleneck call")}`}
              className="btn btn-brass"
            >
              Email {site.contactEmail}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

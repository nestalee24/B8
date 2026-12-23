import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a 20-minute call",
  description: "20 minutes on US Eastern hours. We find your bottleneck together and tell you whether it's worth killing.",
};

export default function BookPage() {
  const url = site.bookingUrl;
  return (
    <section className="wrap grid gap-14 pb-28 pt-14 md:pt-20 lg:grid-cols-[0.9fr_1.3fr]">
      <div>
                <h1 className="display mt-5 text-[clamp(44px,5.6vw,76px)]">Bring one process. Leave with a number.</h1>
        <p className="lede mt-6">20 minutes, 09:30–16:30 US Eastern. No deck.</p>
      </div>
      <div className="min-h-[720px] overflow-hidden glass rounded-2xl">
        {url ? (
          <iframe src={url} title="Book a call with B8" className="h-[760px] w-full border-0" loading="lazy" />
        ) : (
          <div className="flex h-full min-h-[720px] flex-col items-start justify-center gap-5 p-10">
            <p className="kicker">Calendar</p>
            <p className="max-w-sm text-[22px] font-semibold tracking-[-0.02em]">
              Email two times that suit you. We'll send an invite.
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

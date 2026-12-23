import type { Metadata } from "next";
import { scorecard } from "@/lib/scorecard";
import { ScorecardWizard } from "./scorecard-wizard";

export const metadata: Metadata = {
  title: "Bottleneck Scorecard",
  description: scorecard.intro,
};

export default function ScorecardPage() {
  return (
    <section className="wrap pb-28 pt-14 md:pt-20">
      <div className="mx-auto mb-14 max-w-[760px]">
        <h1 className="display text-[clamp(44px,6vw,80px)]">{scorecard.title}</h1>
        <p className="lede mt-5">{scorecard.intro}</p>
      </div>
      <ScorecardWizard bookingHref="/book" />
    </section>
  );
}

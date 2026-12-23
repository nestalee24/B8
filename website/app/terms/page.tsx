import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Website terms" };

export default function Terms() {
  return (
    <Legal title="Website terms" updated="December 2026">
      <p>
        These terms cover your use of this website. Paid work (Audits, Sprints, Run, the AI Receptionist) is governed by
        the signed proposal or order form for that work, which takes priority over anything here.
      </p>
      <h2>Content</h2>
      <p>
        Results on this site marked as illustrative or sample are examples of what's typical for a kind of build, not
        claims about a specific client. Scorecard results are a starting point for a conversation, not professional
        advice.
      </p>
      <h2>Prices</h2>
      <p>
        Prices are in US dollars and may change. The price in your signed proposal is the one that applies. Founding
        offers are limited to the number of places stated.
      </p>
      <h2>Guarantees</h2>
      <p>
        The metric guarantee and the receptionist answer-rate guarantee apply as written in your proposal, including
        the agreed metric, how it's measured and what you need to provide.
      </p>
      <h2>Liability</h2>
      <p>
        The site is provided as is. To the extent the law allows, B8 isn't liable for losses arising from use of the site
        itself.
      </p>
      <h2>Contact</h2>
      <p>
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
      </p>
    </Legal>
  );
}

import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy notice" };

// Plain-language notice. Have it reviewed before paid ads or the newsletter go live.
export default function Privacy() {
  return (
    <Legal title="Privacy notice" updated="December 2026">
      <p>
        This notice explains what B8 collects through this website, why, and what you can do about it. B8 serves US
        companies; our team works from Nairobi, Kenya. We follow the Kenya Data Protection Act, the GDPR/UK GDPR where
        they apply, and US rules such as CAN-SPAM.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <b>Scorecard:</b> your answers, score, work email, and optionally your first name and company.
        </li>
        <li>
          <b>Booking:</b> what you enter in the calendar form, handled by our scheduling provider.
        </li>
        <li>
          <b>Calls to our demo line:</b> the call recording, transcript and your phone number. The assistant says it's an
          AI and that the call is recorded at the start of every call.
        </li>
        <li>
          <b>Basic site logs:</b> IP address and browser details, kept briefly for security.
        </li>
      </ul>
      <h2>Why</h2>
      <p>
        To send you your result and one follow-up about it (your consent), to run calls you book (to take steps you
        asked for), and to keep the site secure (legitimate interest). If you tick the newsletter box we'll also send
        occasional short notes. Every marketing email has an unsubscribe link.
      </p>
      <h2>Who processes it</h2>
      <p>
        Our CRM and scheduling provider (HighLevel), our database host (Supabase) and our email provider. They process
        data for us under contract. We don't sell personal data, and we don't use it to train AI models.
      </p>
      <h2>How long we keep it</h2>
      <p>
        Scorecard and enquiry data: up to 24 months after our last contact, unless you become a client. Call recordings:
        90 days.
      </p>
      <h2>Your rights</h2>
      <p>
        You can ask to see, correct, export or delete your data, or object to how we use it. Email{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> and we'll reply within 30 days. You can also
        complain to the Office of the Data Protection Commissioner (Kenya) or your local regulator.
      </p>
      <h2>Cookies</h2>
      <p>
        This site sets no advertising or analytics cookies today. If that changes, we'll ask first and update this page.
      </p>
    </Legal>
  );
}

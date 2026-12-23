import "server-only";
import { fetchWithRetry, type CrmAdapter, type Lead } from "./index";

// Fallback / mirror store: inserts into scorecard_responses (data/schema/supabase.sql) with the service key.
export const supabase: CrmAdapter = {
  name: "supabase",
  configured: () => !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),

  async upsertLead(lead: Lead, cid: string) {
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    const res = await fetchWithRetry(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/scorecard_responses`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
        "X-Correlation-Id": cid,
      },
      body: JSON.stringify({
        email: lead.email,
        company: lead.company ?? null,
        answers: lead.raw ?? {},
        score: lead.fields.b8_scorecard_score ?? null,
        top_bottleneck: lead.fields.b8_top_bottleneck ?? null,
        consent: true,
      }),
    });
    if (!res.ok) throw new Error(`supabase insert ${res.status}`);
    const rows = (await res.json()) as { id: string }[];
    return { id: rows[0]?.id ?? null, provider: "supabase" };
  },
};

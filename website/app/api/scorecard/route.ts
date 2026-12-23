import { z } from "zod";
import { crm } from "@/lib/crm";
import { score, scorecard } from "@/lib/scorecard";

const ids = scorecard.questions.map((q) => q.id);

const Body = z.object({
  answers: z.record(z.string(), z.number().int().min(0).max(3)).refine((a) => ids.every((id) => id in a), "missing answers"),
  email: z.string().trim().toLowerCase().email().max(200),
  firstName: z.string().trim().max(80).optional().default(""),
  company: z.string().trim().max(120).optional().default(""),
  consent: z.literal(true),
  marketing: z.boolean().optional().default(false),
  website: z.string().max(0).optional(), // honeypot: real people leave it empty
});

// Best-effort per-instance rate limit: 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const cid = crypto.randomUUID();
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return Response.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Please check the form and try again." }, { status: 400 });
  const b = parsed.data;

  const result = score(b.answers); // the server's score is the one that's stored
  const response = { cid, ...result };

  const adapter = crm();
  if (!adapter.configured()) {
    // Not wired yet (no token in env): still show the result, log without personal data.
    console.warn(JSON.stringify({ cid, msg: "crm not configured", provider: adapter.name }));
    return Response.json(response);
  }

  const answerLines = scorecard.questions
    .map((q) => `${q.text} → ${q.options[b.answers[q.id]]?.[0] ?? "?"}`)
    .join("\n");

  try {
    await adapter.upsertLead(
      {
        email: b.email,
        firstName: b.firstName || undefined,
        company: b.company || undefined,
        source: "src:scorecard",
        tags: ["scorecard-complete", `scorecard:${result.band.label.toLowerCase().replace(/\s+/g, "-")}`, ...(b.marketing ? ["optin:newsletter"] : [])],
        fields: {
          b8_scorecard_score: result.score,
          b8_top_bottleneck: result.topFunction,
          b8_function: result.topFunction,
          b8_source_channel: "Scorecard",
          b8_consent_basis: "Opt-in (site form)",
        },
        note: `Bottleneck Scorecard ${result.score}/${result.max} (${result.band.label}). Top: ${result.topFunction}.\n\n${answerLines}\n\ncid ${cid}`,
        raw: { answers: b.answers, marketing: b.marketing },
      },
      cid,
    );
  } catch (e) {
    // The visitor still gets their result; the failure is logged for follow-up.
    console.error(JSON.stringify({ cid, msg: "crm upsert failed", provider: adapter.name, err: String(e) }));
  }
  return Response.json(response);
}

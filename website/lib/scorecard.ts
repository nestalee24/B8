// Bottleneck Scorecard: questions live in data/templates/scorecard-questions.json (single source of truth).
// Scoring runs on the client for instant feedback and again on the server, which never trusts the client's score.
import data from "../../data/templates/scorecard-questions.json";

export type Question = { id: string; function: string; text: string; options: [string, number][] };
export type Band = { min: number; max: number; label: string; message: string };

export const scorecard = data as unknown as {
  title: string;
  intro: string;
  questions: Question[];
  bands: Band[];
  cta: string;
};

export type Answers = Record<string, number>; // question id -> option index

export type Result = {
  score: number;
  max: number;
  band: Band;
  topFunction: string;
  byFunction: Record<string, number>;
  quickWins: string[];
};

// Three first moves per function. Plain, doable, no promises of results.
export const quickWins: Record<string, string[]> = {
  "Sales & RevOps": [
    "Measure it first: pull last month's inbound leads and time the gap between form fill and first human reply.",
    "Send an instant, honest acknowledgment with a booking link, so no lead waits in silence while your team catches up.",
    "Write down the five questions your reps use to qualify. That list is the spec for an AI first-responder.",
  ],
  Support: [
    "Tag last month's tickets by question. The top 10 usually cover half the volume.",
    "Turn those 10 answers into approved macros before any AI touches them.",
    "Set a first-response target per channel and put it on a dashboard the team sees daily.",
  ],
  "Finance ops": [
    "Count the invoices or forms typed by hand each week, and the minutes each one takes.",
    "List the fields you key in. If it's under 15 fields, document extraction is usually a 2-week build.",
    "Route exceptions (wrong PO, missing VAT number) to one inbox, so the happy path can be automated cleanly.",
  ],
  Reporting: [
    "List every system the weekly report pulls from and who exports each one.",
    "Freeze the report's format for a month. Automation needs a stable target.",
    "Decide which numbers leadership actually reads. Cut the rest before you automate anything.",
  ],
  "HR & onboarding": [
    "Write the new-hire checklist as it really happens, including the steps nobody owns.",
    "Turn the top three screening criteria into a scored rubric your team agrees on.",
    "Send one automated day-one email with logins, schedule and contacts. It's the quickest win in onboarding.",
  ],
  "Field & logistics": [
    "Pick one route or depot and log how long proof of delivery takes to reach finance.",
    "Move POD capture to one channel (a form or a WhatsApp number) instead of many groups.",
    "Match payments to deliveries weekly at first, then automate the match once the data is clean.",
  ],
};

export function score(answers: Answers): Result {
  const byFunction: Record<string, number> = {};
  let total = 0;
  for (const q of scorecard.questions) {
    const idx = answers[q.id];
    const pts = Number.isInteger(idx) && q.options[idx] ? q.options[idx][1] : 0;
    total += pts;
    if (q.function !== "All") byFunction[q.function] = (byFunction[q.function] ?? 0) + pts;
  }
  // Highest summed function; ties broken by urgency (q10) and then question order.
  const fns = Object.keys(byFunction);
  const topFunction = fns.reduce((best, f) => (byFunction[f] > byFunction[best] ? f : best), fns[0]);
  const max = scorecard.questions.reduce((m, q) => m + Math.max(...q.options.map((o) => o[1])), 0);
  const band = scorecard.bands.find((b) => total >= b.min && total <= b.max) ?? scorecard.bands[scorecard.bands.length - 1];
  return { score: total, max, band, topFunction, byFunction, quickWins: quickWins[topFunction] ?? [] };
}

// The site talks to the CRM only through this module (CLAUDE.md rule 4). CRM_PROVIDER=ghl|supabase.
import "server-only";
import { ghl } from "./ghl";
import { supabase } from "./supabase";

export type Lead = {
  email: string;
  firstName?: string;
  company?: string;
  phone?: string;
  source: string; // tag, e.g. "src:scorecard"
  tags: string[];
  fields: Record<string, string | number>; // custom field keys from data/ghl/custom-fields.json
  note?: string;
  raw?: Record<string, unknown>; // stored verbatim by providers that keep the full submission
};

export type UpsertResult = { id: string | null; provider: string };

export interface CrmAdapter {
  name: string;
  configured(): boolean;
  upsertLead(lead: Lead, correlationId: string): Promise<UpsertResult>;
}

export function crm(): CrmAdapter {
  const p = (process.env.CRM_PROVIDER || "ghl").toLowerCase();
  return p === "supabase" ? supabase : ghl;
}

// Retry on 429/5xx with jittered backoff. Never retries a 4xx validation error.
export async function fetchWithRetry(url: string, init: RequestInit, tries = 3): Promise<Response> {
  let last: Response | null = null;
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(10_000) });
    if (res.status !== 429 && res.status < 500) return res;
    last = res;
    await new Promise((r) => setTimeout(r, 400 * 2 ** i + Math.random() * 200));
  }
  return last!;
}

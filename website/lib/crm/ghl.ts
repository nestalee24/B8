import "server-only";
import { fetchWithRetry, type CrmAdapter, type Lead } from "./index";

// GoHighLevel API v2 with a Private Integration Token (docs/03-ghl-setup.md).
const base = () => process.env.GHL_API_BASE || "https://services.leadconnectorhq.com";
const headers = (cid: string) => ({
  Authorization: `Bearer ${process.env.GHL_PRIVATE_INTEGRATION_TOKEN}`,
  Version: "2021-07-28",
  "Content-Type": "application/json",
  Accept: "application/json",
  "X-Correlation-Id": cid,
});

export const ghl: CrmAdapter = {
  name: "ghl",
  configured: () => !!(process.env.GHL_PRIVATE_INTEGRATION_TOKEN && process.env.GHL_LOCATION_ID),

  async upsertLead(lead: Lead, cid: string) {
    const locationId = process.env.GHL_LOCATION_ID!;
    // GHL accepts custom fields by key on upsert.
    const customFields = Object.entries(lead.fields).map(([key, field_value]) => ({ key, field_value }));
    const res = await fetchWithRetry(`${base()}/contacts/upsert`, {
      method: "POST",
      headers: headers(cid),
      body: JSON.stringify({
        locationId,
        email: lead.email,
        firstName: lead.firstName,
        companyName: lead.company,
        phone: lead.phone,
        source: lead.source,
        tags: [lead.source, ...lead.tags],
        customFields,
      }),
    });
    if (!res.ok) throw new Error(`ghl upsert ${res.status}`);
    const json = (await res.json()) as { contact?: { id?: string } };
    const id = json.contact?.id ?? null;

    if (id && lead.note) {
      const n = await fetchWithRetry(`${base()}/contacts/${id}/notes`, {
        method: "POST",
        headers: headers(cid),
        body: JSON.stringify({ body: lead.note }),
      });
      if (!n.ok) console.warn(JSON.stringify({ cid, msg: "ghl note failed", status: n.status }));
    }
    return { id, provider: "ghl" };
  },
};

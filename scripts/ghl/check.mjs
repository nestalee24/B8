// Verifies the token, then saves pipeline / stage / calendar IDs to data/ghl/ids.local.json (gitignored).
// Usage: npm run ghl:check
import { writeFileSync } from 'node:fs';
import { ghl, assertEnv, LOCATION_ID } from './client.mjs';

assertEnv();

const out = { locationId: LOCATION_ID, checkedAt: new Date().toISOString() };

const loc = await ghl(`/locations/${LOCATION_ID}`);
const l = loc.location || loc;
console.log(`✓ Location: ${l.name} (${l.timezone || 'tz?'})`);

try {
  const p = await ghl(`/opportunities/pipelines?locationId=${LOCATION_ID}`);
  out.pipelines = (p.pipelines || []).map((x) => ({
    id: x.id, name: x.name, stages: (x.stages || []).map((s) => ({ id: s.id, name: s.name })),
  }));
  console.log(`✓ Pipelines: ${out.pipelines.map((x) => x.name).join(', ') || 'none yet'}`);
} catch (e) { console.warn(`! Pipelines: ${e.message}`); }

try {
  const c = await ghl(`/calendars/?locationId=${LOCATION_ID}`);
  out.calendars = (c.calendars || []).map((x) => ({ id: x.id, name: x.name }));
  console.log(`✓ Calendars: ${out.calendars.map((x) => x.name).join(', ') || 'none yet'}`);
} catch (e) { console.warn(`! Calendars: ${e.message}`); }

try {
  const f = await ghl(`/locations/${LOCATION_ID}/customFields`);
  out.customFields = (f.customFields || []).map((x) => ({ id: x.id, name: x.name, fieldKey: x.fieldKey }));
  console.log(`✓ Custom fields: ${out.customFields.length}`);
} catch (e) { console.warn(`! Custom fields: ${e.message}`); }

writeFileSync('data/ghl/ids.local.json', JSON.stringify(out, null, 2));
console.log('Saved data/ghl/ids.local.json');

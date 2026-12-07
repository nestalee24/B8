// Creates B8 custom fields and tags in GHL from data/ghl/*.json. Idempotent (matches by name).
// Dry run by default. Usage: npm run ghl:bootstrap            (preview)
//                            npm run ghl:bootstrap -- --apply (create)
import { readFileSync } from 'node:fs';
import { ghl, assertEnv, LOCATION_ID } from './client.mjs';

assertEnv();
const APPLY = process.argv.includes('--apply');
const { fields } = JSON.parse(readFileSync('data/ghl/custom-fields.json', 'utf8'));
const { tags } = JSON.parse(readFileSync('data/ghl/tags.json', 'utf8'));

const norm = (s) => s.trim().toLowerCase();

// Custom fields
const existingFields = (await ghl(`/locations/${LOCATION_ID}/customFields`)).customFields || [];
const haveField = new Set(existingFields.map((f) => norm(f.name)));
for (const f of fields) {
  if (haveField.has(norm(f.name))) { console.log(`= field exists: ${f.name}`); continue; }
  const body = { name: f.name, dataType: f.dataType, model: 'contact' };
  if (f.options) body.options = f.options;
  if (!APPLY) { console.log(`+ would create field: ${f.name} (${f.dataType})`); continue; }
  await ghl(`/locations/${LOCATION_ID}/customFields`, { method: 'POST', body });
  console.log(`+ created field: ${f.name}`);
}

// Tags
const existingTags = (await ghl(`/locations/${LOCATION_ID}/tags`)).tags || [];
const haveTag = new Set(existingTags.map((t) => norm(t.name)));
for (const name of tags) {
  if (haveTag.has(norm(name))) { console.log(`= tag exists: ${name}`); continue; }
  if (!APPLY) { console.log(`+ would create tag: ${name}`); continue; }
  await ghl(`/locations/${LOCATION_ID}/tags`, { method: 'POST', body: { name } });
  console.log(`+ created tag: ${name}`);
}

console.log(APPLY ? 'Done.' : '\nDry run only. Re-run with -- --apply to create.');

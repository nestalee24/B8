// Pre-commit guard: fails if staged files contain likely secrets or personal data files.
// Wire it up with: git config core.hooksPath .githooks
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';

const staged = execSync('git diff --cached --name-only --diff-filter=ACM', { encoding: 'utf8' })
  .split('\n').filter(Boolean);

const patterns = [
  [/pit-[a-f0-9-]{20,}/i, 'GHL Private Integration Token'],
  [/sk-ant-[A-Za-z0-9_-]{20,}/, 'Anthropic API key'],
  [/eyJhbGciOiJIUzI1NiIs[A-Za-z0-9._-]{40,}/, 'JWT / Supabase key'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'Private key'],
];

let bad = 0;
for (const f of staged) {
  if ((/^data\/private\//.test(f) && f !== 'data/private/.gitkeep') || /(^|\/)\.env(\.|$)(?!example)/.test(f)) {
    console.error(`✗ ${f}: private/env file must not be committed`); bad++; continue;
  }
  if (!existsSync(f)) continue;
  const text = readFileSync(f, 'utf8');
  for (const [re, label] of patterns) if (re.test(text)) { console.error(`✗ ${f}: looks like a ${label}`); bad++; }
}
if (bad) { console.error(`\n${bad} problem(s). Commit blocked.`); process.exit(1); }

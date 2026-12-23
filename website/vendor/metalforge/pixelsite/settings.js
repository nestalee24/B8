// Made with MetalForge — https://metalforge.xyz (free edition). Please keep this credit, or link back to MetalForge from your site.
const COLOURS = [
    ['page', 'Page', '#FFFFFF', '#0A0C11'],
    ['ink', 'Headline and ink', '#0B0B0B', '#F2F3F5'],
    ['muted', 'Small words', '#5B5F66', '#9A9FA8'],
    ['line', 'Hairlines', '#E4E6EA', '#262A33'],
    ['button', 'Button', '#0B0B0B', '#F2F3F5'],
    ['buttonInk', 'Button words', '#FFFFFF', '#0A0C11'],
    ['accent', 'Accent', '#FD6E28', '#FF7838'],
    ['blue', 'Ground and water', '#2359D2', '#5B86EE', 'liftoff'],
    ['field', 'Field', '#9DB5EC', '#26375F', 'liftoff'],
    ['flame', 'Flame', '#FD6E28', '#FF7838', 'liftoff'],
    ['water', 'Water', '#2359D2', '#5B86EE', 'minnow'],
    ['plants', 'Plants', '#2359D2', '#5B86EE', 'minnow'],
    ['stripe', 'Fish stripe', '#2359D2', '#5B86EE', 'minnow'],
    ['belly', 'Fish belly', '#FD6E28', '#FF7838', 'minnow'],
    ['sand', 'Sand and wood', '#FD6E28', '#FF7838', 'minnow'],
    ['food', 'Food', '#FD6E28', '#FF7838', 'minnow'],
];
export const COLOUR_KEYS = COLOURS.map(([k]) => k);
export const colourKeysOf = (site) => COLOURS.filter(([, , , , s]) => !s || s === site).map(([k]) => k);
const num = (key, label, group, def, min, max, step, site) => ({ key, label, group, type: 'number', def, min, max, step, site });
export const ROWS = [
    {
        key: 'appearance',
        label: 'Appearance',
        group: 'Look',
        type: 'select',
        def: 'auto',
        options: [
            { value: 'auto', label: 'Follow the page' },
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
        ],
    },
    num('cell', 'Pixel size', 'Look', 8, 5, 14, 1),
    num('gap', 'Line between pixels', 'Look', 1.5, 0, 3, 0.25),
    { key: 'chip', label: 'Status label', group: 'Look', type: 'toggle', def: true },
    num('speed', 'Speed', 'Motion', 1, 0.25, 2, 0.05),
    num('hand', 'Hand strength', 'Motion', 1, 0, 3, 0.05),
    { key: 'auto', label: 'Launches by itself', group: 'Launch', type: 'toggle', def: true, site: 'liftoff' },
    num('wait', 'Waits on the pad', 'Launch', 9, 2, 30, 0.5, 'liftoff'),
    num('countdown', 'Countdown', 'Launch', 3, 1, 8, 0.5, 'liftoff'),
    num('thrust', 'Thrust', 'Launch', 1, 0.4, 2.5, 0.05, 'liftoff'),
    num('flameLength', 'Flame length', 'Launch', 1, 0.5, 2, 0.05, 'liftoff'),
    num('deluge', 'Water on the pad', 'Launch', 1, 0, 2, 0.05, 'liftoff'),
    num('smoke', 'Smoke', 'Smoke and air', 1, 0, 2.5, 0.05, 'liftoff'),
    num('smokeLife', 'Smoke lasts', 'Smoke and air', 1, 0.4, 2, 0.05, 'liftoff'),
    num('vapour', 'Cold vapour', 'Smoke and air', 1, 0, 3, 0.05, 'liftoff'),
    num('wind', 'Wind', 'Smoke and air', 1, 0, 3, 0.05, 'liftoff'),
    num('swirl', 'Swirl', 'Smoke and air', 1, 0, 3, 0.05, 'liftoff'),
    num('tetras', 'Tetras', 'Fish', 20, 2, 40, 1, 'minnow'),
    num('catfish', 'Catfish', 'Fish', 3, 0, 6, 1, 'minnow'),
    num('fishSize', 'Fish size', 'Fish', 1, 0.6, 1.5, 0.05, 'minnow'),
    num('swim', 'Swimming speed', 'Fish', 1, 0.5, 2, 0.05, 'minnow'),
    num('pinch', 'Food per click', 'Fish', 8, 1, 24, 1, 'minnow'),
    num('hatchEvery', 'A fry hatches every', 'Fish', 5, 1, 20, 1, 'minnow'),
    num('waterLine', 'Water line', 'Water', 0.46, 0.3, 0.65, 0.01, 'minnow'),
    num('current', 'Current', 'Water', 1, 0, 3, 0.05, 'minnow'),
    num('bubbles', 'Bubbles', 'Water', 1, 0, 3, 0.05, 'minnow'),
    num('motes', 'Specks', 'Water', 70, 0, 200, 5, 'minnow'),
    num('plantHeight', 'Plant height', 'Water', 1, 0.4, 1.3, 0.05, 'minnow'),
    num('rays', 'Light rays', 'Water', 1, 0, 2, 0.05, 'minnow'),
    num('caustics', 'Light on the sand', 'Water', 1, 0, 2, 0.05, 'minnow'),
    ...COLOURS.flatMap(([key, label, light, dark, site]) => [
        { key, label, group: 'Colours', type: 'color', def: light, site, mode: 'light' },
        { key: `${key}Dark`, label, group: 'Dark mode', type: 'color', def: dark, site, mode: 'dark' },
    ]),
];
export const rowsOf = (site) => ROWS.filter((r) => !r.site || r.site === site);
export const defaultsOf = (site) => Object.fromEntries(rowsOf(site).map((r) => [r.key, r.def]));
export const isColour = (key) => ROWS.some((r) => r.key === key && r.type === 'color');
const HEX = /^#[0-9a-fA-F]{6}$/;
export function cleanValue(r, v) {
    if (r.type === 'color') {
        if (typeof v === 'string' && HEX.test(v))
            return v.toUpperCase();
        if (typeof v === 'string' && /^[0-9a-fA-F]{6}$/.test(v))
            return `#${v.toUpperCase()}`;
        return r.def;
    }
    if (r.type === 'toggle')
        return v === true || v === 'true' || v === 1 || v === '1' ? true : v === false || v === 'false' || v === 0 || v === '0' ? false : r.def;
    if (r.type === 'select')
        return typeof v === 'string' && r.options.some((o) => o.value === v) ? v : r.def;
    const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN;
    if (!Number.isFinite(n))
        return r.def;
    const k = Math.round((Math.min(r.max, Math.max(r.min, n)) - r.min) / r.step);
    return Number((r.min + k * r.step).toFixed(6));
}
export function fullSettings(site, v = {}) {
    const out = {};
    for (const r of rowsOf(site))
        out[r.key] = cleanValue(r, v[r.key]);
    return out;
}
export function changedSettings(site, v) {
    const full = fullSettings(site, v);
    const out = {};
    for (const r of rowsOf(site))
        if (full[r.key] !== r.def)
            out[r.key] = full[r.key];
    return out;
}
export function rowReaches(site, key, v) {
    const r = ROWS.find((x) => x.key === key);
    if (!r || (r.site && r.site !== site))
        return false;
    if (r.type === 'color' && v.appearance !== 'auto' && v.appearance !== undefined && r.mode !== v.appearance)
        return false;
    if (key === 'wait' && v.auto === false)
        return false;
    return true;
}
export function paletteOf(site, v, mode) {
    const out = {};
    for (const k of colourKeysOf(site))
        out[k] = String(v[mode === 'dark' ? `${k}Dark` : k] ?? '');
    return out;
}
export function knobsOf(site, v) {
    const out = {};
    for (const r of rowsOf(site))
        if (r.type !== 'color' && r.key !== 'appearance')
            out[r.key] = v[r.key] ?? r.def;
    return out;
}

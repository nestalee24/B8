// Made with MetalForge — https://metalforge.xyz (free edition). Please keep this credit, or link back to MetalForge from your site.
import { Air } from './air.js';
import { h2, lum, mix } from './tone.js';
const B = (s) => '...k' + s + 'k...';
const F = (l, s, r) => l + 'k' + s + 'k' + r;
const PAINT = [
    '.......k.......',
    '......kok......',
    '......kok......',
    '......kmk......',
    '......k.k......',
    '.......k.......',
    '......k.k......',
    '.......k.......',
    '......kkk......',
    '......kwk......',
    '.....kwwwk.....',
    '.....kwbwk.....',
    '....kwwwwwk....',
    '....kwwwwwk....',
    B('wwwwwww'),
    B('xxxxxxx'),
    B('wwwwwww'),
    B('ooooooo'),
    B('wwwwwww'),
    B('xxxxxxx'),
    B('wwwwwww'),
    B('xxxxwww'),
    B('xxxxwww'),
    B('wwwwxxx'),
    B('wwwwxxx'),
    B('wwwwwrw'),
    B('wwwwwrw'),
    B('wwwwwrw'),
    B('xxxxxxx'),
    B('xmxmxmx'),
    B('xxxxxxx'),
    B('wwwwwrw'),
    B('wwwwwrw'),
    B('wbbwwrw'),
    B('wbbwwrw'),
    B('wwwwwrw'),
    B('wwwwwrw'),
    B('wwwwwrw'),
    B('gggggrg'),
    B('wwwwwrw'),
    B('wwwwwrw'),
    B('wwwwwrw'),
    B('wwwwwrw'),
    B('wwwwwrw'),
    F('..k', 'wwwwwrw', 'k..'),
    F('.kf', 'xxxxwrw', 'Fk.'),
    F('.kf', 'xxxxwrw', 'Fk.'),
    F('kff', 'wwwkwrw', 'FFk'),
    F('kff', 'wwwkwrw', 'FFk'),
    F('kff', 'wwwkwrw', 'FFk'),
    'kkkkxxxxxxxkkkk',
    B('xxxxxxx'),
    '....mmMJmmM....',
    '...mmmMJmmmM...',
    '..mmmmMJmmmmM..',
];
for (const r of PAINT)
    if (r.length !== 15)
        throw new Error('liftoff: rocket row ' + r);
const SKIRT = 51;
const VENT = 32;
const RH = PAINT.length;
const TONE = {
    w: ['W', 'V', 's', 'S', 'Z'],
    g: ['V', 's', 'S', 'Z', 'Z'],
    x: ['Y', 'X', 'X', 'J', 'J'],
    o: ['q', 'o', 'o', 'O', 'O'],
};
const ROCKET = PAINT.map((row) => {
    let lo = -1, hi = -1;
    for (let c = 0; c < row.length; c++)
        if ('wxogbr'.includes(row[c])) {
            if (lo < 0)
                lo = c;
            hi = c;
        }
    return [...row]
        .map((ch, c) => {
        const t = TONE[ch];
        if (!t)
            return ch;
        const x = ((c - lo + 0.5) / (hi - lo + 1)) * 2 - 1;
        const b = 0.35 + 0.65 * Math.max(0, -0.5 * x + 0.85 * Math.sqrt(Math.max(0, 1 - x * x)));
        return t[b > 0.95 ? 0 : b > 0.85 ? 1 : b > 0.7 ? 2 : b > 0.5 ? 3 : 4];
    })
        .join('');
});
function inksOf(C) {
    const dark = lum(C.page) < 0.4;
    const hi = dark ? C.ink : C.page, lo = dark ? C.page : C.ink;
    const T = (t) => mix(hi, lo, t);
    const smoke = [T(0.0), T(0.07), T(0.16), T(0.28), T(0.42)];
    return {
        dark,
        rocket: {
            W: T(0.02), V: T(0.08), s: T(0.17), S: T(0.29), Z: T(0.42),
            Y: T(0.66), X: T(0.76), J: T(0.88), k: dark ? T(0.82) : C.ink,
            q: mix(C.accent, '#ffffff', 0.22), o: C.accent, O: mix(C.accent, '#000000', 0.24),
            m: T(0.22), M: T(0.5), r: T(0.55), f: T(0.1), F: T(0.36), b: C.blue,
        },
        steel: T(0.5), steelDk: T(0.68), brace: T(0.6), deck: T(0.55), deckDk: T(0.72), deep: T(0.88), room: T(0.17),
        smoke,
        smokeEdge: [T(0.2), T(0.5)],
        glow: [1, 2, 3].map((l) => smoke.map((s) => mix(s, C.flame, l * 0.22))),
        vapour: dark ? T(0.18) : T(0.2),
        core: mix(C.flame, '#ffffff', dark ? 0.85 : 0.62), hot: mix(C.flame, '#ffffff', 0.35), flame: C.flame, edge: mix(C.flame, '#000000', 0.2),
        lamp: dark ? mix(C.ink, C.flame, 0.12) : T(0.06),
        far: C.field,
    };
}
export const rocket = (w) => {
    const P = w.P;
    let phase = 'pad';
    let pt0 = 0;
    let y = 0;
    let vy = 0;
    let launches = 0;
    let crew = 1, umb = 1;
    const puffs = [];
    const drops = [];
    const air = new Air();
    const at = { u: 0, v: 0, T: 0 };
    let mouth = 0;
    let H = new Float32Array(0), S = new Float32Array(0), V = new Uint8Array(0);
    let I = inksOf(w.C), key = '';
    const ink = () => {
        const k = Object.values(w.C).join();
        if (k !== key) {
            key = k;
            I = inksOf(w.C);
        }
        return I;
    };
    const G = () => w.rows - 3;
    const D = () => G() - 6;
    const rc = () => Math.max(4, Math.min(Math.round(w.cols * 0.64), w.cols - 27));
    const tc = () => rc() + 17;
    const rx = () => w.x0 + rc() * P;
    const top = () => w.y0 + (D() - 1 - SKIRT) * P - y;
    const since = () => w.t - pt0;
    const K = (name) => Number(w.K[name]);
    const shake = () => (phase === 'burn' && since() < 1.5 ? Math.round(Math.sin(w.t * 70)) : 0);
    const go = (p) => {
        phase = p;
        pt0 = w.t;
    };
    function puff(x, y0, vx, vy0, r, life, fall = -5, wisp = false) {
        if (puffs.length < 760)
            puffs.push({ x, y: y0, vx, vy: vy0, r, grow: r * 1.6 + 1.5, age: 0, life: wisp ? life : life * K('smokeLife'), fall, wisp, z: w.rnd() * 0.8, ph: w.rnd() * 40 });
    }
    function ride(x, y0, jx, jy, r, life, fall = -5) {
        air.sample(x, y0, at);
        puff(x, y0, at.u + (w.rnd() - 0.5) * 2 * jx, at.v + (w.rnd() - 0.5) * 2 * jy, r, life, fall);
    }
    const flameLen = () => (y < 10 * P ? 9 : 16 + Math.min(14, y / 60)) * K('flameLength');
    const toward = (v, to, rate) => v + Math.sign(to - v) * Math.min(Math.abs(to - v), rate);
    return {
        tick(dt) {
            const s = since();
            const nx = rx() + 7.5 * P;
            const g0 = G(), d0 = D(), r0 = rc();
            const deckY = w.y0 + d0 * P, groundY = w.y0 + g0 * P;
            crew = toward(crew, phase === 'pad' ? 1 : 0, dt * 0.6);
            const umbOn = phase === 'pad' || phase === 'count' || (phase === 'burn' && s < 1.0);
            umb = toward(umb, umbOn ? 1 : 0, dt * (umbOn ? 0.5 : 2.6));
            if (phase === 'pad' || phase === 'count') {
                if (w.rnd() < dt * (phase === 'pad' ? 5 : 9) * K('vapour'))
                    puff(rx() + 11.6 * P, top() + (VENT + 0.5) * P, 25 + w.rnd() * 35, 4 + w.rnd() * 10, 0.6, 2.2, 16, true);
                if (w.rnd() < dt * (phase === 'count' ? 14 : 3) * K('vapour')) {
                    const side = w.rnd() < 0.5 ? -1 : 1;
                    puff(nx + side * (3 + w.rnd() * 4) * P, w.y0 + (D() - 2) * P, side * (20 + w.rnd() * 40), 4 + w.rnd() * 8, 0.8, 2.4, 14, true);
                }
                if (phase === 'pad' && w.K.auto !== false && s > K('wait'))
                    go('count');
                if (phase === 'count' && s > K('countdown')) {
                    go('burn');
                    vy = 0;
                    launches++;
                }
            }
            else if (phase === 'burn') {
                if (s > 1.1) {
                    vy += (60 + (s - 1.1) * 240) * K('thrust') * dt;
                    y += vy * dt;
                }
                if (top() + RH * P < -40)
                    go('gone');
            }
            else if (phase === 'gone') {
                if (since() > 3.5 && (puffs.length < 60 || since() > 9)) {
                    go('rise');
                    y = -(RH + 2) * P;
                }
            }
            else if (phase === 'rise') {
                y = Math.min(0, -(RH + 2) * P * (1 - s / 2.4));
                if (s >= 2.4) {
                    y = 0;
                    go('pad');
                }
            }
            const h = Math.min(dt, 1 / 30);
            air.resize(w.x0, w.y0, w.cols * P, w.rows * P, 2 * P);
            air.advect(h);
            air.kind.fill(0);
            air.wu.fill(0);
            air.wv.fill(0);
            const burning = phase === 'burn' && top() + RH * P > -60;
            const str = burning ? Math.min(1, s / 0.3) : 0;
            mouth = str * Math.max(0, Math.min(1, 1 - (y - 6 * P) / (30 * P)));
            air.mark(w.x0, groundY + 1, w.x0 + w.cols * P, w.y0 + w.rows * P, 1);
            air.mark(w.x0 + (r0 - 5) * P, deckY + 1, w.x0 + (r0 + 25) * P - 1, groundY, 1);
            if (burning)
                air.mark(w.x0 + (r0 + 2) * P + 1, deckY + 1, w.x0 + (r0 + 13) * P - 1, groundY, 2);
            if (mouth > 0.03) {
                const V = 780 * mouth;
                air.mark(w.x0 + (r0 - 6) * P, groundY - 2.5 * P, w.x0 + (r0 - 5) * P - 1, groundY, 3, -V, -0.06 * V);
                air.mark(w.x0 + (r0 + 25) * P, groundY - 2.5 * P, w.x0 + (r0 + 26) * P - 1, groundY, 3, V, -0.06 * V);
            }
            if (phase !== 'gone') {
                const rv = phase === 'burn' ? -vy : phase === 'rise' ? -((RH + 2) * P) / 2.4 : 0;
                air.mark(rx() + 3 * P, Math.max(w.y0, top()), rx() + 12 * P - 1, Math.min(deckY - 1, top() + (SKIRT + 1) * P - 1), 1, 0, rv);
            }
            const { nx: AX, ny: AY, u, v, T, kind } = air;
            for (let c = 0; c < AX * AY; c++) {
                if (kind[c] === 3)
                    T[c] = 0.9 * mouth;
                else if (kind[c] === 2) {
                    u[c] *= 0.5;
                    v[c] = 90 * str;
                }
            }
            if (burning) {
                const ny0 = top() + RH * P, Lj = P * (34 - 14 * Math.max(0, Math.min(1, (y - 30 * P) / (40 * P))));
                const jA = 1 - Math.exp(-16 * h), eA = 1 - Math.exp(-4 * h), dA = 1 - Math.exp(-2 * h);
                const j0 = Math.max(0, Math.floor(air.gy(ny0))), j1 = Math.min(AY - 1, Math.ceil(air.gy(ny0 + Lj)));
                for (let j = j0; j <= j1; j++) {
                    const cy = air.cellCy(j), dy = cy - ny0;
                    if (dy < 0 || dy > Lj)
                        continue;
                    const hw = 36 + 0.16 * dy, vt = 900 * str * (1 - 0.45 * (dy / Lj));
                    const i0 = Math.max(0, Math.floor(air.gx(nx - 3.2 * hw))), i1 = Math.min(AX - 1, Math.ceil(air.gx(nx + 3.2 * hw)));
                    for (let i = i0; i <= i1; i++) {
                        const c = j * AX + i;
                        if (kind[c] === 1 || kind[c] === 3)
                            continue;
                        const dx = air.cellCx(i) - nx, ad = Math.abs(dx);
                        if (ad < hw) {
                            const pr = 1 - (ad / hw) * (ad / hw), k = jA * pr;
                            u[c] += ((dx / hw) * 0.1 * vt - u[c]) * k;
                            v[c] += (vt - v[c]) * k;
                            T[c] = Math.max(T[c], str * pr * (y > 30 * P ? 0.45 : 0.8));
                        }
                        else if (ad < 3.2 * hw) {
                            const f = 1 - (ad - hw) / (2.2 * hw);
                            u[c] += (-Math.sign(dx) * 120 * str * f - u[c]) * eA * f;
                            v[c] += (200 * str * f - v[c]) * dA * f;
                        }
                    }
                }
            }
            const pv = Math.hypot(w.ptr.vx, w.ptr.vy), hand = K('hand');
            if (w.ptr.in && pv > 15 && hand > 0) {
                const R = 80 * (0.5 + 0.5 * hand), k0 = 1 - Math.exp(-14 * h), cl = Math.min(1, 1400 / pv) * hand;
                const i0 = Math.max(0, Math.floor(air.gx(w.ptr.x - R))), i1 = Math.min(AX - 1, Math.ceil(air.gx(w.ptr.x + R)));
                const j0 = Math.max(0, Math.floor(air.gy(w.ptr.y - R))), j1 = Math.min(AY - 1, Math.ceil(air.gy(w.ptr.y + R)));
                for (let j = j0; j <= j1; j++)
                    for (let i = i0; i <= i1; i++) {
                        const c = j * AX + i;
                        if (kind[c] !== 0)
                            continue;
                        const d = Math.hypot(air.cellCx(i) - w.ptr.x, air.cellCy(j) - w.ptr.y);
                        if (d >= R)
                            continue;
                        const k = k0 * (1 - d / R);
                        u[c] += (w.ptr.vx * cl - u[c]) * k;
                        v[c] += (w.ptr.vy * cl - v[c]) * k;
                    }
            }
            const wA = 1 - Math.exp(-0.2 * h);
            for (let j = 0; j < AY; j++) {
                const wu = (4 + 20 * Math.max(0, 1 - j / AY)) * K('wind');
                for (let i = 0, c = j * AX; i < AX; i++, c++)
                    if (kind[c] === 0)
                        u[c] += (wu - u[c]) * wA;
            }
            air.settle(h, { buoy: 150, cool: 0.25, damp: 0.2, drag: 0.006, curl: 1.0 * K('swirl'), iters: 22 });
            const sm = K('smoke'), sm1 = Math.min(1, sm);
            if (burning) {
                const ny0 = top() + RH * P;
                for (let k = 0; k < Math.round(110 * sm * mouth * dt + w.rnd() * mouth * sm1); k++) {
                    const side = w.rnd() < 0.5 ? -1 : 1;
                    const ex = side < 0 ? w.x0 + (r0 - 5) * P - w.rnd() * 2 * P : w.x0 + (r0 + 25) * P + w.rnd() * 2 * P;
                    ride(ex, groundY - (0.5 + w.rnd() * 2.2) * P, 60, 30, 1.3 + w.rnd() * 1.2, 5 + w.rnd() * 3, -4);
                }
                const hw = 36 + 0.16 * (deckY - ny0), reach = ny0 + 34 * P * 1.35 - deckY;
                if (y > 0 && reach > 0) {
                    const imp = str * Math.min(1, reach / (20 * P));
                    for (let k = 0; k < Math.round(110 * sm * imp * dt + w.rnd() * imp * sm1); k++) {
                        const x = nx + (w.rnd() - 0.5) * 2 * hw;
                        ride(x, deckY - (0.4 + w.rnd() * 1.6) * P, 50, 20, 1.2 + w.rnd() * 1.1, 4.5 + w.rnd() * 2.5, -4);
                    }
                }
                const yA = ny0 + flameLen() * P * 0.6, yB = Math.min(deckY - P, yA + 36 * P);
                if (y > 0 && yB > yA) {
                    const n = Math.round(170 * sm * str * Math.min(1, (yB - yA) / (10 * P)) * dt + w.rnd() * sm1);
                    for (let k = 0; k < n; k++) {
                        const yy = yA + w.rnd() * (yB - yA), hwy = 36 + 0.16 * (yy - ny0);
                        const x = nx + (w.rnd() - 0.5) * 1.7 * hwy;
                        air.sample(x, yy, at);
                        puff(x, yy, at.u * 0.55 + (w.rnd() - 0.5) * 40, at.v * 0.55, 1.2 + w.rnd() * 1.1, 2.5 + w.rnd() * 1.8, -4);
                    }
                }
                if (s < 3 && w.rnd() < dt * 26 * sm * K('deluge'))
                    ride(nx + (w.rnd() - 0.5) * 24 * P, deckY - P, 30, 20, 1.1, 3, -14);
                if (y > 8 * P)
                    for (let k = 0; k < Math.round(80 * sm * dt + w.rnd() * sm1); k++)
                        ride(nx + (w.rnd() - 0.5) * 12, ny0 + flameLen() * P * (0.75 + w.rnd() * 0.3), 25, 40, 1.2 + w.rnd() * 0.9, 6.5 + w.rnd() * 2.5, -3);
            }
            if ((phase === 'count' && s > Math.max(0, K('countdown') - 1.8)) || (phase === 'burn' && s < 4.5))
                for (let k = 0; k < Math.round(70 * K('deluge') * dt + w.rnd() * Math.min(1, K('deluge'))); k++) {
                    const side = w.rnd() < 0.5 ? -1 : 1;
                    if (drops.length < 300)
                        drops.push({ x: rx() + (side < 0 ? 0.5 : 14.5) * P, y: w.y0 + D() * P - 2, vx: -side * (40 + w.rnd() * 90), vy: -(110 + w.rnd() * 120) });
                }
            for (let i = drops.length - 1; i >= 0; i--) {
                const d = drops[i];
                d.vy += 520 * dt;
                d.x += d.vx * dt;
                d.y += d.vy * dt;
                if (d.vy > 0 && d.y > w.y0 + (D() + 0.5) * P)
                    drops.splice(i, 1);
            }
            const floor = groundY - 0.5 * P;
            for (let i = puffs.length - 1; i >= 0; i--) {
                const p = puffs[i];
                p.age += dt;
                air.sample(p.x, p.y, at);
                const A = (p.wisp ? 6 : 14) + 0.16 * (Math.abs(at.u) + Math.abs(at.v)), q = w.t * 1.9 + p.ph;
                const k = 1 - Math.exp(-(p.wisp ? 2.2 : 6.5) * dt);
                p.vx += (at.u + A * Math.sin(q) - p.vx) * k;
                p.vy += (at.v + p.fall + A * Math.cos(q * 1.31 + 2) - p.vy) * k;
                if (w.ptr.in && hand > 0) {
                    const dx = p.x - w.ptr.x, dy = p.y - w.ptr.y, d = Math.hypot(dx, dy);
                    if (d < 60 && d > 1) {
                        p.vx += (dx / d) * 260 * hand * (1 - d / 60) * dt;
                        p.vy += (dy / d) * 260 * hand * (1 - d / 60) * dt;
                    }
                }
                p.x += p.vx * dt;
                p.y = Math.min(floor, p.y + p.vy * dt);
                const gi = Math.floor((p.y - air.oy) / air.cs) * air.nx + Math.floor((p.x - air.ox) / air.cs);
                if (p.age > p.life || (air.kind[gi] === 2 && p.y > deckY + P))
                    puffs.splice(i, 1);
            }
        },
        drawBack(g) {
            const pt = w.painter();
            const I = ink(), g0 = G(), d0 = D(), r0 = rc(), t0 = tc();
            for (let cx = 0; cx < w.cols; cx++) {
                pt.cell('blue', cx, g0);
                for (let cy = g0 + 1; cy < w.rows; cy++)
                    if (cy !== g0 + 1 || cx % 6 > 1)
                        pt.cell('light', cx, cy);
            }
            for (let cx = Math.max(1, r0 - 30); cx < r0 - 8; cx++) {
                if (cx % 4 === 0)
                    for (let k = 1; k <= 3; k++)
                        pt.cell(I.steelDk, cx, g0 - k, 0.5);
                else {
                    pt.cell(I.steelDk, cx, g0 - 3, 0.3);
                    pt.cell(I.steelDk, cx, g0 - 2, 0.3);
                }
            }
            const fc = r0 - 10, ftop = d0 - 34;
            if (fc > 2) {
                for (let cy = ftop + 2; cy < g0; cy++)
                    pt.cell(I.steel, fc, cy, 0.5);
                for (let k = -1; k <= 1; k++) {
                    pt.cell(I.deep, fc + k, ftop);
                    pt.cell(I.lamp, fc + k, ftop + 1);
                }
                if (I.dark)
                    for (let k = -1; k <= 3; k++)
                        pt.cell(I.lamp, fc + k, ftop + 2 + Math.max(0, k), 0.35);
            }
            const wc = w.cols - 7;
            if (wc - (t0 + 10) >= 4) {
                for (let cy = g0 - 9; cy < g0; cy++) {
                    pt.cell('light', wc - 2, cy, 0.6);
                    pt.cell('light', wc + 2, cy, 0.6);
                    if (cy === g0 - 5)
                        for (let k = -1; k <= 1; k++)
                            pt.cell('light', wc + k, cy, 0.5);
                    if (cy === g0 - 7 || cy === g0 - 3) {
                        pt.cell('light', wc - 1, cy, 0.45);
                        pt.cell('light', wc + 1, cy, 0.45);
                    }
                }
                const tank = [3, 5, 5, 5, 3];
                tank.forEach((n, i) => {
                    for (let k = -(n >> 1); k <= n >> 1; k++)
                        pt.cell('light', wc + k, g0 - 14 + i);
                });
                pt.cell('light', wc, g0 - 15, 0.5);
            }
            const T0 = d0 - 48;
            for (let cy = T0; cy < d0; cy++) {
                const b = (cy - T0) % 4;
                pt.cell(I.steel, t0, cy);
                pt.cell(I.steelDk, t0 + 4, cy);
                if (b === 0)
                    for (let k = 1; k < 4; k++)
                        pt.cell(I.brace, t0 + k, cy, 0.8);
                else if (b === 2)
                    pt.cell(I.brace, t0 + 2, cy, 0.65);
                else {
                    pt.cell(I.brace, t0 + 1, cy, 0.65);
                    pt.cell(I.brace, t0 + 3, cy, 0.65);
                }
            }
            for (let cy = T0 + 8; cy < d0 - 2; cy += 8) {
                pt.cell(I.steelDk, t0 - 1, cy);
                pt.cell(I.steelDk, t0 + 5, cy);
                pt.cell(I.brace, t0 + 5, cy - 1, 0.4);
            }
            const jy = T0 - 2;
            for (let k = 0; k < 4; k++)
                pt.cell(I.steel, t0 + k, T0 - 1);
            for (let cx = t0 - 2; cx <= t0 + 9; cx++) {
                pt.cell(I.steel, cx, jy);
                if ((cx - t0) % 2 === 0)
                    pt.cell(I.brace, cx, jy + 1, 0.55);
            }
            pt.cell(I.deep, t0 - 2, jy + 1);
            pt.cell(I.deep, t0 - 1, jy + 1);
            for (let k = 1; k <= 4; k++)
                pt.cell(I.steelDk, t0 + 9, jy + k, 0.3);
            pt.cell(I.steelDk, t0 + 9, jy + 5, 0.7);
            for (let cy = jy - 6; cy < jy; cy++)
                pt.cell(I.steel, t0 + 2, cy, 0.45);
            pt.cell(w.t % 1.4 < 0.2 ? 'accent' : I.steelDk, t0 + 2, jy - 7);
            pt.fill(g);
        },
        draw(g) {
            const I = ink(), g0 = G(), d0 = D(), r0 = rc(), t0 = tc(), s = since();
            const arm = w.painter();
            const ya = d0 - 1 - SKIRT + 13, Lc = Math.round(6 * crew);
            for (let i = 1; i <= Lc; i++) {
                arm.cell(I.rocket.X, t0 - i, ya);
                if (i % 2)
                    arm.cell(I.brace, t0 - i, ya - 1, 0.55);
            }
            if (Lc >= 3) {
                const e = t0 - Lc;
                for (let c = e; c < e + 3; c++) {
                    arm.cell(I.rocket.X, c, ya - 3);
                    arm.cell(c === e + 1 ? I.rocket.b : I.room, c, ya - 2);
                    arm.cell(I.room, c, ya - 1);
                }
            }
            for (const yu of [d0 - 1 - SKIRT + 24, d0 - 1 - SKIRT + 36]) {
                const L = Math.round(5 * umb);
                for (let i = 1; i <= L; i++) {
                    arm.cell(I.rocket.X, t0 - i, yu);
                    if (i % 2 === 0)
                        arm.cell(I.brace, t0 - i, yu - 1, 0.55);
                }
                if (L >= 1)
                    arm.cell('accent', t0 - L, yu + 1, 0.6);
                const hx = w.cx(t0 - Math.max(1, L - 1)), hy = w.cy(yu + 1);
                if (umb > 0.98) {
                    const ex = rx() + 11.6 * P, ey = w.y0 + (yu + 3.5) * P, mx = (hx + ex) / 2, my = Math.max(hy, ey) + 2.5 * P;
                    for (let u = 0; u <= 1.001; u += 0.12) {
                        const x = (1 - u) * (1 - u) * hx + 2 * u * (1 - u) * mx + u * u * ex;
                        const yy = (1 - u) * (1 - u) * hy + 2 * u * (1 - u) * my + u * u * ey;
                        arm.dot(I.rocket.J, x, yy, P * 0.38);
                    }
                }
                else if (L >= 1)
                    for (let k = 1; k <= 3; k++)
                        arm.dot(I.rocket.J, hx, hy + k * P * 0.6, P * 0.38);
            }
            arm.fill(g);
            const rk = w.painter(), sh = shake(), x0 = rx() + sh, y0 = top(), clip = w.y0 + (d0 + 3) * P - 0.5;
            for (let r = 0; r < RH; r++) {
                const yy = y0 + r * P;
                if (yy >= clip)
                    break;
                const row = ROCKET[r];
                for (let c = 0; c < row.length; c++)
                    if (row[c] !== '.')
                        rk.px(I.rocket[row[c]], x0 + c * P, yy);
            }
            rk.fill(g);
            const mt = w.painter();
            for (let cx = r0 - 5; cx <= r0 + 24; cx++) {
                if (cx >= r0 + 2 && cx <= r0 + 12)
                    continue;
                mt.cell(I.deck, cx, d0);
                mt.cell(I.deckDk, cx, d0 + 1);
                const stripe = (cx >= r0 - 2 && cx <= r0 + 1) || (cx >= r0 + 13 && cx <= r0 + 16);
                mt.cell(stripe ? ((cx >> 1) & 1 ? 'accent' : I.deep) : cx % 3 === 0 ? I.deep : I.deckDk, cx, d0 + 2);
            }
            for (const cx of [r0 - 5, r0 - 4, t0, t0 + 4, r0 + 24])
                for (let cy = d0 + 3; cy < g0; cy++)
                    mt.cell(I.deckDk, cx, cy);
            for (let k = 6; k <= 8; k++)
                mt.cell(k < 7 ? I.deck : I.deep, r0 + k, g0 - 2);
            for (let k = 4; k <= 10; k++)
                mt.cell(k < 7 ? I.deck : I.deep, r0 + k, g0 - 1);
            const held = phase === 'pad' || phase === 'count' || (phase === 'burn' && s < 1.1);
            for (const [side, c] of [[-1, r0 + 2], [1, r0 + 12]]) {
                if (held) {
                    mt.cell(I.rocket.X, c, d0 - 1);
                    mt.cell('accent', c - side, d0 - 1, 0.5);
                }
                else {
                    mt.cell(I.rocket.X, c + side, d0 - 1);
                    mt.cell(I.rocket.X, c, d0 - 1, 0.55);
                }
            }
            mt.fill(g);
            if (drops.length) {
                const wt = w.painter();
                for (const d of drops)
                    wt.dot('blue', d.x, d.y, P * 0.38);
                wt.fill(g);
            }
            const C0 = w.cols, R0 = w.rows, N = C0 * R0;
            if (H.length !== N) {
                H = new Float32Array(N);
                S = new Float32Array(N);
                V = new Uint8Array(N);
            }
            H.fill(-1);
            V.fill(0);
            for (const p of puffs) {
                const k = p.age / p.life;
                const r = (p.r + (p.grow - p.r) * Math.min(1, p.age * 1.4) + (p.wisp ? 0 : p.age * 0.32)) * (k > 0.7 ? 1 - (k - 0.7) / 0.3 : 1);
                if (r < 0.5)
                    continue;
                const pcx = (p.x - w.x0) / P - 0.5, pcy = (p.y - w.y0) / P - 0.5;
                for (let cy = Math.max(0, Math.floor(pcy - r)); cy <= Math.min(R0 - 1, Math.ceil(pcy + r)); cy++)
                    for (let cx = Math.max(0, Math.floor(pcx - r)); cx <= Math.min(C0 - 1, Math.ceil(pcx + r)); cx++) {
                        const dx = cx - pcx, dy = cy - pcy, d2 = dx * dx + dy * dy;
                        if (d2 > r * r)
                            continue;
                        const i = cy * C0 + cx;
                        if (p.wisp) {
                            V[i] = 1;
                            continue;
                        }
                        const h = Math.sqrt(r * r - d2);
                        if (h + p.z <= H[i])
                            continue;
                        H[i] = h + p.z;
                        S[i] = Math.min(1, Math.max(0, 0.18 + 0.82 * ((-0.498 * dx - 0.647 * dy + 0.577 * h) / r)));
                    }
            }
            const vp = w.painter();
            for (let i = 0; i < N; i++)
                if (V[i] && H[i] < 0)
                    vp.cell(I.vapour, i % C0, (i / C0) | 0, h2(i, Math.floor(w.t * 6)) < 0.3 ? 0.35 : 0.55);
            vp.fill(g);
            const sm = w.painter();
            const E = (cx, cy) => cx < 0 || cy < 0 || cx >= C0 || cy >= R0 || H[cy * C0 + cx] < 0;
            const burning = phase === 'burn', gx = rx() + 7.5 * P, gy = top() + RH * P, gi = Math.min(1, s / 0.4);
            for (let i = 0; i < N; i++) {
                if (H[i] < 0)
                    continue;
                const cx = i % C0, cy = (i / C0) | 0, b = S[i];
                const ti = b > 0.8 ? 0 : b > 0.62 ? 1 : b > 0.45 ? 2 : b > 0.28 ? 3 : 4;
                const edge = !I.dark && (E(cx, cy - 1) || E(cx - 1, cy) || E(cx, cy + 1) || E(cx + 1, cy));
                let lvl = 0;
                if (burning) {
                    const gl = (1 - Math.hypot(w.cx(cx) - gx, w.cy(cy) - gy) / (18 * P)) * gi * (0.55 + 0.45 * (1 - b));
                    lvl = gl > 0.6 ? 3 : gl > 0.35 ? 2 : gl > 0.12 ? 1 : 0;
                }
                sm.cell(lvl ? I.glow[lvl - 1][edge ? (b > 0.5 ? 2 : 4) : ti] : edge ? I.smokeEdge[b > 0.5 ? 0 : 1] : I.smoke[ti], cx, cy);
            }
            sm.fill(g);
            if (phase === 'burn') {
                const fl = w.painter();
                const ign = Math.min(1, s / 0.4), f0 = top() + RH * P, alt = y, xb = rx() + sh;
                const floor = w.y0 + (g0 - 2) * P;
                const L = Math.max(3, flameLen() * ign + Math.sin(w.t * 23) * 1.2);
                const fr = Math.floor(w.t * 30);
                const SRC = [4, 7, 10], WID = [1, 0.75, 1];
                for (let r = 0; r < L; r++) {
                    const yy = f0 + r * P;
                    if (yy + P > floor)
                        break;
                    const v = r / L;
                    const hw0 = (2.1 + r * 0.16) * (v > 0.6 ? 1 - ((v - 0.6) / 0.4) * 0.6 : 1) * (0.6 + 0.4 * ign) + Math.sin(w.t * 29 + r * 1.3) * 0.3;
                    for (let c = Math.floor(4 - hw0) - 1; c <= Math.ceil(10 + hw0) + 1; c++) {
                        let d = 9;
                        for (let j = 0; j < 3; j++)
                            d = Math.min(d, Math.abs(c - SRC[j]) / (hw0 * WID[j]));
                        if (d > 1)
                            continue;
                        const hs = h2(r * 31 + c, fr);
                        if (v > 0.45 && hs < (v - 0.45) * 1.5)
                            continue;
                        if (d > 0.8 && hs < 0.35)
                            continue;
                        const diamond = v < 0.7 && r % 4 === 2 && d < 0.3;
                        const col = (d < 0.35 && v < 0.3) || diamond ? I.core : d < 0.6 && v < 0.6 ? I.hot : d < 0.85 ? I.flame : I.edge;
                        fl.dot(col, xb + (c + 0.5) * P, yy + P / 2, (P - w.gap) * (v > 0.6 ? Math.max(0.4, 1 - (v - 0.6) * 1.4) : 1));
                    }
                }
                if (alt < 14 * P) {
                    const jl = Math.min(11, s * 16) * ign * (1 - alt / (14 * P));
                    for (const side of [-1, 1])
                        for (const row of [g0 - 2, g0 - 1])
                            for (let k = 0; k < jl; k++) {
                                const v = k / Math.max(1, jl);
                                if (h2(k * 7 + row + side * 101, fr) < v * 0.7)
                                    continue;
                                fl.cell(v < 0.25 ? I.hot : v < 0.6 ? I.flame : I.edge, (side < 0 ? r0 + 5 : r0 + 9) + side * k, row, 1 - v * 0.5);
                            }
                }
                fl.fill(g);
            }
        },
        poke() {
            if (phase === 'pad')
                go('count');
        },
        status() {
            const s = since();
            if (phase === 'count')
                return `T-${Math.max(1, Math.ceil(K('countdown') - s))}`;
            if (phase === 'burn')
                return `Liftoff +${Math.floor(s)}s`;
            if (phase === 'gone' || phase === 'rise')
                return `${launches} launched · next one rising`;
            return launches ? `${launches} launched · ready on the pad` : 'Ready on the pad';
        },
    };
};

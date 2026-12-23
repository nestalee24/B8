// Made with MetalForge — https://metalforge.xyz (free edition). Please keep this credit, or link back to MetalForge from your site.
function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
export function createStage(host, back, front, o) {
    let C = { ...o.palette };
    let K = { ...o.knobs };
    const P = o.cell ?? 8;
    const GAP = o.gap ?? 1.5;
    const rnd = mulberry32(o.seed ?? 7);
    const bctx = back.getContext('2d');
    const fctx = front.getContext('2d');
    let W = 0, H = 0, k = 1, cols = 0, rows = 0, x0 = 0, y0 = 0, t = 0;
    let solid = new Uint8Array(0);
    let maskFn = null;
    const ptr = { x: 0, y: 0, vx: 0, vy: 0, in: false };
    const R = (v) => Math.round(v * k) / k;
    const world = {
        get W() { return W; },
        get H() { return H; },
        P,
        gap: GAP,
        get cols() { return cols; },
        get rows() { return rows; },
        get x0() { return x0; },
        get y0() { return y0; },
        get t() { return t; },
        get k() { return k; },
        get C() { return C; },
        get K() { return K; },
        ptr,
        rnd,
        idx: (cx, cy) => cy * cols + cx,
        cellX: (x) => Math.floor((x - x0) / P),
        cellY: (y) => Math.floor((y - y0) / P),
        cx: (cx) => x0 + (cx + 0.5) * P,
        cy: (cy) => y0 + (cy + 0.5) * P,
        inside: (cx, cy) => cx >= 0 && cy >= 0 && cx < cols && cy < rows,
        solidAt: (cx, cy) => cx >= 0 && cy >= 0 && cx < cols && cy < rows && solid[cy * cols + cx] === 1,
        cell(path, cx, cy, scale = 1, dx = 0, dy = 0) {
            const s = (P - GAP) * scale;
            const x = x0 + cx * P + GAP / 2 + (P - GAP - s) / 2 + dx;
            const y = y0 + cy * P + GAP / 2 + (P - GAP - s) / 2 + dy;
            const xa = R(x), ya = R(y);
            path.rect(xa, ya, Math.max(1 / k, R(x + s) - xa), Math.max(1 / k, R(y + s) - ya));
        },
        dot(path, x, y, s) {
            const xa = R(x - s / 2), ya = R(y - s / 2);
            path.rect(xa, ya, Math.max(1 / k, R(x + s / 2) - xa), Math.max(1 / k, R(y + s / 2) - ya));
        },
        painter: () => {
            throw new Error('painter not ready');
        },
    };
    function painter() {
        const bins = new Map();
        const at = (ink) => {
            let b = bins.get(ink);
            if (!b)
                bins.set(ink, (b = { paths: [new Path2D()], n: 0 }));
            if (b.n >= 600) {
                b.paths.push(new Path2D());
                b.n = 0;
            }
            b.n++;
            return b.paths[b.paths.length - 1];
        };
        const colour = (ink) => ink[0] === '#'
            ? ink
            : ink === 'ink' ? C.ink : ink === 'blue' ? C.blue : ink === 'light' ? C.field : ink === 'accent' ? C.accent : ink === 'page' ? C.page : C.muted;
        const pt = {
            cell: (ink, cx, cy, scale = 1) => world.cell(at(ink), cx, cy, scale),
            dot: (ink, x, y, sz) => world.dot(at(ink), x, y, sz),
            px(ink, x, y, scale = 1) {
                const s = (P - GAP) * scale;
                world.dot(at(ink), x + P / 2, y + P / 2, s);
            },
            fill(g, order = ['page', 'light', 'blue', 'muted', 'accent', 'ink']) {
                const named = new Set(order);
                for (const ink of [...order, ...[...bins.keys()].filter((i) => !named.has(i))]) {
                    const b = bins.get(ink);
                    if (!b)
                        continue;
                    g.fillStyle = colour(ink);
                    for (const p of b.paths)
                        g.fill(p);
                }
            },
        };
        return pt;
    }
    let fx = null;
    world.painter = painter;
    function applyMask() {
        solid = maskFn && cols ? maskFn(cols, rows, P, x0, y0) : new Uint8Array(cols * rows);
    }
    function resize() {
        const r = host.getBoundingClientRect();
        const cw = host.clientWidth || r.width;
        const ch = host.clientHeight || r.height;
        const zoom = cw ? r.width / cw : 1;
        k = (window.devicePixelRatio || 1) * zoom;
        const changed = cw !== W || ch !== H;
        W = cw;
        H = ch;
        for (const c of [back, front]) {
            c.width = Math.max(1, Math.round(W * k));
            c.height = Math.max(1, Math.round(H * k));
            c.style.width = W + 'px';
            c.style.height = H + 'px';
        }
        if (changed) {
            cols = Math.ceil(W / P) + 1;
            rows = Math.ceil(H / P) + 1;
            x0 = Math.round((W - cols * P) / 2);
            y0 = Math.round((H - rows * P) / 2);
            applyMask();
            fx = o.make(world);
        }
    }
    let lastStatus;
    function render() {
        bctx.setTransform(k, 0, 0, k, 0, 0);
        bctx.clearRect(0, 0, W, H);
        fctx.setTransform(k, 0, 0, k, 0, 0);
        fctx.clearRect(0, 0, W, H);
        if (!fx)
            return;
        fx.drawBack?.(bctx);
        fx.draw(fctx);
        const s = fx.status?.() ?? null;
        if (s !== lastStatus) {
            lastStatus = s;
            o.onStatus?.(s);
        }
    }
    function tick(dt) {
        t += dt;
        ptr.vx *= Math.exp(-6 * dt);
        ptr.vy *= Math.exp(-6 * dt);
        fx?.tick(dt);
    }
    const STEP = 1 / 60;
    let acc = 0, last = 0, raf = 0, frozen = false, visible = true;
    function frame(now) {
        raf = 0;
        if (!frozen) {
            const dt = Math.min(0.05, last ? (now - last) / 1000 : STEP);
            last = now;
            acc += dt * (Number(K.speed) || 1);
            while (acc >= STEP) {
                acc -= STEP;
                tick(STEP);
            }
        }
        render();
        if (visible && !frozen && !document.hidden)
            raf = requestAnimationFrame(frame);
    }
    const start = () => {
        if (!raf && visible && !frozen && !document.hidden) {
            last = 0;
            raf = requestAnimationFrame(frame);
        }
    };
    const ro = new ResizeObserver(() => {
        resize();
        render();
    });
    ro.observe(host);
    const io = new IntersectionObserver((e) => {
        visible = e[0]?.isIntersecting ?? true;
        if (visible)
            start();
    });
    io.observe(host);
    const onVis = () => (document.hidden ? (cancelAnimationFrame(raf), (raf = 0)) : start());
    document.addEventListener('visibilitychange', onVis);
    resize();
    start();
    return {
        set(palette, knobs) {
            C = { ...palette };
            K = { ...knobs };
            if (frozen)
                render();
        },
        setMask(m) {
            maskFn = m;
            applyMask();
        },
        pointer(x, y) {
            if (x == null || y == null) {
                ptr.in = false;
                return;
            }
            if (ptr.in) {
                ptr.vx = ptr.vx * 0.6 + (x - ptr.x) * 60 * 0.4;
                ptr.vy = ptr.vy * 0.6 + (y - ptr.y) * 60 * 0.4;
            }
            ptr.x = x;
            ptr.y = y;
            ptr.in = true;
        },
        poke(x, y) {
            fx?.poke(x, y);
        },
        destroy() {
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            document.removeEventListener('visibilitychange', onVis);
        },
        debug: {
            freeze(on) {
                frozen = on;
                if (!on)
                    start();
            },
            step(s) {
                let n = Math.round(s / STEP);
                while (n-- > 0)
                    tick(STEP);
                render();
            },
            state: () => ({ t, cols, rows, status: fx?.status?.() ?? null }),
        },
    };
}

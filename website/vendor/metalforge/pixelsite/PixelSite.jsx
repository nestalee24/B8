// Made with MetalForge — https://metalforge.xyz (free edition). Please keep this credit, or link back to MetalForge from your site.
import { useEffect, useRef, useState } from 'react';
import { createStage } from './stage.js';
function makeMask(host) {
    return (cols, rows, P, x0, y0) => {
        const out = new Uint8Array(cols * rows);
        const hr = host.getBoundingClientRect();
        const sc = host.clientWidth ? hr.width / host.clientWidth : 1;
        const W = host.clientWidth, H = host.clientHeight;
        const local = (r) => ({ l: (r.left - hr.left) / sc, t: (r.top - hr.top) / sc, r: (r.right - hr.left) / sc, b: (r.bottom - hr.top) / sc });
        host.querySelectorAll('[data-solid="box"]').forEach((el) => {
            const b = local(el.getBoundingClientRect());
            if (b.r <= b.l || b.b <= b.t)
                return;
            for (let cy = 0; cy < rows; cy++) {
                const yc = y0 + (cy + 0.5) * P;
                if (yc < b.t || yc > b.b)
                    continue;
                for (let cx = 0; cx < cols; cx++) {
                    const xc = x0 + (cx + 0.5) * P;
                    if (xc >= b.l && xc <= b.r)
                        out[cy * cols + cx] = 1;
                }
            }
        });
        const words = host.querySelectorAll('[data-solid="word"]');
        if (words.length && W && H) {
            const cv = document.createElement('canvas');
            cv.width = W;
            cv.height = H;
            const g = cv.getContext('2d', { willReadFrequently: true });
            words.forEach((el) => {
                const cs = getComputedStyle(el);
                g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
                g.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
                g.fillStyle = '#000';
                const m = g.measureText(el.textContent ?? '');
                const b = local(el.getBoundingClientRect());
                const asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
                g.fillText(el.textContent ?? '', b.l, b.t + (b.b - b.t - (asc + desc)) / 2 + asc);
            });
            const img = g.getImageData(0, 0, W, H).data;
            for (let cy = 0; cy < rows; cy++)
                for (let cx = 0; cx < cols; cx++) {
                    const x = Math.round(x0 + (cx + 0.5) * P), y = Math.round(y0 + (cy + 0.5) * P);
                    if (x >= 0 && y >= 0 && x < W && y < H && img[(y * W + x) * 4 + 3] > 110)
                        out[cy * cols + cx] = 1;
                }
        }
        return out;
    };
}
export default function PixelSite({ make, palette, knobs, className, height, children, chip, onDebug, }) {
    const host = useRef(null);
    const back = useRef(null);
    const front = useRef(null);
    const stage = useRef(null);
    const [status, setStatus] = useState(null);
    const live = useRef({ palette, knobs });
    live.current = { palette, knobs };
    const cell = Number(knobs.cell) || 8, gap = Number(knobs.gap) || 0;
    useEffect(() => {
        const h = host.current;
        const s = createStage(h, back.current, front.current, { palette: live.current.palette, knobs: live.current.knobs, make, cell, gap, onStatus: setStatus });
        stage.current = s;
        const mask = makeMask(h);
        s.setMask(mask);
        document.fonts?.ready.then(() => s.setMask(mask));
        const ro = new ResizeObserver(() => s.setMask(mask));
        ro.observe(h);
        onDebug?.({ ...s.debug, poke: s.poke, pointer: s.pointer });
        return () => {
            onDebug?.(null);
            ro.disconnect();
            s.destroy();
        };
    }, [make, cell, gap]);
    useEffect(() => stage.current?.set(palette, knobs), [palette, knobs]);
    const local = (ev) => {
        const h = host.current;
        const r = h.getBoundingClientRect();
        const sc = h.clientWidth ? r.width / h.clientWidth : 1;
        return [(ev.clientX - r.left) / sc, (ev.clientY - r.top) / sc];
    };
    const vars = {
        '--page': palette.page,
        '--ink': palette.ink,
        '--muted': palette.muted,
        '--line': palette.line,
        '--button': palette.button,
        '--button-ink': palette.buttonInk,
        '--accent': palette.accent,
        height: height ?? '100svh',
    };
    return (<div ref={host} className={'pxs ' + className} style={vars} onPointerMove={(ev) => stage.current?.pointer(...local(ev))} onPointerDown={(ev) => stage.current?.pointer(...local(ev))} onPointerLeave={(ev) => ev.pointerType === 'mouse' && stage.current?.pointer(null, null)} onClick={(ev) => {
            const a = ev.target.closest('a,button');
            if (a) {
                if (a.getAttribute('href') === '#')
                    ev.preventDefault();
                return;
            }
            stage.current?.poke(...local(ev));
        }}>
      <canvas ref={back} className="pxs-canvas"/>
      {children}
      <canvas ref={front} className="pxs-canvas pxs-front"/>
      {chip?.(status)}
    </div>);
}

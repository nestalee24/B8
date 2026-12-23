// Made with MetalForge — https://metalforge.xyz (free edition). Please keep this credit, or link back to MetalForge from your site.
const CSS = `
.pxs {
  position: relative; width: 100%; overflow: hidden; background: var(--page); color: var(--ink);
  font-family: var(--pxs-sans, 'Inter Tight', ui-sans-serif, system-ui, sans-serif); user-select: none; touch-action: pan-y;
  container: pxs / inline-size; -webkit-font-smoothing: antialiased; box-sizing: border-box;
}
.pxs *, .pxs *::before, .pxs *::after { box-sizing: border-box; }
.pxs-canvas { position: absolute; left: 0; top: 0; display: block; pointer-events: none; }
.pxs-front { z-index: 2; }
.pxs-nav {
  position: absolute; z-index: 3; left: 0; right: 0; top: 0; height: 64px; display: flex; align-items: center;
  justify-content: space-between; padding: 0 clamp(16px, 3vw, 36px); color: var(--ink);
}
.pxs-brand { display: inline-flex; align-items: center; gap: 9px; color: inherit; text-decoration: none; font-weight: 600; font-size: 16px; letter-spacing: -0.02em; }
.pxs-links { display: flex; align-items: center; gap: clamp(14px, 2.2vw, 30px); font-size: 13px; }
.pxs-links a:not(.pxs-cta) { color: var(--muted); text-decoration: none; font-weight: 500; }
.pxs-links a:not(.pxs-cta):hover { color: var(--ink); }
.pxs-cta, .pxs-primary, .pxs-ghost {
  display: inline-flex; align-items: center; justify-content: center; text-decoration: none; cursor: pointer; font: inherit; white-space: nowrap;
}
.pxs-cta { height: 32px; padding: 0 14px; border-radius: 8px; border: 0; background: var(--button); color: var(--button-ink); font-size: 13px; font-weight: 500; }
.pxs-hero { position: absolute; z-index: 1; }
.pxs-h1 { margin: 0; font-weight: 700; line-height: 0.96; letter-spacing: -0.05em; color: var(--ink); }
.pxs-line { display: block; }
.pxs-kicker { margin: 0 0 14px; font-family: var(--pxs-mono, 'Geist Mono', ui-monospace, monospace); font-size: 11px; letter-spacing: 0.12em; color: var(--muted); }
.pxs-sub { margin: 18px 0 0; max-width: 30em; font-size: clamp(14px, 1.05vw, 16px); line-height: 1.5; color: var(--muted); }
.pxs-ctas { margin-top: 24px; display: flex; gap: 10px; flex-wrap: wrap; }
.pxs-primary, .pxs-ghost { height: 40px; padding: 0 18px; border-radius: 9px; font-size: 14px; font-weight: 500; letter-spacing: -0.01em; }
.pxs-primary { border: 0; background: var(--button); color: var(--button-ink); }
.pxs-ghost { border: 1px solid var(--line); background: var(--page); color: var(--ink); }
.pxs-primary:active, .pxs-ghost:active, .pxs-cta:active { transform: scale(0.97); }
.pxs-chip {
  position: absolute; z-index: 3; display: inline-flex; align-items: center; gap: 7px; height: 28px; padding: 0 11px;
  border-radius: 999px; background: var(--page); border: 1px solid var(--line); color: var(--ink); font-size: 12px; font-weight: 500;
  white-space: nowrap; pointer-events: none; box-shadow: 0 6px 16px -10px rgba(0,0,0,.25);
}
.pxs-dot { width: 7px; height: 7px; border-radius: 1px; background: var(--accent); }
.pxs-hint { font-family: var(--pxs-mono, 'Geist Mono', ui-monospace, monospace); font-size: 10.5px; color: var(--muted); font-weight: 400; }

.pxs-liftoff .pxs-hero { left: clamp(20px, 6vw, 110px); top: 50%; transform: translateY(-58%); max-width: 600px; }
.pxs-liftoff .pxs-h1 { font-size: clamp(48px, 6.6vw, 112px); }
.pxs-liftoff .pxs-chip { left: 70%; transform: translateX(-30%); top: 76px; }
@container pxs (max-width: 640px) {
  .pxs-liftoff .pxs-hero { top: 74px; transform: none; right: 20px; }
  .pxs-liftoff .pxs-h1 { font-size: 40px; }
  .pxs-liftoff .pxs-sub, .pxs-liftoff .pxs-ghost { display: none; }
  .pxs-liftoff .pxs-ctas { margin-top: 14px; }
  .pxs-liftoff .pxs-chip { left: 16px; transform: none; top: auto; bottom: 34px; }
  .pxs-links a:not(.pxs-cta) { display: none; }
}

.pxs-minnow .pxs-hero { left: 50%; top: 11%; transform: translateX(-50%); width: min(92%, 900px); text-align: center; display: flex; flex-direction: column; align-items: center; }
.pxs-minnow .pxs-h1 { font-size: clamp(44px, 5.6vw, 96px); }
.pxs-minnow .pxs-sub { margin-top: 14px; }
.pxs-minnow .pxs-ctas { justify-content: center; margin-top: 18px; }
.pxs-minnow .pxs-chip { right: clamp(16px, 3vw, 36px); bottom: 22px; }
@container pxs (max-width: 640px) {
  .pxs-minnow .pxs-h1 { font-size: 40px; }
}
`;
export function ensureStyle() {
    if (typeof document === 'undefined' || document.querySelector('style[data-pxs]'))
        return;
    const el = document.createElement('style');
    el.setAttribute('data-pxs', '');
    el.textContent = CSS;
    document.head.appendChild(el);
}

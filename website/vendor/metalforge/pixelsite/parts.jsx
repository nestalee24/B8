// Made with MetalForge — https://metalforge.xyz (free edition). Please keep this credit, or link back to MetalForge from your site.
import { useInsertionEffect, useMemo } from 'react';
import { useMode } from './mode.js';
import { fullSettings, knobsOf, paletteOf } from './settings.js';
import { ensureStyle } from './style.js';
const label = (l) => (typeof l === 'string' ? l : l.label);
const href = (l) => (typeof l === 'string' ? '#' : l.href);
export function Words({ lines }) {
    return (<>
      {lines.map((line, i) => {
            const words = line.split(/\s+/).filter(Boolean);
            return (<span className="pxs-line" key={i}>
            {words.map((wd, j) => (<span key={j}>
                <span data-solid="word">{wd}</span>
                {j < words.length - 1 ? ' ' : ''}
              </span>))}
          </span>);
        })}
    </>);
}
function Mark({ rows, c = 2.4 }) {
    return (<svg width={rows[0].length * c} height={rows.length * c} aria-hidden>
      {rows.flatMap((r, y) => [...r].map((ch, x) => (ch === 'k' ? <rect key={x + ':' + y} x={x * c + 0.25} y={y * c + 0.25} width={c - 0.5} height={c - 0.5} fill="currentColor"/> : null)))}
    </svg>);
}
export function Nav({ mark, brand, links, cta }) {
    return (<header className="pxs-nav">
      <a className="pxs-brand" href={href(brand)}>
        <Mark rows={mark}/>
        <span>{label(brand)}</span>
      </a>
      <nav className="pxs-links">
        {links.map((l) => (<a key={label(l)} href={href(l)}>
            {label(l)}
          </a>))}
        <a className="pxs-cta" href={href(cta)} data-solid="box">
          {label(cta)}
        </a>
      </nav>
    </header>);
}
export function Keys({ primary, secondary }) {
    return (<div className="pxs-ctas">
      <a className="pxs-primary" href={href(primary)} data-solid="box">
        {label(primary)}
      </a>
      {secondary && (<a className="pxs-ghost" href={href(secondary)} data-solid="box">
          {label(secondary)}
        </a>)}
    </div>);
}
export const Chip = ({ text, hint }) => (<div className="pxs-chip">
    <span className="pxs-dot"/>
    <span>{text}</span>
    <span className="pxs-hint">{hint}</span>
  </div>);
export function useSite(site, props) {
    useInsertionEffect(ensureStyle, []);
    const key = JSON.stringify(props);
    const v = useMemo(() => fullSettings(site, props), [site, key]);
    const mode = useMode(v.appearance);
    const palette = useMemo(() => paletteOf(site, v, mode), [site, v, mode]);
    const knobs = useMemo(() => knobsOf(site, v), [site, v]);
    return { v, mode, palette, knobs };
}

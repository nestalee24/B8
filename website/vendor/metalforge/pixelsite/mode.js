// Made with MetalForge — https://metalforge.xyz (free edition). Please keep this credit, or link back to MetalForge from your site.
import { useEffect, useState } from 'react';
function pageMode() {
    const cs = getComputedStyle(document.documentElement).colorScheme;
    if (cs === 'dark' || cs === 'light')
        return cs;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
export function useMode(appearance) {
    const pinned = appearance === 'light' || appearance === 'dark' ? appearance : null;
    const [mode, setMode] = useState(pinned ?? 'light');
    useEffect(() => {
        if (pinned) {
            setMode(pinned);
            return;
        }
        const read = () => setMode(pageMode());
        read();
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        mq.addEventListener('change', read);
        const mo = new MutationObserver(read);
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
        return () => {
            mq.removeEventListener('change', read);
            mo.disconnect();
        };
    }, [pinned]);
    return mode;
}

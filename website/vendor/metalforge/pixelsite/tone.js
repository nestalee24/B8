// Made with MetalForge — https://metalforge.xyz (free edition). Please keep this credit, or link back to MetalForge from your site.
export const rgb = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
export const mix = (a, b, t) => {
    const A = rgb(a), Z = rgb(b);
    return ('#' + A.map((v, i) => Math.round(v + (Z[i] - v) * t).toString(16).padStart(2, '0')).join(''));
};
export const lum = (s) => {
    const [r, g, b] = rgb(s);
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};
export const h2 = (a, b) => {
    let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

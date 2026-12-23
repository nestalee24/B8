// Made with MetalForge — https://metalforge.xyz (free edition). Please keep this credit, or link back to MetalForge from your site.
// B8 adaptation of Liftoff: same pixel rocket and air, without the built-in nav, in B8 colors.
import PixelSite from './pixelsite/PixelSite.jsx';
import { Chip, Keys, Words, useSite } from './pixelsite/parts.jsx';
import { rocket } from './pixelsite/rocket.js';

export function B8Launch({ words, height, ...settings }) {
  const { palette, knobs } = useSite('liftoff', settings);
  const W = words;
  return (
    <PixelSite
      make={rocket}
      palette={palette}
      knobs={knobs}
      height={height}
      className="pxs-liftoff b8-launch"
      chip={knobs.chip === false ? undefined : (s) => <Chip text={s ?? W.waiting} hint={W.hint} />}
    >
      <div className="pxs-hero">
        <p className="pxs-kicker" data-solid="box">{W.kicker}</p>
        <h2 className="pxs-h1">
          <Words lines={W.title} />
        </h2>
        <p className="pxs-sub" data-solid="box">{W.text}</p>
        <Keys primary={W.primary} secondary={W.secondary} />
      </div>
    </PixelSite>
  );
}

export default B8Launch;

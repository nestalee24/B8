// Made with MetalForge — https://metalforge.xyz (free edition). Please keep this credit, or link back to MetalForge from your site.
import PixelSite from './PixelSite.jsx';
import { Chip, Keys, Nav, Words, useSite } from './parts.jsx';
import { rocket } from './rocket.js';
export const LIFTOFF_WORDS = {
    brand: 'liftoff',
    links: ['Deploys', 'Previews', 'Changelog', 'Log in'],
    cta: 'Deploy now',
    kicker: 'DEPLOYS IN ONE CLICK',
    title: ['Ship it like', 'you mean it.'],
    text: 'Push your branch and Liftoff builds it, checks it and sends it to production, with a way back if anything shakes.',
    primary: 'Start shipping',
    secondary: 'Read the docs',
    waiting: 'Ready on the pad',
    hint: 'click to launch',
};
export function Liftoff({ words, height, className, onDebug, ...settings }) {
    const { palette, knobs } = useSite('liftoff', settings);
    const W = { ...LIFTOFF_WORDS, ...words };
    return (<PixelSite make={rocket} palette={palette} knobs={knobs} height={height} onDebug={onDebug} className={'pxs-liftoff' + (className ? ' ' + className : '')} chip={knobs.chip === false ? undefined : (s) => <Chip text={s ?? W.waiting} hint={W.hint}/>}>
      <Nav mark={['..k..', '.kkk.', '.kkk.', 'kkkkk', 'k...k']} brand={W.brand} links={W.links} cta={W.cta}/>
      <main className="pxs-hero">
        <p className="pxs-kicker" data-solid="box">
          {W.kicker}
        </p>
        <h1 className="pxs-h1">
          <Words lines={W.title}/>
        </h1>
        <p className="pxs-sub" data-solid="box">
          {W.text}
        </p>
        <Keys primary={W.primary} secondary={W.secondary}/>
      </main>
    </PixelSite>);
}
export default Liftoff;

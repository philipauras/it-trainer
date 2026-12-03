#!/usr/bin/env node
// Stil (Philip, 03.12.2026, Entwurf „B · Index-Ecke“ in /workspace/entwuerfe/schriftwahl-din): Name kleingeschrieben in
// Inter Tight SemiBold (neutrale Grotesk, gleich dicke Striche), Weiß unten links wie Arbels Werkliste. Gleiche Schriftgröße
// in allen drei Apps (bim/nw/it): 154 px = 30 % der Kante, Laufweite −0,03 em. Barlow (DIN-artig) bleibt Schrift in der App.
// Schrift: /workspace/werkzeuge/schriften/InterTight-SemiBold-latin.woff (npm @fontsource/inter-tight, OFL).
// Früher (bis 1.8.x): „IT“ in Barlow Semi Condensed:
// Erzeugt die App-Icons: nur „IT“ in Weiß, Schnitt SemiBold (Philip 02.12.2026: Black war zu fett, „drei Stufen dünner“), unten links auf einfarbigem Petrol (Philip, 02.12.2026:
// Entwurf „C · Petrol Ecke“, /workspace/entwuerfe/it-trainer-icon/schrift-it). Stil wie Omer Arbel (PF DIN Text ist
// kostenpflichtig → Barlow Semi Condensed, freie DIN-Verwandte). Gleicher Stil im bim-trainer („BIM“).
// Verlauf: Rauchglas-Linse → Ellipsen-Kugel gelb-lila (1.7.x) → Schrift „IT“ (1.8.0).
// Die Buchstaben werden als Pfade ins SVG geschrieben → das Icon braucht keine installierte Schrift.
// Werkzeuge liegen dauerhaft außerhalb des Projekts in /workspace/werkzeuge (resvg, opentype, schriften):
//   RESVG_ORDNER=/workspace/werkzeuge/resvg node werkzeuge/icons-erzeugen.mjs
// Fehlen sie: (cd /workspace/werkzeuge/opentype && npm init -y && npm i opentype.js@1.3.4); Schrift aus github.com/google/fonts (ofl/barlowsemicondensed).
// Dateien in icons/:
//   icon.svg, icon-192/-512.png, icon-32.png, icon-180.png   volle Fläche, „IT“ unten links (Favicon, iPhone)
//   icon-maskable-512.png                                     Android: „IT“ kleiner und mittig im sicheren Kreis (80 % Durchmesser)
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ZIEL = join(dirname(fileURLToPath(import.meta.url)), '..', 'icons');
const WERKZEUGE = process.env.WERKZEUGE_ORDNER || '/workspace/werkzeuge';
const ordner = process.env.RESVG_ORDNER;
if (!ordner) { console.error('✗ RESVG_ORDNER fehlt (siehe Kopf dieser Datei)'); process.exit(1); }
const opentype = createRequire(join(WERKZEUGE, 'opentype', 'package.json'))('opentype.js');
const { Resvg } = createRequire(join(ordner, 'package.json'))('@resvg/resvg-js');
const schrift = opentype.loadSync(join(WERKZEUGE, 'schriften', 'InterTight-SemiBold-latin.woff'));

const TEXT = 'it';
const HINTERGRUND = '#0b6e8a';   // Petrol = Akzentfarbe der App (config.json, hell)
const HOEHE = 154;               // Schriftgröße
//               // Versalhöhe auf der 512er-Fläche
const LAUF = -4.6;                 // Buchstaben enger zusammen, damit „IT“ als ein Zeichen wirkt
const RAND = 56;                 // Abstand unten links

// Text als Pfad; lage 'ecke' = unten links mit RAND, 'mitte' = zentriert (für maskable)
function svgText({ hoehe = HOEHE, lage = 'ecke' } = {}) {
  const groesse = hoehe;
  const setzen = (dx, dy) => {
    const p = new opentype.Path(); let x = 0;
    for (const z of TEXT) { const g = schrift.charToGlyph(z); p.extend(g.getPath(x + dx, dy, groesse)); x += g.advanceWidth * groesse / schrift.unitsPerEm + LAUF; }
    return p;
  };
  const b = setzen(0, 0).getBoundingBox();
  const [dx, dy] = lage === 'mitte' ? [256 - (b.x1 + b.x2) / 2, 256 - (b.y1 + b.y2) / 2] : [RAND - b.x1, 512 - RAND - b.y2];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">\n<rect width="512" height="512" fill="${HINTERGRUND}"/>`
    + `<path fill="#fff" d="${setzen(dx, dy).toPathData(1)}"/>\n</svg>\n`;
}

writeFileSync(join(ZIEL, 'icon.svg'), svgText());
const png = (svg, groesse, datei) => writeFileSync(join(ZIEL, datei), new Resvg(svg, { fitTo: { mode: 'width', value: groesse } }).render().asPng());
png(svgText(), 192, 'icon-192.png');
png(svgText(), 512, 'icon-512.png');
png(svgText(), 32, 'icon-32.png');
png(svgText({ hoehe: 154, lage: 'mitte' }), 512, 'icon-maskable-512.png');
png(svgText(), 180, 'icon-180.png');
console.log('✓ Icons erzeugt in icons/');

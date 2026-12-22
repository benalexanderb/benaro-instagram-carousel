'use strict';
const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');
  const W = 1080, H = 1350;
  const TODAY = '2026-12-22';
  const OUT = path.join(__dirname, 'output', `carousel_${TODAY}`, 'slides');
  fs.mkdirSync(OUT, { recursive: true });

  const fontDir = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400, 500, 600, 700, 800].flatMap(w => [
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-${w}-normal.woff`)) },
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-ext-${w}-normal.woff`)) },
  ]);
  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'skills/instagram-carousel-skill/templates/benaro-logo.jpg')).toString('base64');

  const C = { bg: '#001F61', text: '#FFFFFF', soft: '#E5E7EB', muted: '#9CA3AF', card: 'rgba(255,255,255,0.1)', green: '#10B981', red: '#EF4444' };
  const h = (type, props, ...ch) => ({ type, props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch } });
  const F = 'Outfit';
  const txt = (t, size, weight, color, extra = {}) => h('span', { style: { display: 'flex', fontSize: `${size}px`, fontWeight: weight, color, fontFamily: F, lineHeight: '1.15', ...extra } }, t);

  const topBar = () => h('div', { style: { display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' } },
    h('img', { src: logoB64, width: 120, height: 120, style: { borderRadius: '12px', objectFit: 'cover' } }));
  const badge = t => h('div', { style: { display: 'flex', marginBottom: '14px' } },
    h('span', { style: { display: 'flex', fontSize: '20px', fontWeight: 700, letterSpacing: '3px', color: C.text, backgroundColor: C.card, padding: '10px 22px', borderRadius: '12px', fontFamily: F } }, t));
  const headline = (t, size = 60) => txt(t, size, 800, C.text, { letterSpacing: '-1.5px', marginBottom: '8px', lineHeight: '1.08' });
  const subline = t => txt(t, 28, 500, C.muted, { lineHeight: '1.5', marginTop: '8px' });
  const key = (t, accent = C.green) => h('div', { style: { display: 'flex', alignItems: 'center', gap: '14px', backgroundColor: C.card, borderRadius: '16px', padding: '22px 28px', marginTop: '20px' } },
    h('div', { style: { display: 'flex', width: '6px', height: '44px', backgroundColor: accent, borderRadius: '3px' } }),
    txt(t, 26, 600, C.text, { lineHeight: '1.4', flex: 1 }));
  const handle = () => h('div', { style: { display: 'flex', marginTop: '12px' } }, txt('@benarofinanzen', 24, 500, C.muted));
  const root = ch => h('div', { style: { display: 'flex', flexDirection: 'column', width: W, height: H, padding: '60px 70px', backgroundColor: C.bg, fontFamily: F } }, ...ch);
  const middle = (...ch) => h('div', { style: { display: 'flex', flex: 1, flexDirection: 'column', justifyContent: 'center', gap: '18px' } }, ...ch);

  // Bar-Zeile: Label, Balken (Anteil 0-1), Wert
  const bar = (label, value, frac, color, big = false) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
    h('div', { style: { display: 'flex', justifyContent: 'space-between' } },
      txt(label, 26, 600, C.soft), txt(value, big ? 40 : 32, 800, color)),
    h('div', { style: { display: 'flex', width: '100%', height: big ? '56px' : '44px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '12px' } },
      h('div', { style: { display: 'flex', width: `${Math.round(frac * 100)}%`, height: '100%', backgroundColor: color, borderRadius: '12px' } })));
  const statCard = (big, small, color) => h('div', { style: { display: 'flex', flex: 1, flexDirection: 'column', gap: '8px', backgroundColor: C.card, borderRadius: '20px', padding: '26px 24px', border: `2px solid ${color}` } },
    txt(big, 44, 800, color), txt(small, 22, 500, C.soft, { lineHeight: '1.3' }));


  const yearCard = (calc, res, color) => h('div', { style: { display: 'flex', flex: 1, flexDirection: 'column', alignItems: 'center', gap: '8px', backgroundColor: C.card, borderRadius: '20px', padding: '28px 16px', border: `2px solid ${color}` } },
    txt(calc, 30, 600, C.soft), txt(res, 52, 800, color), txt('Jahre', 22, 500, C.muted));

  // 1 HOOK
  const s1 = root([topBar(), badge('DIESE RECHNUNG SOLLTE JEDER KENNEN'),
    txt('In wie vielen Jahren verdoppelt sich dein Geld?', 72, 800, C.text, { letterSpacing: '-2px', lineHeight: '1.05' }),
    middle(
      h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '20px' } },
        txt('72', 150, 800, C.green), txt('÷', 100, 600, C.muted), txt('Rendite', 64, 700, C.text)),
      txt('Eine Formel. Im Kopf rechenbar.', 30, 500, C.muted, { justifyContent: 'center' })),
    key('Die 72er-Regel zeigt dir in 5 Sekunden, wie lange du wartest.'), handle()]);

  // 2 FORMEL
  const s2 = root([topBar(), badge('SO FUNKTIONIERT\'S'),
    headline('72 geteilt durch die Rendite = Jahre bis zur Verdopplung', 54),
    subline('Eine Faustformel, kein exakter Wert.'),
    middle(
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px' } },
        yearCard('72 ÷ 2 %', '36', C.muted), yearCard('72 ÷ 6 %', '12', C.green), yearCard('72 ÷ 8 %', '9', C.green))),
    key('Je höher die Rendite, desto schneller verdoppelt sich dein Geld.'), handle()]);

  // 3 BALKEN
  const s3 = root([topBar(), badge('DER VERGLEICH'),
    headline('Jahre bis zur Verdopplung', 60),
    subline('Nach der 72er-Regel, gerundet.'),
    middle(
      bar('1 % Rendite', '72 Jahre', 1, C.red),
      bar('2 % Rendite', '36 Jahre', 0.5, C.red),
      bar('4 % Rendite', '18 Jahre', 0.25, C.muted),
      bar('6 % Rendite', '12 Jahre', 12 / 72, C.green),
      bar('8 % Rendite', '9 Jahre', 9 / 72, C.green)),
    key('Von 1 % auf 6 % verkürzt sich die Wartezeit von 72 auf 12 Jahre.'), handle()]);

  // 4 TREPPE 10.000 EUR bei 6 %
  const stair = (label, val, hgt, color) => h('div', { style: { display: 'flex', flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: '10px' } },
    txt(val, 30, 800, color), h('div', { style: { display: 'flex', width: '100%', height: `${hgt}px`, backgroundColor: color, borderRadius: '14px' } }), txt(label, 24, 600, C.soft));
  const s4 = root([topBar(), badge('DAS BEISPIEL'),
    headline('10.000 € bei 6 % Rendite', 62),
    subline('Alle 12 Jahre verdoppelt sich der Betrag.'),
    middle(
      h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '16px', height: '560px' } },
        stair('heute', '10.000 €', 70, C.muted), stair('nach 12 J.', '20.000 €', 140, C.green), stair('nach 24 J.', '40.000 €', 280, C.green), stair('nach 36 J.', '80.000 €', 520, C.green))),
    key('Die zweite Verdopplung bringt mehr als die erste.'), handle()]);

  // 5 INFLATION RUECKWAERTS
  const s5 = root([topBar(), badge('DIE REGEL FUNKTIONIERT AUCH RÜCKWÄRTS'),
    headline('So schnell halbiert Inflation deine Kaufkraft', 56),
    subline('72 geteilt durch die Inflationsrate.'),
    middle(
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px' } },
        yearCard('72 ÷ 2 %', '36', C.muted), yearCard('72 ÷ 3 %', '24', C.red), yearCard('72 ÷ 4 %', '18', C.red)),
      txt('Beispiel: 1.000 € haben bei 3 % Inflation nach 24 Jahren nur noch die Kaufkraft von 500 €.', 28, 500, C.soft, { lineHeight: '1.4' })),
    key('Geld ohne Rendite verliert still an Wert.', C.red), handle()]);

  // 6 GEBUEHREN
  const s6 = root([topBar(), badge('DER KOSTEN-CHECK'),
    headline('1 % weniger Rendite kostet dich 2 Jahre', 58),
    subline('Zum Beispiel durch hohe Fondskosten.'),
    middle(
      bar('7 % Rendite', '10 Jahre', 10 / 12, C.green, true),
      bar('6 % Rendite', '12 Jahre', 1, C.red, true)),
    key('Schon ein Prozentpunkt verschiebt deine Verdopplung spürbar.', C.red), handle()]);

  // 7 CTA
  const s7 = root([topBar(), badge('DEIN NÄCHSTER SCHRITT'),
    middle(
      txt('Mit welcher Rendite rechnest du? Teile deine Verdopplungszeit.', 58, 800, C.text, { letterSpacing: '-1.5px', textAlign: 'center', justifyContent: 'center' }),
      txt('Schreib es in die Kommentare', 28, 500, C.muted, { justifyContent: 'center' }),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '14px', justifyContent: 'center', marginTop: '8px' } },
        ...['72 ÷ 4 = 18', '72 ÷ 6 = 12', '72 ÷ 8 = 9'].map(t => h('div', { style: { display: 'flex', backgroundColor: C.card, borderRadius: '50px', padding: '14px 26px' } }, txt(t, 26, 700, C.green)))),
      h('div', { style: { display: 'flex', justifyContent: 'center', marginTop: '16px' } },
        h('div', { style: { display: 'flex', backgroundColor: C.green, borderRadius: '50px', padding: '14px 32px' } }, txt('Speichern nicht vergessen', 26, 700, '#001F61')))),
    h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' } },
      txt('Folge uns für mehr Finanzwissen:', 26, 600, C.muted), txt('@benarofinanzen', 28, 700, C.text))]);

  const slides = [s1, s2, s3, s4, s5, s6, s7];
  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
    fs.writeFileSync(path.join(OUT, `slide-${String(i + 1).padStart(2, '0')}.png`), png);
    console.log(`Slide ${i + 1}/${slides.length}`);
  }
}
main().catch(e => { console.error(e); process.exit(1); });

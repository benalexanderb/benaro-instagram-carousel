'use strict';
const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');
  const W = 1080, H = 1350;
  const TODAY = new Date().toISOString().slice(0, 10);
  const OUT = path.join(__dirname, 'output', `carousel_${TODAY}`, 'slides');
  fs.mkdirSync(OUT, { recursive: true });

  const fontDir = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400, 500, 600, 700, 800].flatMap(w => [
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-${w}-normal.woff`)) },
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-ext-${w}-normal.woff`)) },
  ]);
  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'skills/instagram-carousel-skill/templates/benaro-logo.jpg')).toString('base64');

  const C = { bg: '#001f60', text: '#FFFFFF', textSoft: '#E5E7EB', textMuted: '#9CA3AF', cardBg: 'rgba(255,255,255,0.1)', border: 'rgba(255,255,255,0.2)', green: '#10B981', red: '#EF4444' };
  const h = (type, props, ...ch) => ({ type, props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch } });
  const F = 'Outfit';

  const logo = () => h('img', { src: logoB64, width: 120, height: 120, style: { borderRadius: '12px', objectFit: 'cover' } });
  const topBar = (badgeText) => h('div', { style: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' } },
    h('div', { style: { display: 'flex' } },
      h('span', { style: { display: 'flex', fontSize: '22px', fontWeight: 700, letterSpacing: '3px', color: C.text, backgroundColor: C.cardBg, padding: '10px 22px', borderRadius: '12px', fontFamily: F } }, badgeText)),
    logo());
  const headline = (t, size = 64) => h('span', { style: { fontSize: `${size}px`, fontWeight: 800, color: C.text, lineHeight: '1.08', letterSpacing: '-1.5px', fontFamily: F } }, t);
  const subline = (t) => h('span', { style: { fontSize: '30px', fontWeight: 500, color: C.textMuted, lineHeight: '1.4', marginTop: '16px', fontFamily: F } }, t);
  const keyLearning = (t, accent = C.text) => h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: C.cardBg, borderRadius: '16px', padding: '22px 28px', marginTop: '24px' } },
    h('div', { style: { display: 'flex', width: '6px', minHeight: '44px', backgroundColor: accent, borderRadius: '3px' } }),
    h('span', { style: { fontSize: '30px', fontWeight: 600, color: C.text, lineHeight: '1.35', fontFamily: F } }, t));
  const handle = () => h('div', { style: { display: 'flex', marginTop: '16px' } }, h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, fontFamily: F } }, '@benarofinanzen'));
  const body = (...c) => h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', marginTop: '24px' } }, ...c);
  const root = (...c) => h('div', { style: { display: 'flex', flexDirection: 'column', width: W, height: H, padding: '60px 70px', backgroundColor: C.bg, fontFamily: F } }, ...c);
  const txt = (t, size, weight, color, extra = {}) => h('span', { style: { fontSize: `${size}px`, fontWeight: weight, color, fontFamily: F, lineHeight: '1.25', ...extra } }, t);

  // Bar-Helper (Balkendiagramm)
  const bar = (label, value, heightPx, color, valueColor = C.text) =>
    h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', flex: '1', gap: '12px' } },
      txt(value, 40, 800, valueColor),
      h('div', { style: { display: 'flex', width: '100%', height: `${heightPx}px`, backgroundColor: color, borderRadius: '16px 16px 0 0' } }),
      txt(label, 26, 600, C.textSoft, { textAlign: 'center' }));

  // 1 – Hook
  const s1 = root(
    topBar('ACHTUNG: UNSICHTBAR'),
    headline('Diese 1,3 % kosten dich 77.800 €', 76),
    subline('Modellrechnung: 300 € monatlich, 30 Jahre, 7 % Rendite vor Kosten.'),
    body(h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '40px', height: '520px', padding: '0 30px' } },
      bar('Kosten 0,2 % p. a.', '351.871 €', 400, C.green),
      bar('Kosten 1,5 % p. a.', '274.084 €', 312, C.red))),
    keyLearning('Kleine Prozente. Riesige Wirkung.', C.red),
    handle());

  // 2 – Rechnung
  const card = (label, value, color, bg) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px', backgroundColor: bg, borderRadius: '22px', padding: '30px 34px', border: `2px solid ${color}` } },
    txt(label, 28, 600, C.textSoft), txt(value, 64, 800, color));
  const s2 = root(
    topBar('DIE RECHNUNG'),
    headline('Gleiches Geld. Gleiche Zeit. Anderes Ergebnis.', 60),
    body(h('div', { style: { display: 'flex', flexDirection: 'column', gap: '18px' } },
      card('Du zahlst ein (300 € × 360 Monate)', '108.000 €', C.text, C.cardBg),
      card('Endwert bei 0,2 % Kosten p. a.', '351.871 €', C.green, 'rgba(16,185,129,0.12)'),
      card('Endwert bei 1,5 % Kosten p. a.', '274.084 €', C.red, 'rgba(239,68,68,0.12)'))),
    keyLearning('Die Differenz: rund 77.800 € – ohne dass du weniger einzahlst.'),
    handle());

  // 3 – Differenz wächst
  const s3 = root(
    topBar('DER HEBEL'),
    headline('Die Kosten-Lücke wächst immer schneller', 60),
    subline('Unterschied im Endwert zwischen 0,2 % und 1,5 % Kosten:'),
    body(h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '30px', height: '560px' } },
      bar('nach 10 Jahren', '3.506 €', 40, C.red),
      bar('nach 20 Jahren', '21.850 €', 160, C.red),
      bar('nach 30 Jahren', '77.787 €', 440, C.red))),
    keyLearning('Der Zinseszins arbeitet auch gegen dich.', C.red),
    handle());

  // 4 – Erwartung vs Realität
  const cmp = (label, text, big, bg, color, border) => h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', gap: '18px', backgroundColor: bg, borderRadius: '22px', padding: '34px', border: `2px solid ${border}` } },
    txt(label, 24, 700, color, { letterSpacing: '2px' }),
    h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: color, opacity: 0.5, borderRadius: '2px' } }),
    txt(big, 64, 800, C.text),
    txt(text, 28, 500, C.textSoft, { lineHeight: '1.4' }));
  const s4 = root(
    topBar('DENKFEHLER'),
    headline('„Ist doch nur ein Prozent …“', 64),
    body(h('div', { style: { display: 'flex', flexDirection: 'row', gap: '18px' } },
      cmp('ERWARTUNG', 'Das merke ich doch kaum.', '1,3 %', C.cardBg, C.textMuted, C.border),
      cmp('REALITÄT', 'Mehr als ein Fünftel deines möglichen Endwerts.', '22 %', 'rgba(239,68,68,0.12)', C.red, C.red))),
    keyLearning('77.787 € von 351.871 € gehen durch höhere Kosten verloren.', C.red),
    handle());

  // 5 – Wo Kosten stecken (2x2)
  const cell = (num, title, desc) => h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', gap: '12px', backgroundColor: C.cardBg, borderRadius: '22px', padding: '30px', border: `1px solid ${C.border}` } },
    h('div', { style: { display: 'flex', width: '60px', height: '60px', borderRadius: '16px', backgroundColor: C.text, alignItems: 'center', justifyContent: 'center' } }, txt(num, 30, 800, C.bg)),
    txt(title, 32, 700, C.text), txt(desc, 26, 500, C.textSoft, { lineHeight: '1.35' }));
  const s5 = root(
    topBar('HIER VERSTECKEN SIE SICH'),
    headline('4 Kostenfallen in deinem Depot', 62),
    body(h('div', { style: { display: 'flex', flexDirection: 'column', gap: '18px' } },
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '18px' } },
        cell('1', 'Laufende Kosten', 'Die Gesamtkostenquote (TER) des Fonds, jedes Jahr.'),
        cell('2', 'Ausgabeaufschlag', 'Eine Gebühr, die beim Kauf sofort abgezogen wird.')),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '18px' } },
        cell('3', 'Depotgebühr', 'Was die Bank für die Verwahrung berechnen kann.'),
        cell('4', 'Ordergebühr', 'Kosten pro Kauf – bei vielen Sparplänen bei 0 €.')))),
    keyLearning('Such in den Fondsunterlagen nach der Kostenquote.'),
    handle());

  // 6 – Learnings
  const L = [
    { n: '01', t: 'Kosten wirken jedes Jahr – nicht nur einmal.', p: 25 },
    { n: '02', t: 'Vergleiche die Kostenquote vor jedem Kauf.', p: 50 },
    { n: '03', t: 'Breite, günstige Indexfonds sparen oft viel.', p: 75 },
    { n: '04', t: 'Prüfe heute noch dein Depot.', p: 100 },
  ];
  const s6 = root(
    topBar('DEINE TAKEAWAYS'),
    headline('Was du mitnimmst', 64),
    body(h('div', { style: { display: 'flex', flexDirection: 'column', gap: '18px' } },
      ...L.map(l => h('div', { style: { display: 'flex', flexDirection: 'column', gap: '14px', padding: '28px 32px', backgroundColor: C.cardBg, borderRadius: '20px' } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '22px' } },
          txt(l.n, 44, 800, l.p === 100 ? C.green : C.text, { minWidth: '72px' }),
          txt(l.t, 30, 600, C.text, { lineHeight: '1.3' })),
        h('div', { style: { display: 'flex', height: '8px', backgroundColor: C.border, borderRadius: '4px' } },
          h('div', { style: { display: 'flex', width: `${l.p}%`, height: '8px', backgroundColor: l.p === 100 ? C.green : C.text, borderRadius: '4px' } })))))),
    keyLearning('Rendite kannst du nicht steuern. Kosten schon.', C.green),
    handle());

  // 7 – CTA
  const s7 = root(
    topBar('UND JETZT DU'),
    body(h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '36px' } },
      h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '16px', height: '240px' } },
        h('div', { style: { display: 'flex', width: '90px', height: '120px', backgroundColor: C.red, borderRadius: '12px 12px 0 0' } }),
        h('div', { style: { display: 'flex', width: '90px', height: '170px', backgroundColor: C.textSoft, borderRadius: '12px 12px 0 0' } }),
        h('div', { style: { display: 'flex', width: '90px', height: '240px', backgroundColor: C.green, borderRadius: '12px 12px 0 0' } })),
      txt('Wie hoch ist die Kostenquote in deinem Depot?', 66, 800, C.text, { textAlign: 'center', lineHeight: '1.1', letterSpacing: '-1.5px' }),
      txt('Schreib es in die Kommentare und speichere dir den Beitrag für den nächsten Depot-Check.', 32, 500, C.textSoft, { textAlign: 'center', lineHeight: '1.4' }),
      txt('Folge für mehr Wissen rund um dein Geld', 34, 700, C.text, { textAlign: 'center' }))),
    h('div', { style: { display: 'flex', justifyContent: 'center' } }, txt('@benarofinanzen', 28, 600, C.textMuted)),
    h('div', { style: { display: 'flex', justifyContent: 'center', marginTop: '12px' } }, txt('Modellrechnung, keine Anlageberatung. Keine Garantie für künftige Erträge.', 20, 400, C.textMuted)));

  const slides = [s1, s2, s3, s4, s5, s6, s7];
  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
    fs.writeFileSync(path.join(OUT, `slide-${String(i + 1).padStart(2, '0')}.png`), png);
    console.log(`Slide ${i + 1}/${slides.length}`);
  }
}
main().catch(e => { console.error(e); process.exit(1); });

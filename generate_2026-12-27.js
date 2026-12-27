'use strict';
const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default;
  const { Resvg } = require('@resvg/resvg-js');
  const W = 1080, H = 1350;
  const TODAY = '2026-12-27';
  const OUT = path.join(__dirname, 'output', `carousel_${TODAY}`, 'slides');
  fs.mkdirSync(OUT, { recursive: true });

  const fontDir = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400, 500, 600, 700, 800].flatMap(w => [
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(`${fontDir}/outfit-latin-${w}-normal.woff`) },
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(`${fontDir}/outfit-latin-ext-${w}-normal.woff`) },
  ]);
  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'skills/instagram-carousel-skill/templates/benaro-logo.jpg')).toString('base64');

  const C = { bg: '#001f60', text: '#FFFFFF', muted: '#B8C2D9', card: 'rgba(255,255,255,0.1)', green: '#10B981', red: '#EF4444' };
  const h = (type, style, ...ch) => ({ type, props: { style: { display: 'flex', fontFamily: 'Outfit', ...style }, children: ch.length === 1 ? ch[0] : ch } });
  const t = (text, size, weight = 600, color = C.text, extra = {}) => h('span', { fontSize: `${size}px`, fontWeight: weight, color, lineHeight: '1.2', ...extra }, text);

  const top = (badgeText) => h('div', { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' },
    h('div', { backgroundColor: C.card, padding: '12px 24px', borderRadius: '12px' }, t(badgeText, 22, 700, C.text, { letterSpacing: '3px' })),
    { type: 'img', props: { src: logoB64, width: 120, height: 120, style: { borderRadius: '12px', objectFit: 'cover' } } });
  const head = (text, size = 66) => t(text, size, 800, C.text, { lineHeight: '1.08', letterSpacing: '-1.5px', marginBottom: '16px' });
  const sub = (text) => t(text, 30, 500, C.muted, { lineHeight: '1.4', marginBottom: '8px' });
  const key = (text, accent = C.text) => h('div', { flexDirection: 'row', alignItems: 'center', gap: '16px', backgroundColor: C.card, borderRadius: '16px', padding: '24px 30px', marginTop: '20px' },
    h('div', { width: '6px', height: '48px', backgroundColor: accent, borderRadius: '3px' }),
    t(text, 28, 600, C.text, { flex: 1, lineHeight: '1.35' }));
  const handle = () => h('div', { justifyContent: 'center', marginTop: '16px' }, t('@benarofinanzen', 24, 500, C.muted));
  const mid = (...ch) => h('div', { flexDirection: 'column', flex: 1, justifyContent: 'center', gap: '8px' }, ...ch);
  const slide = (badgeText, ...body) => h('div', { flexDirection: 'column', width: `${W}px`, height: `${H}px`, padding: '60px 70px', backgroundColor: C.bg }, top(badgeText), ...body, handle());

  // Balken: Anteil in Prozent, Teile mit Farbe
  const splitBar = (parts, height = 110) => h('div', { flexDirection: 'row', width: '100%', height: `${height}px`, borderRadius: '20px', overflow: 'hidden' },
    ...parts.map(p => h('div', { width: `${p.pct}%`, backgroundColor: p.color, alignItems: 'center', justifyContent: 'center' }, t(p.label, 30, 700, p.textColor || C.text))));
  const card = (title, value, color, small) => h('div', { flex: 1, flexDirection: 'column', alignItems: 'center', gap: '10px', backgroundColor: C.card, borderRadius: '24px', padding: '34px 20px', borderTop: `8px solid ${color}` },
    t(title, 26, 600, C.muted, { textAlign: 'center' }), t(value, 62, 800, color), small ? t(small, 24, 500, C.muted, { textAlign: 'center' }) : t(' ', 24));
  const hbar = (label, pct, text, color) => h('div', { flexDirection: 'column', gap: '8px', marginBottom: '16px' },
    h('div', { flexDirection: 'row', justifyContent: 'space-between' }, t(label, 28, 600), t(text, 28, 800, color)),
    h('div', { width: '100%', height: '34px', backgroundColor: C.card, borderRadius: '17px' },
      h('div', { width: `${Math.max(pct, 2)}%`, height: '34px', backgroundColor: color, borderRadius: '17px' })));

  const slides = [
    // AKT 1 — Spannung
    slide('DAS WEISS FAST KEINER',
      mid(head('Dein ETF-Gewinn wird nur zu 70 % besteuert', 76),
        sub('Die restlichen 30 % schenkt dir der Staat – automatisch.'),
        h('div', { height: '28px' }),
        splitBar([{ pct: 70, color: C.red, label: '70 % steuerpflichtig' }, { pct: 30, color: C.green, label: '30 % frei' }], 120),
        h('div', { height: '10px' })),
      key('Das Stichwort: Teilfreistellung – und fast jeder ETF-Sparer hat sie.', C.green)),
    slide('DAS DENKEN DIE MEISTEN',
      mid(head('„Auf Gewinne zahle ich 26,375 % Steuer“'),
        sub('25 % Abgeltungsteuer plus 5,5 % Soli darauf. Kirchensteuer kommt ggf. extra.'),
        h('div', { height: '20px' }),
        h('div', { flexDirection: 'row', gap: '20px' },
          card('ETF-Gewinn', '1.000 €', C.text),
          card('Steuer (Annahme)', '263,75 €', C.red, 'bei 100 % Besteuerung')),
      ),
      key('Das wäre richtig – wenn es keine Teilfreistellung gäbe.', C.red)),
    // AKT 2 — Auflösung
    slide('DER TRICK',
      mid(head('Teilfreistellung: 30 % deines Aktien-ETF-Gewinns sind steuerfrei'),
        sub('Weil der Fonds schon Steuern auf Unternehmensebene zahlt, soll nicht doppelt zugegriffen werden.'),
        h('div', { height: '20px' }),
        splitBar([{ pct: 30, color: C.green, label: '300 € frei' }, { pct: 70, color: 'rgba(255,255,255,0.22)', label: '700 € steuerpflichtig' }], 120)),
      key('Bei 1.000 € Gewinn werden nur 700 € versteuert.', C.green)),
    slide('DIE RECHNUNG',
      mid(head('So viel Steuer sparst du wirklich'),
        sub('Beispiel: 1.000 € Gewinn mit einem Aktien-ETF'),
        h('div', { height: '16px' }),
        h('div', { flexDirection: 'row', gap: '20px' },
          card('Ohne Teilfreistellung', '263,75 €', C.red, '1.000 € × 26,375 %'),
          card('Mit Teilfreistellung', '184,63 €', C.green, '700 € × 26,375 %')),
        h('div', { height: '16px' }),
        h('div', { justifyContent: 'center', backgroundColor: C.card, borderRadius: '20px', padding: '22px' }, t('Ersparnis: 79,13 € – effektiv nur 18,46 % Steuer', 32, 700, C.green, { textAlign: 'center' }))),
      key('Die Bank rechnet das automatisch – du musst nichts beantragen.')),
    slide('NICHT JEDER FONDS GLEICH',
      mid(head('So hoch ist die Teilfreistellung je Fondsart', 58),
        h('div', { height: '16px' }),
        hbar('Aktienfonds (mind. 51 % Aktien)', 30, '30 %', C.green),
        hbar('Mischfonds (mind. 25 % Aktien)', 15, '15 %', C.green),
        hbar('Immobilienfonds (Schwerpunkt Deutschland)', 60, '60 %', C.green),
        hbar('Anleihefonds', 0, '0 %', C.red)),
      key('Ein Welt-Aktien-ETF bekommt die vollen 30 %.', C.green)),
    // AKT 3 — Abschluss
    slide('DAS MACHT’S RICHTIG GROSS',
      mid(head('Teilfreistellung + Sparer-Pauschbetrag = doppelter Effekt', 58),
        sub('Beispiel: 10.000 € ETF-Gewinn, Pauschbetrag 1.000 € (Single)'),
        h('div', { height: '16px' }),
        h('div', { flexDirection: 'row', gap: '20px' },
          card('Ohne', '2.373,75 €', C.red, '9.000 € steuerpflichtig'),
          card('Mit', '1.582,50 €', C.green, '6.000 € steuerpflichtig')),
        h('div', { height: '14px' }),
        t('Erst 30 % abziehen, dann den Pauschbetrag – du sparst 791,25 €.', 28, 600, C.text, { textAlign: 'center', justifyContent: 'center' })),
      key('Beides greift bei der Depotbank – dein Freistellungsauftrag muss nur eingerichtet sein.')),
    slide('DEINE CHECKLISTE',
      mid(head('3 Dinge für dein Depot', 64),
        h('div', { height: '14px' }),
        ...[['1', 'Fondsart prüfen', 'Aktienfonds? Dann gelten 30 %.'], ['2', 'Freistellungsauftrag einrichten', 'Bis zu 1.000 € Gewinne steuerfrei (Single).'], ['3', 'Steuerabrechnung checken', 'Teilfreistellung steht auf der Abrechnung.']].map(([n, a, b]) =>
          h('div', { flexDirection: 'row', alignItems: 'center', gap: '24px', backgroundColor: C.card, borderRadius: '20px', padding: '26px 28px', marginBottom: '16px' },
            h('div', { width: '64px', height: '64px', borderRadius: '32px', backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' }, t(n, 34, 800)),
            h('div', { flexDirection: 'column', flex: 1, gap: '4px' }, t(a, 32, 700), t(b, 25, 500, C.muted))))),
      key('Steuern sparen heißt: die Regeln kennen, bevor das Jahr endet.', C.green)),
    slide('ZUM MITNEHMEN',
      mid(h('div', { justifyContent: 'center', marginBottom: '20px' }, { type: 'img', props: { src: logoB64, width: 160, height: 160, style: { borderRadius: '16px' } } }),
        h('div', { justifyContent: 'center' }, head('Nur 70 % deines ETF-Gewinns werden besteuert', 64)),
        h('div', { justifyContent: 'center' }, sub('Speichere dir den Post für deine nächste Steuerabrechnung.')),
        h('div', { height: '16px' }),
        h('div', { justifyContent: 'center', flexDirection: 'row', gap: '14px' },
          ...['Teilfreistellung', '30 %', 'Aktien-ETF'].map(x => h('div', { backgroundColor: C.card, borderRadius: '50px', padding: '14px 28px' }, t(x, 26, 600))))),
      key('Folge uns für mehr Finanzwissen rund um ETFs und Steuern.', C.green)),
  ];

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
    fs.writeFileSync(path.join(OUT, `slide-${String(i + 1).padStart(2, '0')}.png`), png);
    console.log('Slide', i + 1);
  }
}
main().catch(e => { console.error(e); process.exit(1); });

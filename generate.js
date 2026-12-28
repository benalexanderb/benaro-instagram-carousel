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

  const C = { bg: '#001F60', text: '#FFFFFF', soft: '#E5E7EB', muted: '#B6BDCB', card: 'rgba(255,255,255,0.1)', green: '#10B981', red: '#EF4444' };
  const h = (type, props, ...ch) => ({ type, props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch } });
  const F = 'Outfit';
  const txt = (t, size, weight, color, extra = {}) => h('span', { style: { display: 'flex', fontSize: `${size}px`, fontWeight: weight, color, fontFamily: F, lineHeight: '1.15', ...extra } }, t);
  const box = (style, ...ch) => h('div', { style: { display: 'flex', ...style } }, ...ch);

  const top = (badgeText) => box({ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px' },
    box({ backgroundColor: C.card, padding: '12px 24px', borderRadius: '12px' }, txt(badgeText, 22, 700, C.text, { letterSpacing: '3px' })),
    h('img', { src: logoB64, width: 120, height: 120, style: { borderRadius: '12px', objectFit: 'cover' } }));
  const headline = (t, size = 64) => txt(t, size, 800, C.text, { lineHeight: '1.08', letterSpacing: '-1.5px', marginBottom: '14px' });
  const sub = (t) => txt(t, 28, 500, C.muted, { lineHeight: '1.4', marginBottom: '8px' });
  const key = (t, accent = C.green) => box({ alignItems: 'center', gap: '16px', backgroundColor: C.card, borderRadius: '16px', padding: '24px 28px', marginTop: '24px' },
    box({ width: '6px', height: '48px', backgroundColor: accent, borderRadius: '3px' }), txt(t, 26, 600, C.text, { lineHeight: '1.35', flex: 1 }));
  const handle = () => box({ marginTop: '14px' }, txt('@benarofinanzen', 24, 500, C.muted));
  const main = (...ch) => box({ flex: 1, flexDirection: 'column', justifyContent: 'center', gap: '24px' }, ...ch);
  const root = (...ch) => h('div', { style: { display: 'flex', flexDirection: 'column', width: W, height: H, padding: '60px 70px', backgroundColor: C.bg, fontFamily: F } }, ...ch);
  const card = (color, ...ch) => box({ flex: 1, flexDirection: 'column', gap: '8px', backgroundColor: C.card, borderRadius: '20px', padding: '30px', border: `2px solid ${color}` }, ...ch);

  // 1 HOOK
  const s1 = root(top('DAS SIEHST DU NIE'),
    headline('Diese kleine Zahl kostet dich 41.500 €', 76),
    sub('Rechenbeispiel: 200 € im Monat, 30 Jahre Sparplan'),
    main(
      box({ flexDirection: 'row', gap: '24px' },
        card(C.red, txt('FONDSKOSTEN', 20, 700, C.muted, { letterSpacing: '2px' }), txt('1,5 %', 84, 800, C.red), txt('pro Jahr', 26, 500, C.soft)),
        card(C.green, txt('FONDSKOSTEN', 20, 700, C.muted, { letterSpacing: '2px' }), txt('0,2 %', 84, 800, C.green), txt('pro Jahr', 26, 500, C.soft))),
      box({ justifyContent: 'center', alignItems: 'center', backgroundColor: C.card, borderRadius: '20px', padding: '26px' }, txt('Nur 1,3 Prozentpunkte Unterschied', 32, 700, C.text))),
    key('Wisch weiter und sieh, wo dein Geld still verschwindet.'), handle());

  // 2 PROBLEM
  const slice = (label, color, w) => box({ flexDirection: 'row', alignItems: 'center', gap: '16px' },
    box({ width: '200px' }, txt(label, 24, 600, C.soft)),
    box({ flex: 1, height: '44px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '10px' }, box({ width: w, height: '44px', backgroundColor: color, borderRadius: '10px' })));
  const s2 = root(top('DIE UNSICHTBARE GEBÜHR'),
    headline('Fondskosten werden nie abgebucht', 64),
    sub('Sie werden still vom Fondswert abgezogen. Du bekommst keine Rechnung.'),
    main(
      box({ flexDirection: 'column', gap: '22px', backgroundColor: C.card, borderRadius: '20px', padding: '36px' },
        txt('Jedes Jahr, Jahr für Jahr', 26, 700, C.muted, { letterSpacing: '1px' }),
        slice('Dein Fonds', C.green, '100%'),
        slice('Abzug 1,5 %', C.red, '30%'),
        slice('Abzug 0,2 %', C.green, '6%')),
      box({ flexDirection: 'row', gap: '20px' },
        card(C.red, txt('Kein Kontoauszug', 30, 800, C.text), txt('Die Kosten stehen nirgends als Buchung.', 24, 500, C.soft)),
        card(C.red, txt('Kein Warnsignal', 30, 800, C.text), txt('Der Wert wächst nur etwas langsamer.', 24, 500, C.soft)))),
    key('Was du nicht siehst, prüfst du nicht. Genau das macht es teuer.', C.red), handle());

  // 3 ANNAHMEN
  const s3 = root(top('DAS RECHENBEISPIEL'),
    headline('Zwei Sparer, ein Unterschied', 64),
    sub('Gleiche Einzahlung, gleiche Marktentwicklung, nur die Kosten sind anders.'),
    main(
      box({ flexDirection: 'row', gap: '20px' },
        card(C.muted, txt('200 €', 52, 800, C.text), txt('Sparrate pro Monat', 24, 500, C.soft)),
        card(C.muted, txt('30', 52, 800, C.text), txt('Jahre Laufzeit', 24, 500, C.soft)),
        card(C.muted, txt('6 %', 52, 800, C.text), txt('Rendite p.a. vor Kosten', 24, 500, C.soft))),
      box({ flexDirection: 'row', gap: '20px' },
        card(C.red, txt('SPARERIN A', 20, 700, C.muted, { letterSpacing: '2px' }), txt('1,5 %', 64, 800, C.red), txt('Kosten pro Jahr, z. B. aktiver Fonds', 24, 500, C.soft)),
        card(C.green, txt('SPARER B', 20, 700, C.muted, { letterSpacing: '2px' }), txt('0,2 %', 64, 800, C.green), txt('Kosten pro Jahr, z. B. Welt-ETF', 24, 500, C.soft)))),
    key('Reine Modellrechnung, keine Prognose. Kosten werden jährlich vom Wert abgezogen.', C.muted), handle());

  // 4 ERGEBNIS
  const maxH = 520, a = 151877, b = 193387;
  const bar = (v, color, label, val) => box({ flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: '12px' },
    txt(val, 44, 800, color), box({ width: '100%', height: `${Math.round(maxH * v / b)}px`, backgroundColor: color, borderRadius: '16px 16px 0 0' }), txt(label, 24, 600, C.soft));
  const s4 = root(top('DAS ERGEBNIS'),
    headline('Nach 30 Jahren fehlen 41.510 €', 64),
    main(
      box({ flexDirection: 'row', gap: '40px', alignItems: 'flex-end', height: `${maxH + 120}px`, backgroundColor: C.card, borderRadius: '20px', padding: '36px 40px 24px' },
        bar(a, C.red, 'Mit 1,5 % Kosten', '151.877 €'),
        bar(b, C.green, 'Mit 0,2 % Kosten', '193.387 €')),
      box({ justifyContent: 'center', backgroundColor: 'rgba(239,68,68,0.15)', border: `2px solid ${C.red}`, borderRadius: '20px', padding: '22px' }, txt('Differenz: 41.510 € weniger Vermögen', 32, 800, C.text))),
    key('Eingezahlt haben beide gleich viel: 72.000 €.', C.red), handle());

  // 5 GEWINN-ANTEIL
  const s5 = root(top('WARUM DAS SO WEH TUT'),
    headline('Die Kosten fressen ein Drittel deines Gewinns', 60),
    sub('Vom Gewinn bleibt bei hohen Kosten deutlich weniger übrig.'),
    main(
      box({ flexDirection: 'column', gap: '12px', backgroundColor: C.card, borderRadius: '20px', padding: '32px' },
        txt('0,2 % Kosten: 121.387 € Gewinn', 26, 700, C.green),
        box({ flexDirection: 'row', height: '56px', borderRadius: '12px' },
          box({ width: '37%', backgroundColor: 'rgba(255,255,255,0.35)', borderRadius: '12px 0 0 12px', alignItems: 'center', justifyContent: 'center' }, txt('72.000 €', 22, 700, C.bg)),
          box({ width: '63%', backgroundColor: C.green, borderRadius: '0 12px 12px 0', alignItems: 'center', justifyContent: 'center' }, txt('Gewinn', 22, 700, C.bg))),
        txt('1,5 % Kosten: 79.877 € Gewinn', 26, 700, C.red, { marginTop: '16px' }),
        box({ flexDirection: 'row', height: '56px', borderRadius: '12px' },
          box({ width: '37%', backgroundColor: 'rgba(255,255,255,0.35)', borderRadius: '12px 0 0 12px', alignItems: 'center', justifyContent: 'center' }, txt('72.000 €', 22, 700, C.bg)),
          box({ width: '41%', backgroundColor: C.red, alignItems: 'center', justifyContent: 'center' }, txt('Gewinn', 22, 700, C.bg)),
          box({ width: '22%', backgroundColor: 'rgba(239,68,68,0.25)', borderRadius: '0 12px 12px 0', border: `2px solid ${C.red}` }))),
      box({ alignItems: 'center', gap: '24px', backgroundColor: C.card, borderRadius: '20px', padding: '28px' },
        txt('−34 %', 72, 800, C.red), txt('weniger Gewinn bei gleichem Einsatz', 28, 600, C.text, { flex: 1 }))),
    key('Wenige Zehntel Prozent wirken über Jahrzehnte wie ein Hebel gegen dich.', C.red), handle());

  // 6 CHECKLISTE
  const row = (n, t, d) => box({ alignItems: 'center', gap: '24px', backgroundColor: C.card, borderRadius: '20px', padding: '28px 30px' },
    box({ width: '64px', height: '64px', borderRadius: '32px', backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' }, txt(n, 32, 800, C.bg)),
    box({ flexDirection: 'column', gap: '6px', flex: 1 }, txt(t, 32, 800, C.text), txt(d, 24, 500, C.soft, { lineHeight: '1.3' })));
  const s6 = root(top('DEIN KOSTEN-CHECK'),
    headline('Wo du die Kosten findest', 64),
    main(
      row('1', 'Laufende Kosten (TER)', 'Steht im Basisinformationsblatt deines Fonds oder ETFs.'),
      row('2', 'Ordergebühren', 'Was kostet jeder Kauf oder Sparplan-Termin im Depot?'),
      row('3', 'Depotführung', 'Gibt es eine Grundgebühr oder Extrakosten pro Jahr?'),
      row('4', 'Ausgabeaufschlag', 'Wird beim Kauf ein Prozentsatz sofort abgezogen?')),
    key('Vergleiche immer die Gesamtkosten, nicht nur eine Zahl.'), handle());

  // 7 CTA
  const s7 = root(top('DEIN NÄCHSTER SCHRITT'),
    headline('Mach zum Jahreswechsel deinen Kosten-Check', 66),
    main(
      box({ flexDirection: 'row', gap: '20px' },
        card(C.green, box({ width: '56px', height: '56px', borderRadius: '28px', backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' }, txt('1', 32, 800, C.bg)), txt('Fonds und ETFs notieren', 28, 700, C.text)),
        card(C.green, box({ width: '56px', height: '56px', borderRadius: '28px', backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' }, txt('2', 32, 800, C.bg)), txt('Kosten je Produkt vergleichen', 28, 700, C.text)),
        card(C.green, box({ width: '56px', height: '56px', borderRadius: '28px', backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' }, txt('3', 32, 800, C.bg)), txt('Teure Positionen hinterfragen', 28, 700, C.text))),
      box({ flexDirection: 'column', gap: '12px', backgroundColor: C.card, borderRadius: '20px', padding: '36px' },
        txt('Welche Kosten zahlt dein Depot aktuell?', 40, 800, C.text, { lineHeight: '1.2' }),
        txt('Schreib es in die Kommentare oder speichere dir den Post für deinen Jahresend-Check.', 26, 500, C.soft, { lineHeight: '1.4' }))),
    key('Folge @benarofinanzen für mehr Finanzwissen, das sich rechnet.'),
    box({ marginTop: '14px' }, txt('Keine Anlageberatung. Modellrechnung mit angenommenen 6 % Rendite p.a.', 20, 500, C.muted)));

  const slides = [s1, s2, s3, s4, s5, s6, s7];
  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
    fs.writeFileSync(path.join(OUT, `slide-0${i + 1}.png`), png);
    console.log('slide', i + 1);
  }
}
main().catch(e => { console.error(e); process.exit(1); });

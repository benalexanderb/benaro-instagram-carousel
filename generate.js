'use strict';
const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');
  const W = 1080, H = 1350;
  const TODAY = '2026-12-19';
  const OUT = path.join(__dirname, 'output', `carousel_${TODAY}`, 'slides');
  fs.mkdirSync(OUT, { recursive: true });

  const fontDir = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400, 500, 600, 700, 800].flatMap(w => [
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-${w}-normal.woff`)) },
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-ext-${w}-normal.woff`)) },
  ]);
  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'skills/instagram-carousel-skill/templates/benaro-logo.jpg')).toString('base64');

  const C = { bg: '#001F60', text: '#FFFFFF', soft: '#E5E7EB', muted: '#9CA3AF', card: 'rgba(255,255,255,0.1)', border: 'rgba(255,255,255,0.2)', green: '#10B981', red: '#EF4444' };
  const h = (type, props, ...ch) => ({ type, props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch } });
  const T = (text, size, weight, color, extra = {}) => h('span', { style: { display: 'flex', fontSize: `${size}px`, fontWeight: weight, color, fontFamily: 'Outfit', ...extra } }, text);
  const col = (style, ...ch) => h('div', { style: { display: 'flex', flexDirection: 'column', ...style } }, ...ch);
  const row = (style, ...ch) => h('div', { style: { display: 'flex', flexDirection: 'row', ...style } }, ...ch);
  const svgImg = (svg, w, hh) => h('img', { src: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`, width: w, height: hh });

  const topBar = () => row({ justifyContent: 'flex-end', marginBottom: '16px' }, h('img', { src: logoB64, width: 120, height: 120, style: { borderRadius: '12px', objectFit: 'cover' } }));
  const badge = t => row({ marginBottom: '20px' }, h('span', { style: { display: 'flex', fontSize: '20px', fontWeight: 700, letterSpacing: '3px', color: C.text, backgroundColor: C.card, padding: '10px 22px', borderRadius: '12px', fontFamily: 'Outfit' } }, t));
  const headline = (t, size = 64) => T(t, size, 800, C.text, { lineHeight: '1.08', letterSpacing: '-1.5px', marginBottom: '8px' });
  const subline = t => T(t, 28, 500, C.muted, { lineHeight: '1.5', marginTop: '8px' });
  const key = (t, accent = C.text) => row({ alignItems: 'center', gap: '14px', backgroundColor: C.card, borderRadius: '16px', padding: '22px 28px', marginTop: '20px' },
    h('div', { style: { display: 'flex', width: '6px', height: '44px', backgroundColor: accent, borderRadius: '3px' } }),
    T(t, 26, 600, C.text, { lineHeight: '1.4', flex: '1' }));
  const handle = () => row({ marginTop: '12px' }, T('@benarofinanzen', 24, 500, C.muted));
  const root = ch => h('div', { style: { display: 'flex', flexDirection: 'column', width: W, height: H, padding: '60px 70px', backgroundColor: C.bg, fontFamily: 'Outfit' } }, ...ch);
  const body = (...ch) => col({ flex: '1', justifyContent: 'center', gap: '18px' }, ...ch);

  // Modellrechnung: 500 €/Monat, 30 Jahre, 7 % brutto p.a. (Annahme), Kosten werden abgezogen
  const fvSeries = r => { const m = Math.pow(1 + r, 1 / 12) - 1; let v = 0; const pts = []; for (let i = 1; i <= 360; i++) { v = (v + 500) * (1 + m); if (i % 12 === 0) pts.push(v); } return pts; };
  const etf = fvSeries(0.068), fund = fvSeries(0.058);
  const fmt = n => Math.round(n).toLocaleString('de-DE');
  const etfEnd = Math.round(etf[29]), fundEnd = Math.round(fund[29]), diff = etfEnd - fundEnd;
  console.log(etfEnd, fundEnd, diff);

  // ── Slide 1: Hook
  const maxV = etfEnd;
  const bar = (label, val, color, txt) => col({ gap: '8px' },
    T(label, 24, 600, C.soft),
    row({ alignItems: 'center' }, h('div', { style: { display: 'flex', width: `${Math.round(val / maxV * 760)}px`, height: '70px', backgroundColor: color, borderRadius: '12px', alignItems: 'center', paddingLeft: '22px' } }, T(txt, 32, 800, C.text))));
  const s1 = root([topBar(), badge('ACHTUNG: UNSICHTBARER VERLUST'),
    headline('1 % Gebühr kostet dich 94.000 €', 72),
    subline('Gleiche Anlage. Gleiche Sparrate. Nur die Kosten sind anders.'),
    body(bar('ETF mit 0,2 % Kosten', etfEnd, C.green, `${fmt(etfEnd)} €`), bar('Fonds mit 1,2 % Kosten', fundEnd, C.red, `${fmt(fundEnd)} €`),
      T('Modellrechnung: 500 € monatlich, 30 Jahre, 7 % Bruttorendite p.a. (Annahme)', 22, 500, C.muted, { marginTop: '8px' })),
    key('Kleine Prozentzahl, große Wirkung über 30 Jahre.', C.red), handle()]);

  // ── Slide 2: Problem
  const s2 = root([topBar(), badge('DAS BEMERKST DU NIE'),
    headline('Du siehst die Gebühr nirgends', 60),
    subline('Die Kosten werden direkt im Fonds verrechnet.'),
    body(
      row({ gap: '16px', alignItems: 'stretch' },
        col({ flex: '1', backgroundColor: C.card, borderRadius: '20px', padding: '28px', gap: '10px' }, T('KONTOAUSZUG', 20, 700, C.muted, { letterSpacing: '2px' }), T('0,00 €', 48, 800, C.text), T('Keine Abbuchung sichtbar', 24, 500, C.soft)),
        col({ flex: '1', backgroundColor: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: '20px', padding: '28px', gap: '10px' }, T('IM FONDSKURS', 20, 700, C.red, { letterSpacing: '2px' }), T('−1,2 %', 48, 800, C.red), T('Jedes Jahr, automatisch', 24, 500, C.soft))),
      row({ alignItems: 'center', gap: '14px', backgroundColor: C.card, borderRadius: '16px', padding: '22px 28px' }, T('Weniger Rendite statt einer Rechnung: Deshalb fällt es kaum jemandem auf.', 26, 600, C.text, { flex: '1', lineHeight: '1.4' }))),
    key('Was du nicht siehst, kann dich trotzdem Geld kosten.', C.red), handle()]);

  // ── Slide 3: TER erklärt
  const terBar = (label, eur, w, color) => col({ gap: '8px' }, row({ justifyContent: 'space-between' }, T(label, 26, 600, C.text), T(`${eur} € pro Jahr`, 26, 800, color)),
    row({ backgroundColor: 'rgba(255,255,255,0.1)', height: '36px', borderRadius: '10px' }, h('div', { style: { display: 'flex', width: `${w}%`, height: '36px', backgroundColor: color, borderRadius: '10px' } })));
  const s3 = root([topBar(), badge('DIE ZAHL, DIE ZÄHLT'),
    headline('TER: Der Jahrespreis deines Fonds', 58),
    subline('So viel kosten dich 10.000 € Anlagesumme pro Jahr:'),
    body(terBar('Welt-ETF, 0,2 % TER', 20, 17, C.green), terBar('Aktiver Fonds, 1,2 % TER', 120, 100, C.red),
      row({ alignItems: 'center', gap: '14px', backgroundColor: C.card, borderRadius: '16px', padding: '22px 28px', marginTop: '10px' }, T('TER = Total Expense Ratio, die laufenden Kosten in Prozent pro Jahr.', 24, 500, C.soft, { flex: '1', lineHeight: '1.4' }))),
    key('Die TER steht in jedem Basisinformationsblatt.', C.green), handle()]);

  // ── Slide 4: Line chart
  const cw = 900, ch = 480, px = 20, py = 20;
  const X = i => px + (i / 29) * (cw - 2 * px), Y = v => ch - py - (v / etfEnd) * (ch - 2 * py);
  const poly = arr => arr.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const einz = Array.from({ length: 30 }, (_, i) => 6000 * (i + 1));
  const chart = `<svg width="${cw}" height="${ch}" viewBox="0 0 ${cw} ${ch}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${cw}" height="${ch}" rx="20" fill="rgba(255,255,255,0.06)"/>
    <polyline points="${poly(einz)}" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="4" stroke-dasharray="10 10"/>
    <polyline points="${poly(fund)}" fill="none" stroke="#EF4444" stroke-width="8" stroke-linecap="round"/>
    <polyline points="${poly(etf)}" fill="none" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
    <circle cx="${X(29)}" cy="${Y(etfEnd)}" r="10" fill="#10B981"/><circle cx="${X(29)}" cy="${Y(fundEnd)}" r="10" fill="#EF4444"/></svg>`;
  const legend = (c, t) => row({ alignItems: 'center', gap: '10px' }, h('div', { style: { display: 'flex', width: '22px', height: '8px', backgroundColor: c, borderRadius: '4px' } }), T(t, 22, 600, C.soft));
  const s4 = root([topBar(), badge('DIE RECHNUNG'),
    headline('So wächst der Unterschied', 62),
    subline('500 € monatlich über 30 Jahre, Sparplan'),
    body(svgImg(chart, cw, ch), row({ gap: '26px', justifyContent: 'center' }, legend(C.green, '0,2 % Kosten'), legend(C.red, '1,2 % Kosten'), legend('rgba(255,255,255,0.6)', 'Einzahlung'))),
    key('Der Zinseszins arbeitet auch gegen dich, wenn die Kosten hoch sind.', C.red), handle()]);

  // ── Slide 5: Ergebnis-Karten
  const card = (label, val, color, bg, bd) => col({ backgroundColor: bg, border: `1px solid ${bd}`, borderRadius: '20px', padding: '26px 30px', gap: '6px' }, T(label, 22, 700, color, { letterSpacing: '1px' }), T(val, 52, 800, C.text));
  const s5 = root([topBar(), badge('DAS ERGEBNIS NACH 30 JAHREN'),
    headline('Das bleibt am Ende übrig', 62),
    body(card('EINZAHLUNG (500 € × 360 MONATE)', '180.000 €', C.muted, C.card, C.border),
      card('MIT 0,2 % KOSTEN', `${fmt(etfEnd)} €`, C.green, 'rgba(16,185,129,0.12)', 'rgba(16,185,129,0.4)'),
      card('MIT 1,2 % KOSTEN', `${fmt(fundEnd)} €`, C.red, 'rgba(239,68,68,0.12)', 'rgba(239,68,68,0.4)'),
      row({ alignItems: 'center', justifyContent: 'space-between', backgroundColor: C.text, borderRadius: '20px', padding: '24px 30px' }, T('Differenz', 30, 700, C.bg), T(`${fmt(diff)} €`, 46, 800, C.red))),
    key('Modellrechnung mit 7 % Bruttorendite (Annahme), keine Garantie.', C.text), handle()]);

  // ── Slide 6: Wo Kosten sitzen
  const items = [['01', 'Ausgabeaufschlag', 'Einmalige Gebühr beim Kauf. Bei vielen aktiven Fonds relevant, beim ETF-Sparplan meist nicht.'], ['02', 'Laufende Kosten (TER)', 'Jedes Jahr im Fondskurs eingepreist.'], ['03', 'Depot- und Ordergebühren', 'Je nach Anbieter 0 € oder spürbar mehr.']];
  const s6 = root([topBar(), badge('HIER STECKEN DIE KOSTEN'),
    headline('3 Kostenfallen im Depot', 62),
    body(...items.map(([n, t, d]) => row({ alignItems: 'center', gap: '22px', backgroundColor: C.card, borderRadius: '20px', padding: '26px 28px' },
      T(n, 44, 800, C.red, { minWidth: '70px' }), col({ gap: '6px', flex: '1' }, T(t, 30, 700, C.text), T(d, 23, 500, C.soft, { lineHeight: '1.35' }))))),
    key('Prüfe alle drei, nicht nur die TER.', C.red), handle()]);

  // ── Slide 7: Checkliste
  const steps = [['01', 'TER im Basisinformationsblatt (KID) nachschauen', 33], ['02', 'Breit gestreute Welt-ETFs mit niedriger TER vergleichen', 66], ['03', 'Sparplan ohne Ausgabeaufschlag und ohne Depotgebühr wählen', 100]];
  const s7 = root([topBar(), badge('DEINE 3 SCHRITTE'),
    headline('So senkst du deine Kosten', 62),
    body(...steps.map(([n, t, p]) => col({ gap: '12px', backgroundColor: C.card, borderRadius: '18px', padding: '24px 28px' },
      row({ alignItems: 'center', gap: '18px' }, T(n, 40, 800, p === 100 ? C.green : C.text, { minWidth: '64px' }), T(t, 26, 600, C.text, { flex: '1', lineHeight: '1.3' })),
      row({ height: '6px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '3px' }, h('div', { style: { display: 'flex', width: `${p}%`, height: '6px', backgroundColor: p === 100 ? C.green : C.text, borderRadius: '3px' } }))))),
    key('Zehn Minuten Prüfung können dir Zehntausende Euro sparen.', C.green), handle()]);

  // ── Slide 8: CTA
  const s8 = root([
    col({ flex: '1', alignItems: 'center', justifyContent: 'center', gap: '32px' },
      h('img', { src: logoB64, width: 140, height: 140, style: { borderRadius: '24px', objectFit: 'cover' } }),
      badge('DEIN CHECK'),
      T('Wie hoch ist die TER in deinem Depot?', 56, 800, C.text, { lineHeight: '1.15', letterSpacing: '-1.5px', textAlign: 'center', justifyContent: 'center' }),
      T('Schreib es in die Kommentare 👇', 28, 500, C.muted, { justifyContent: 'center' }),
      row({ gap: '14px' }, ...['unter 0,3 %', '0,3 – 1 %', 'über 1 %'].map(t => row({ backgroundColor: C.card, borderRadius: '50px', padding: '14px 28px' }, T(t, 24, 600, C.text))))),
    col({ alignItems: 'center', gap: '8px' }, T('Folge uns für mehr Finanzwissen:', 26, 600, C.muted, { justifyContent: 'center' }), T('@benarofinanzen', 28, 700, C.text, { justifyContent: 'center' }))]);

  const slides = [s1, s2, s3, s4, s5, s6, s7, s8];
  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
    fs.writeFileSync(path.join(OUT, `slide-${String(i + 1).padStart(2, '0')}.png`), png);
    console.log(`Slide ${i + 1}/${slides.length} ok`);
  }
}
main().catch(e => { console.error('Fehler:', e); process.exit(1); });

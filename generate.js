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
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(`${fontDir}/outfit-latin-${w}-normal.woff`) },
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(`${fontDir}/outfit-latin-ext-${w}-normal.woff`) },
  ]);
  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'skills/instagram-carousel-skill/templates/benaro-logo.jpg')).toString('base64');

  const C = { bg: '#001f60', text: '#FFFFFF', textSoft: '#E5E7EB', textMuted: '#9CA3AF', cardBg: 'rgba(255,255,255,0.1)', border: 'rgba(255,255,255,0.2)', green: '#10B981', red: '#EF4444' };
  const h = (type, props, ...ch) => ({ type, props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch } });
  const T = (text, size, weight, color, extra = {}) => h('span', { style: { fontSize: `${size}px`, fontWeight: weight, color, fontFamily: 'Outfit', ...extra } }, text);
  const row = (style, ...c) => h('div', { style: { display: 'flex', flexDirection: 'row', ...style } }, ...c);
  const col = (style, ...c) => h('div', { style: { display: 'flex', flexDirection: 'column', ...style } }, ...c);

  const topBar = () => row({ justifyContent: 'flex-end', marginBottom: '16px' }, h('img', { src: logoB64, width: 120, height: 120, style: { borderRadius: '12px', objectFit: 'cover' } }));
  const badge = t => row({ marginBottom: '16px' }, h('span', { style: { display: 'flex', fontSize: '22px', fontWeight: 700, letterSpacing: '3px', color: C.text, backgroundColor: C.cardBg, padding: '10px 22px', borderRadius: '12px', fontFamily: 'Outfit' } }, t));
  const headline = (t, s = 64) => T(t, s, 800, C.text, { lineHeight: '1.08', letterSpacing: '-1.5px', marginBottom: '8px' });
  const subline = t => T(t, 30, 500, C.textMuted, { lineHeight: '1.4', marginTop: '8px' });
  const keyLearning = (t, accent = C.text) => row({ alignItems: 'center', gap: '16px', backgroundColor: C.cardBg, borderRadius: '16px', padding: '22px 28px', marginTop: '20px' },
    h('div', { style: { display: 'flex', width: '6px', height: '44px', backgroundColor: accent, borderRadius: '3px' } }), T(t, 28, 600, C.text, { lineHeight: '1.35' }));
  const handle = () => row({ marginTop: '14px' }, T('@benarofinanzen', 26, 500, C.textMuted));
  const root = children => h('div', { style: { display: 'flex', flexDirection: 'column', width: W, height: H, padding: '60px 70px', backgroundColor: C.bg, fontFamily: 'Outfit' } }, ...children);
  const body = (...c) => col({ flex: '1', justifyContent: 'center', gap: '20px' }, ...c);
  const eur = n => n.toLocaleString('de-DE') + ' €';

  // Rechnung: 200 €/Monat, 7 % p.a. (monatlich verzinst), illustrativ
  const fv = (m, r, y) => { const i = r / 12, n = y * 12; return Math.round(m * ((Math.pow(1 + i, n) - 1) / i)); };
  const v10 = fv(200, 0.07, 10), v20 = fv(200, 0.07, 20), v30 = fv(200, 0.07, 30), v30low = fv(200, 0.05, 30);
  const paid = y => 200 * 12 * y;

  // Slide 1: Hook mit Balkenchart
  const bars = [[10, v10], [20, v20], [30, v30]];
  const barMax = 400;
  const s1 = root([
    topBar(), badge('1. JANUAR 2027'),
    headline('200 € im Monat. Was wird daraus in 30 Jahren?', 70),
    body(
      row({ alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', height: `${barMax + 90}px` },
        ...bars.map(([y, v], i) => col({ flex: '1', alignItems: 'center', justifyContent: 'flex-end', gap: '10px' },
          T(eur(v), 30, 800, i === 2 ? C.green : C.text),
          h('div', { style: { display: 'flex', width: '100%', height: `${Math.round(v / v30 * barMax)}px`, backgroundColor: i === 2 ? C.green : 'rgba(255,255,255,0.35)', borderRadius: '14px 14px 0 0' } }),
          T(`${y} Jahre`, 26, 600, C.textMuted)))
      )
    ),
    keyLearning('Rechenbeispiel mit 7 % p. a. — keine Garantie.', C.green), handle(),
  ]);

  // Slide 2: Problem – Vorsätze ohne Starttermin (12-Monats-Raster)
  const months = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  const s2 = root([
    topBar(), badge('DAS PROBLEM'),
    headline('„Ich spare, was übrig bleibt“ funktioniert nicht', 58),
    body(
      row({ flexWrap: 'wrap', gap: '14px' }, ...months.map((m, i) => col({ width: '188px', alignItems: 'center', gap: '6px', backgroundColor: i < 3 ? 'rgba(239,68,68,0.18)' : C.cardBg, border: i < 3 ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(255,255,255,0.15)', borderRadius: '16px', padding: '22px 0' },
        T(m, 30, 700, C.text), T(i < 3 ? '0 € gespart' : '…', 22, 600, i < 3 ? C.red : C.textMuted)))),
      subline('Ohne festen Starttermin wird aus „irgendwann“ schnell „nie“.')
    ),
    keyLearning('Was nicht automatisch läuft, passiert selten.', C.red), handle(),
  ]);

  // Slide 3: Kontrast
  const s3 = root([
    topBar(), badge('DER UNTERSCHIED'),
    headline('Zahl dich zuerst selbst', 64),
    body(row({ gap: '16px' },
      col({ flex: '1', gap: '14px', backgroundColor: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: '20px', padding: '28px' },
        T('✗  RESTGELD', 24, 700, C.red, { letterSpacing: '2px' }),
        T('Erst Miete, Shopping, Freizeit …', 28, 600, C.textSoft, { lineHeight: '1.3' }),
        T('Am Monatsende bleibt oft nichts.', 28, 600, C.textSoft, { lineHeight: '1.3' })),
      col({ flex: '1', gap: '14px', backgroundColor: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.5)', borderRadius: '20px', padding: '28px' },
        T('✓  SPARPLAN ZUERST', 24, 700, C.green, { letterSpacing: '2px' }),
        T('Dauerauftrag am Gehaltstag.', 28, 600, C.text, { lineHeight: '1.3' }),
        T('Du gibst nur aus, was danach bleibt.', 28, 600, C.text, { lineHeight: '1.3' })))),
    keyLearning('Automatisieren schlägt Willenskraft.', C.green), handle(),
  ]);

  // Slide 4: Chart Einzahlung vs. Vermögen
  const s4 = root([
    topBar(), badge('DIE RECHNUNG'),
    headline('Eingezahlt vs. Endvermögen', 60), subline('200 € monatlich, 7 % p. a. (Beispiel)'),
    body(...[[10, v10], [20, v20], [30, v30]].map(([y, v]) => col({ gap: '8px' },
      row({ justifyContent: 'space-between' }, T(`${y} Jahre`, 28, 700, C.text), T(eur(v), 28, 800, C.green)),
      h('div', { style: { display: 'flex', width: '100%', height: '34px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '17px', overflow: 'hidden' } },
        h('div', { style: { display: 'flex', width: `${paid(y) / v30 * 100}%`, height: '34px', backgroundColor: 'rgba(255,255,255,0.55)' } }),
        h('div', { style: { display: 'flex', width: `${(v - paid(y)) / v30 * 100}%`, height: '34px', backgroundColor: C.green } })),
      T(`davon eingezahlt: ${eur(paid(y))}`, 24, 500, C.textMuted)))),
    keyLearning('Weiß = dein Geld. Grün = Rendite.', C.green), handle(),
  ]);

  // Slide 5: Stat Hero
  const gain = v30 - paid(30);
  const s5 = root([
    topBar(), badge('DER ZINSESZINS-EFFEKT'),
    headline(`${eur(gain)} kommen nicht von dir`, 62),
    body(
      col({ alignItems: 'center', gap: '8px', backgroundColor: C.cardBg, borderRadius: '24px', padding: '36px' },
        T(eur(paid(30)), 44, 800, C.textSoft), T('selbst eingezahlt in 30 Jahren', 26, 500, C.textMuted),
        T('↓', 44, 800, C.green),
        T(eur(v30), 72, 800, C.green), T('Endvermögen im Rechenbeispiel', 26, 500, C.textMuted)),
      row({ gap: '14px', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px 26px' },
        T(`Bei nur 5 % p. a.: ${eur(v30low)}`, 28, 600, C.text))),
    keyLearning('Vor Kosten und Steuern. Renditen schwanken.', C.red), handle(),
  ]);

  // Slide 6: Schritte
  const steps = [['01', 'Betrag festlegen', 'Starte mit dem, was sich machbar anfühlt'], ['02', 'Sparplan einrichten', 'Breit gestreuter ETF, z. B. auf einen Weltindex'], ['03', 'Ausführung nach Gehalt', 'Ein Tag nach Zahlungseingang'], ['04', 'Freistellungsauftrag', 'Bis 1.000 € Kapitalerträge steuerfrei']];
  const s6 = root([
    topBar(), badge('SO STARTEST DU'),
    headline('4 Schritte am 1. Januar', 62),
    body(...steps.map(([n, t, d], i) => col({ gap: '10px', backgroundColor: C.cardBg, borderRadius: '18px', padding: '22px 28px' },
      row({ alignItems: 'center', gap: '20px' }, T(n, 40, 800, i === 3 ? C.green : 'rgba(255,255,255,0.5)', { width: '64px' }),
        col({ flex: '1', gap: '2px' }, T(t, 30, 700, C.text), T(d, 24, 500, C.textMuted))),
      h('div', { style: { display: 'flex', height: '6px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '3px' } },
        h('div', { style: { display: 'flex', width: `${(i + 1) * 25}%`, height: '6px', backgroundColor: i === 3 ? C.green : C.text, borderRadius: '3px' } }))))),
    keyLearning('Einmal einrichten, dann läuft es von allein.', C.green), handle(),
  ]);

  // Slide 7: Takeaways
  const tk = [['Starttermin schlägt Perfektion', 'Fang am 1. Januar an'], ['Automatisch sparen', 'Dauerauftrag statt Restgeld'], ['Zeit ist dein Hebel', 'Je früher, desto stärker der Zinseszins']];
  const s7 = root([
    topBar(), badge('DEINE TAKEAWAYS'),
    headline('Das nimmst du mit', 64),
    body(...tk.map(([t, d], i) => row({ alignItems: 'center', gap: '22px', backgroundColor: C.cardBg, borderRadius: '18px', padding: '26px 28px' },
      T(`0${i + 1}`, 44, 800, i === 2 ? C.green : C.text, { width: '70px' }),
      col({ gap: '4px', flex: '1' }, T(t, 32, 700, C.text), T(d, 26, 500, C.textMuted))))),
    keyLearning('Kein Anlagerat — die Zahlen sind ein Rechenbeispiel.', C.red), handle(),
  ]);

  // Slide 8: CTA
  const s8 = root([
    col({ flex: '1', alignItems: 'center', justifyContent: 'center', gap: '32px' },
      h('img', { src: logoB64, width: 160, height: 160, style: { borderRadius: '24px', objectFit: 'cover' } }),
      badge('UND JETZT DU'),
      T('Wie viel richtest du 2027 als Sparrate ein?', 56, 800, C.text, { textAlign: 'center', lineHeight: '1.15', letterSpacing: '-1.5px' }),
      T('Schreib es in die Kommentare', 30, 500, C.textMuted, { textAlign: 'center' }),
      row({ gap: '14px' }, ...['50 €', '100 €', '200 €', 'mehr'].map(x => h('div', { style: { display: 'flex', backgroundColor: C.cardBg, borderRadius: '50px', padding: '14px 30px' } }, T(x, 28, 700, C.text))))),
    col({ alignItems: 'center', gap: '8px' }, T('Folge uns für mehr Finanzwissen', 28, 600, C.textMuted), T('@benarofinanzen', 30, 700, C.text)),
  ]);

  const slides = [s1, s2, s3, s4, s5, s6, s7, s8];
  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
    fs.writeFileSync(path.join(OUT, `slide-${String(i + 1).padStart(2, '0')}.png`), png);
    console.log('ok', i + 1);
  }
  console.log({ v10, v20, v30, v30low, gain });
}
main().catch(e => { console.error(e); process.exit(1); });

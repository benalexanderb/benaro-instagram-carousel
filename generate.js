'use strict';
const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');
  const W = 1080, H = 1350;
  const TODAY = '2026-12-24';
  const OUT = path.join(__dirname, 'output', `carousel_${TODAY}`, 'slides');
  fs.mkdirSync(OUT, { recursive: true });

  const fontDir = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400, 500, 600, 700, 800].flatMap(w => [
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-${w}-normal.woff`)) },
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-ext-${w}-normal.woff`)) },
  ]);
  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'skills/instagram-carousel-skill/templates/benaro-logo.jpg')).toString('base64');

  const C = { bg: '#001f60', text: '#FFFFFF', soft: '#E5E7EB', muted: '#9CA3AF', card: 'rgba(255,255,255,0.1)', border: 'rgba(255,255,255,0.2)', green: '#10B981', red: '#EF4444' };
  const h = (type, props, ...ch) => ({ type, props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch } });
  const F = 'Outfit';
  const t = (text, size, weight, color, extra = {}) => h('span', { style: { display: 'flex', fontSize: `${size}px`, fontWeight: weight, color, fontFamily: F, lineHeight: '1.2', ...extra } }, text);

  const topBar = () => h('div', { style: { display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', marginBottom: '16px' } },
    h('img', { src: logoB64, width: 120, height: 120, style: { borderRadius: '12px', objectFit: 'cover' } }));
  const badge = x => h('div', { style: { display: 'flex', marginBottom: '14px' } },
    h('span', { style: { display: 'flex', fontSize: '20px', fontWeight: 700, letterSpacing: '3px', color: C.text, backgroundColor: C.card, padding: '10px 22px', borderRadius: '12px', fontFamily: F } }, x));
  const headline = (x, size = 58) => t(x, size, 800, C.text, { lineHeight: '1.08', letterSpacing: '-1.5px', marginBottom: '8px' });
  const sub = x => t(x, 28, 500, C.muted, { lineHeight: '1.4', marginTop: '6px' });
  const key = (x, accent = C.text) => h('div', { style: { display: 'flex', alignItems: 'center', gap: '14px', backgroundColor: C.card, borderRadius: '16px', padding: '22px 28px', marginTop: '20px' } },
    h('div', { style: { display: 'flex', width: '6px', minHeight: '40px', backgroundColor: accent, borderRadius: '3px' } }),
    t(x, 26, 600, C.text, { lineHeight: '1.4', flex: '1' }));
  const handle = () => h('div', { style: { display: 'flex', marginTop: '12px' } }, t('@benarofinanzen', 24, 500, C.muted));
  const root = ch => h('div', { style: { display: 'flex', flexDirection: 'column', width: W, height: H, padding: '60px 70px', backgroundColor: C.bg, fontFamily: F } }, ...ch);
  const mid = (...ch) => h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } }, ...ch);
  const leg = (x, c) => h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' } }, h('div', { style: { display: 'flex', width: '18px', height: '18px', borderRadius: '4px', backgroundColor: c } }), t(x, 22, 600, C.soft));
  const svgImg = (svg, w, hh) => h('img', { src: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`, width: w, height: hh });
  const bar = (label, pct, color, valueText, sublabel) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px', backgroundColor: C.card, borderRadius: '16px', padding: '20px 24px' } },
    h('div', { style: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } },
      t(label, 24, 600, C.text, { flex: '1' }), t(valueText, 34, 800, color)),
    h('div', { style: { display: 'flex', height: '18px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '9px' } },
      h('div', { style: { display: 'flex', width: `${pct}%`, height: '18px', backgroundColor: color, borderRadius: '9px' } })),
    sublabel ? t(sublabel, 20, 500, C.muted) : null);

  // 1 HOOK
  const svg1 = `<svg width="900" height="380" viewBox="0 0 900 380" xmlns="http://www.w3.org/2000/svg">
    <line x1="40" y1="340" x2="880" y2="340" stroke="rgba(255,255,255,0.3)" stroke-width="3"/>
    <polyline points="60,280 260,230 460,170 660,110 860,50" fill="none" stroke="#10B981" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="60,290 260,250 460,200 660,150 860,100" fill="none" stroke="#EF4444" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 18"/>
    <polyline points="60,330 260,328 460,326 660,325 860,324" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="8" stroke-linecap="round"/>
    <circle cx="860" cy="50" r="14" fill="#10B981"/><circle cx="860" cy="100" r="14" fill="#EF4444"/><circle cx="860" cy="324" r="14" fill="#FFFFFF"/>
  </svg>`;
  const s1 = root([topBar(), badge('DIE UNSICHTBARE FALLE'),
    headline('Du verdienst mehr. Und bist trotzdem nicht reicher.', 64),
    mid(svgImg(svg1, 900, 380),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '28px', justifyContent: 'center' } },
        leg('Einkommen', C.green), leg('Ausgaben', C.red), leg('Sparrate', C.soft))),
    key('Das nennt sich Lifestyle-Inflation.', C.red), handle()]);

  // 2 WAS IST DAS
  const step = (label, inc, exp) => h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center', gap: '10px' } },
    h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '10px', height: '300px' } },
      h('div', { style: { display: 'flex', width: '70px', height: `${inc}px`, backgroundColor: C.green, borderRadius: '10px' } }),
      h('div', { style: { display: 'flex', width: '70px', height: `${exp}px`, backgroundColor: C.red, borderRadius: '10px' } })),
    t(label, 22, 600, C.soft));
  const s2 = root([topBar(), badge('DAS PASSIERT LEISE'),
    headline('Mehr Gehalt, mehr Ausgaben', 60),
    sub('Jede Erhöhung wird still und leise mit ausgegeben.'),
    mid(h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px', backgroundColor: C.card, borderRadius: '20px', padding: '30px 20px' } },
      step('Berufsstart', 120, 110), step('Nach 3 Jahren', 190, 180), step('Nach 6 Jahren', 250, 244), step('Nach 10 Jahren', 300, 296)),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '28px', justifyContent: 'center' } },
        leg('Netto-Einkommen', C.green), leg('Ausgaben', C.red))),
    key('Ergebnis: Das Einkommen steigt, die Sparrate bleibt gleich.', C.red), handle()]);

  // 3 TYPISCHE SCHLEICHER
  const cardItem = (icon, title, text) => h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', gap: '10px', backgroundColor: C.card, borderRadius: '20px', padding: '26px', border: '1px solid rgba(255,255,255,0.12)' } },
    t(icon, 44, 800, C.green), t(title, 28, 700, C.text), t(text, 22, 500, C.muted, { lineHeight: '1.35' }));
  const s3 = root([topBar(), badge('ERKENNST DU DICH WIEDER?'),
    headline('Die 4 typischen Gehaltserhöhungs-Fallen', 52),
    mid(h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px' } },
        cardItem('01', 'Größere Wohnung', 'Mehr Miete, mehr Nebenkosten, mehr Möbel.'),
        cardItem('02', 'Neues Auto', 'Leasingrate statt Rücklage.')),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px' } },
        cardItem('03', 'Öfter auswärts', 'Aus „ab und zu" wird „jede Woche".'),
        cardItem('04', 'Abo-Dschungel', 'Kleine Beträge, die sich stapeln.'))),
    key('Jede Entscheidung ist einzeln harmlos. Zusammen kosten sie dein Vermögen.'), handle()]);

  // 4 RECHENBEISPIEL
  const s4 = root([topBar(), badge('DIE RECHNUNG'),
    headline('400 € mehr netto – was daraus in 20 Jahren wird', 50),
    mid(bar('Alles ausgeben', 1, C.red, '0 €', 'Konsum steigt, Vermögen bleibt gleich'),
      bar('Hälfte investieren (200 €/Monat)', 50, C.soft, 'ca. 104.000 €', 'Davon selbst eingezahlt: 48.000 €'),
      bar('Alles investieren (400 €/Monat)', 100, C.green, 'ca. 208.000 €', 'Davon selbst eingezahlt: 96.000 €')),
    key('Annahme: 7 % Rendite p.a., 20 Jahre. Keine Garantie, nur Beispiel.', C.green), handle()]);

  // 5 DIE 50/50 REGEL
  const svg5 = `<svg width="900" height="170" viewBox="0 0 900 170" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="20" width="450" height="130" rx="20" fill="#10B981"/>
    <rect x="450" y="20" width="450" height="130" rx="20" fill="rgba(255,255,255,0.2)"/>
    <rect x="430" y="20" width="40" height="130" fill="#001f60"/>
  </svg>`;
  const s5 = root([topBar(), badge('DER EINFACHSTE TRICK'),
    headline('Die 50/50-Regel für jede Gehaltserhöhung', 54),
    mid(svgImg(svg5, 900, 170),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', gap: '8px', backgroundColor: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.35)', borderRadius: '18px', padding: '24px' } },
          t('50 % INVESTIEREN', 20, 700, C.green, { letterSpacing: '2px' }), t('Per Dauerauftrag in einen ETF-Sparplan', 26, 600, C.text, { lineHeight: '1.3' })),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', gap: '8px', backgroundColor: C.card, borderRadius: '18px', padding: '24px' } },
          t('50 % GENIESSEN', 20, 700, C.soft, { letterSpacing: '2px' }), t('Lebensqualität darf mitwachsen', 26, 600, C.text, { lineHeight: '1.3' })))),
    key('Du verzichtest auf nichts und baust trotzdem Vermögen auf.', C.green), handle()]);

  // 6 3 SCHRITTE
  const stepRow = (n, title, text, pct) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: C.card, borderRadius: '18px', padding: '22px 28px' } },
    h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '18px' } },
      t(n, 40, 800, pct === 100 ? C.green : C.text, { minWidth: '62px' }),
      h('div', { style: { display: 'flex', flexDirection: 'column', flex: '1', gap: '4px' } }, t(title, 28, 700, C.text), t(text, 22, 500, C.muted, { lineHeight: '1.3' }))),
    h('div', { style: { display: 'flex', height: '6px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '3px' } },
      h('div', { style: { display: 'flex', width: `${pct}%`, height: '6px', backgroundColor: pct === 100 ? C.green : C.text, borderRadius: '3px' } })));
  const s6 = root([topBar(), badge('SO GEHT\'S'),
    headline('3 Schritte gegen Lifestyle-Inflation', 54),
    mid(stepRow('01', 'Sparrate sofort erhöhen', 'Am Tag der Gehaltserhöhung, nicht „irgendwann".', 33),
      stepRow('02', 'Automatisieren', 'Dauerauftrag zum Gehaltseingang. Was du nicht siehst, gibst du nicht aus.', 66),
      stepRow('03', 'Abos & Fixkosten prüfen', 'Einmal im Jahr ausmisten, am besten jetzt zum Jahreswechsel.', 100)),
    key('Wer die Rate erhöht, bevor das Geld auf dem Konto ist, spart garantiert.', C.green), handle()]);

  // 7 TAKEAWAYS
  const take = (n, x) => h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '18px', backgroundColor: C.card, borderRadius: '18px', padding: '26px 28px' } },
    t(n, 40, 800, C.green, { minWidth: '60px' }), t(x, 26, 600, C.text, { lineHeight: '1.3', flex: '1' }));
  const s7 = root([topBar(), badge('DEINE 3 TAKEAWAYS'), headline('Das nimmst du mit', 58),
    mid(take('01', 'Mehr Einkommen heißt nicht automatisch mehr Vermögen.'),
      take('02', 'Teile jede Erhöhung auf: die Hälfte geht in den Sparplan.'),
      take('03', 'Automatisiere die Sparrate, bevor du das Geld siehst.')),
    key('Kleine Entscheidungen heute, sechsstelliges Plus in 20 Jahren.', C.green), handle()]);

  // 8 CTA
  const s8 = root([
    h('div', { style: { display: 'flex', flexDirection: 'column', flex: '1', alignItems: 'center', justifyContent: 'center', gap: '30px' } },
      h('img', { src: logoB64, width: 120, height: 120, style: { borderRadius: '12px', objectFit: 'cover' } }),
      badge('DEIN NÄCHSTER SCHRITT'),
      t('Wie viel von deiner letzten Gehaltserhöhung hast du gespart?', 52, 800, C.text, { textAlign: 'center', justifyContent: 'center', lineHeight: '1.15', letterSpacing: '-1.5px' }),
      t('Schreib es in die Kommentare', 28, 500, C.muted, { textAlign: 'center' }),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '14px' } },
        ...['0 %', '25 %', '50 %', 'Mehr'].map(x => h('div', { style: { display: 'flex', backgroundColor: C.card, borderRadius: '50px', padding: '14px 28px' } }, t(x, 24, 600, C.text))))),
    h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' } },
      t('Speichern nicht vergessen und folge uns:', 26, 600, C.muted), t('@benarofinanzen', 28, 700, C.text))]);

  const slides = [s1, s2, s3, s4, s5, s6, s7, s8];
  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
    const p = path.join(OUT, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(p, png);
    console.log('OK', p);
  }
}
main().catch(e => { console.error('Fehler:', e); process.exit(1); });

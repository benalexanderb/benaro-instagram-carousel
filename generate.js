'use strict';
const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');

  const W = 1080, H = 1350;
  const TODAY = '2026-12-18';
  const OUTPUT_DIR = path.join(__dirname, 'output', `carousel_${TODAY}`, 'slides');

  const fontDir = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400, 500, 600, 700, 800].flatMap(w => [
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-${w}-normal.woff`)) },
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-ext-${w}-normal.woff`)) },
  ]);

  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(
    path.join(__dirname, 'skills/instagram-carousel-skill/templates/benaro-logo.jpg')
  ).toString('base64');

  const C = {
    bg: '#001F61',
    bgDark: '#001542',
    text: '#FFFFFF',
    textSoft: '#E5E7EB',
    textMuted: '#9CA3AF',
    cardBg: 'rgba(255,255,255,0.1)',
    border: 'rgba(255,255,255,0.2)',
    green: '#10B981',
    red: '#EF4444',
  };

  const h = (type, props, ...ch) => ({
    type,
    props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch }
  });

  function logo() {
    return h('img', {
      src: logoB64,
      width: 100,
      height: 100,
      style: { borderRadius: '12px', objectFit: 'cover' }
    });
  }

  function topBar(dark = false) {
    return h('div', {
      style: { display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', marginBottom: '16px' }
    }, logo());
  }

  function badge(text) {
    return h('div', { style: { display: 'flex', marginBottom: '14px' } },
      h('span', {
        style: {
          display: 'flex', fontSize: '20px', fontWeight: 700, letterSpacing: '3px',
          color: C.text, backgroundColor: C.cardBg, padding: '10px 22px', borderRadius: '12px',
          fontFamily: 'Outfit'
        }
      }, text)
    );
  }

  function headline(text, size = 64) {
    return h('span', {
      style: {
        fontSize: `${size}px`, fontWeight: 800, color: C.text,
        lineHeight: '1.08', letterSpacing: '-1.5px', marginBottom: '8px',
        fontFamily: 'Outfit'
      }
    }, text);
  }

  function subline(text) {
    return h('span', {
      style: {
        fontSize: '28px', fontWeight: 500, color: C.textMuted,
        lineHeight: '1.5', marginTop: '8px', fontFamily: 'Outfit'
      }
    }, text);
  }

  function keyLearning(text, accent = C.text) {
    return h('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: '14px',
        backgroundColor: C.cardBg, borderRadius: '16px', padding: '22px 28px', marginTop: '20px'
      }
    },
      h('div', { style: { display: 'flex', width: '6px', minHeight: '40px', backgroundColor: accent, borderRadius: '3px' } }),
      h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.4', fontFamily: 'Outfit' } }, text)
    );
  }

  function igHandle() {
    return h('div', { style: { display: 'flex', marginTop: '12px' } },
      h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, '@benarofinanzen')
    );
  }

  function slideRoot(bgColor, children) {
    return h('div', {
      style: {
        display: 'flex', flexDirection: 'column', width: W, height: H,
        padding: '60px 70px', backgroundColor: bgColor, fontFamily: 'Outfit'
      }
    }, ...children);
  }

  const svgSrc = s => `data:image/svg+xml;base64,${Buffer.from(s).toString('base64')}`;
  const txt = (t, size, weight, color, extra = {}) =>
    h('span', { style: { fontSize: `${size}px`, fontWeight: weight, color, fontFamily: 'Outfit', lineHeight: '1.2', ...extra } }, t);
  const center = (...ch) => h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '24px' } }, ...ch);
  const card = (...ch) => h('div', { style: { display: 'flex', flexDirection: 'column', backgroundColor: C.cardBg, borderRadius: '24px', padding: '32px', gap: '10px' } }, ...ch);
  const cardR = (...ch) => h('div', { style: { display: 'flex', flexDirection: 'column', backgroundColor: C.cardBg, borderRadius: '24px', padding: '32px', gap: '10px', flex: '1' } }, ...ch);
  const bar = (label, value, pct, color) => h('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
    h('div', { style: { display: 'flex', justifyContent: 'space-between' } }, txt(label, 28, 600, C.text), txt(value, 32, 800, color)),
    h('div', { style: { display: 'flex', width: '100%', height: '44px', backgroundColor: C.cardBg, borderRadius: '12px' } },
      h('div', { style: { display: 'flex', width: `${Math.max(pct, 1)}%`, height: '44px', backgroundColor: color, borderRadius: '12px' } })));

  // 1 HOOK – Linienchart: Einkommen steigt, Sparbetrag flach
  const svg1 = `<svg width="940" height="380" viewBox="0 0 940 380" xmlns="http://www.w3.org/2000/svg">
    <line x1="40" y1="340" x2="920" y2="340" stroke="rgba(255,255,255,0.3)" stroke-width="3"/>
    <polyline points="40,300 220,260 400,210 580,150 760,90 900,40" fill="none" stroke="#10B981" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="40,320 220,318 400,320 580,317 760,319 900,318" fill="none" stroke="#EF4444" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="900" cy="40" r="14" fill="#10B981"/><circle cx="900" cy="318" r="14" fill="#EF4444"/>
  </svg>`;
  const slide1 = slideRoot(C.bg, [
    topBar(), badge('DIE GEHALTSFALLE'),
    headline('Du verdienst mehr. Und bist trotzdem nicht reicher.', 72),
    center(
      h('img', { src: svgSrc(svg1), width: 940, height: 380 }),
      h('div', { style: { display: 'flex', gap: '40px' } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '12px' } }, h('div', { style: { display: 'flex', width: '28px', height: '12px', backgroundColor: C.green, borderRadius: '6px' } }), txt('Gehalt', 26, 600, C.text)),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '12px' } }, h('div', { style: { display: 'flex', width: '28px', height: '12px', backgroundColor: C.red, borderRadius: '6px' } }), txt('Gespartes', 26, 600, C.text)))),
    keyLearning('Name der Falle: Lifestyle-Inflation.', C.red), igHandle(),
  ]);

  // 2 Definition
  const slide2 = slideRoot(C.bg, [
    topBar(), badge('LIFESTYLE-INFLATION'),
    headline('Jede Gehaltserhöhung wird sofort wieder ausgegeben.', 60),
    center(
      h('div', { style: { display: 'flex', gap: '20px', alignItems: 'stretch' } },
        cardR(txt('VORHER', 22, 700, C.textMuted, { letterSpacing: '2px' }), txt('3.000 €', 60, 800, C.text), txt('Gehalt netto', 26, 500, C.textMuted)),
        h('div', { style: { display: 'flex', alignItems: 'center' } }, h('img',{src:svgSrc('<svg width="56" height="56" viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg"><path d="M8 28h38M30 12l16 16-16 16" fill="none" stroke="#10B981" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>'),width:56,height:56})),
        cardR(txt('NACHHER', 22, 700, C.textMuted, { letterSpacing: '2px' }), txt('3.500 €', 60, 800, C.green), txt('Gehalt netto', 26, 500, C.textMuted))),
      card(txt('Und der Kontostand?', 30, 700, C.text), txt('Am Monatsende bleibt wieder nichts übrig. Die Ausgaben sind mitgewachsen.', 28, 500, C.textSoft, { lineHeight: '1.4' }))),
    keyLearning('Nicht das Einkommen macht reich, sondern die Sparquote.'), igHandle(),
  ]);

  // 3 Schleichwege
  const item = (icon, t, s) => cardR(txt(icon, 56, 700, C.text), txt(t, 30, 700, C.text), txt(s, 24, 500, C.textMuted, { lineHeight: '1.3' }));
  const slide3 = slideRoot(C.bg, [
    topBar(), badge('SO SCHLEICHT SICH ES EIN'),
    headline('Vier Posten, die leise mitwachsen.', 62),
    center(
      h('div', { style: { display: 'flex', gap: '20px' } }, item('1', 'Wohnung', 'Größer, schöner, teurer'), item('2', 'Auto', 'Neuwagen statt Gebrauchtwagen')),
      h('div', { style: { display: 'flex', gap: '20px' } }, item('3', 'Abos', 'Ein Dienst mehr, jeden Monat'), item('4', 'Alltag', 'Lieferdienst und Restaurant'))),
    keyLearning('Kein Posten ist teuer. Zusammen fressen sie die Erhöhung auf.', C.red), igHandle(),
  ]);

  // 4 Rechnung
  const slide4 = slideRoot(C.bg, [
    topBar(), badge('DIE RECHNUNG'),
    headline('500 € mehr im Monat. 30 Jahre. Zwei Wege.', 60),
    center(
      bar('Erhöhung ausgeben', '0 €', 0, C.red),
      bar('Erhöhung investieren', 'ca. 610.000 €', 100, C.green),
      txt('Beispielrechnung: 500 € monatlich, 7 % Rendite p.a. angenommen, 30 Jahre. Eingezahlt: 180.000 €.', 24, 500, C.textMuted, { lineHeight: '1.4' })),
    keyLearning('Der Zinseszins macht aus 180.000 € Einzahlung ein Vermögen.', C.green), igHandle(),
  ]);

  // 5 Regel
  const slide5 = slideRoot(C.bg, [
    topBar(), badge('DIE 50-%-REGEL'),
    headline('Die Hälfte jeder Erhöhung gehört dir. Für später.', 60),
    center(
      h('div', { style: { display: 'flex', width: '100%', height: '120px', borderRadius: '24px' } },
        h('div', { style: { display: 'flex', flex: '1', backgroundColor: C.green, borderRadius: '24px 0 0 24px', alignItems: 'center', justifyContent: 'center' } }, txt('50 % sparen', 34, 800, C.text)),
        h('div', { style: { display: 'flex', flex: '1', backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: '0 24px 24px 0', alignItems: 'center', justifyContent: 'center' } }, txt('50 % leben', 34, 800, C.text))),
      h('div', { style: { display: 'flex', gap: '20px' } },
        cardR(txt('+500 € Erhöhung', 28, 700, C.text), txt('250 € in den ETF-Sparplan', 28, 600, C.green), txt('250 € für mehr Lebensqualität', 28, 600, C.textSoft)),
        cardR(txt('Nach 30 Jahren', 28, 700, C.text), txt('ca. 305.000 €', 44, 800, C.green), txt('bei 7 % p.a. (Annahme)', 24, 500, C.textMuted)))),
    keyLearning('Du genießt mehr und baust trotzdem Vermögen auf.', C.green), igHandle(),
  ]);

  // 6 Automatisieren
  const step = (n, t, s) => h('div', { style: { display: 'flex', alignItems: 'center', gap: '24px', backgroundColor: C.cardBg, borderRadius: '24px', padding: '28px 32px' } },
    h('div', { style: { display: 'flex', width: '72px', height: '72px', borderRadius: '36px', backgroundColor: C.green, alignItems: 'center', justifyContent: 'center' } }, txt(n, 36, 800, C.text)),
    h('div', { style: { display: 'flex', flexDirection: 'column', gap: '6px', flex: '1' } }, txt(t, 32, 700, C.text), txt(s, 25, 500, C.textMuted, { lineHeight: '1.3' })));
  const slide6 = slideRoot(C.bg, [
    topBar(), badge('DER EINFACHSTE TRICK'),
    headline('Spare, bevor du es spürst.', 66),
    center(
      step('1', 'Erhöhung kommt an', 'Erst den neuen Betrag festhalten.'),
      step('2', 'Dauerauftrag anlegen', 'Am Zahltag direkt in den Sparplan.'),
      step('3', 'Den Rest ausgeben', 'Ohne schlechtes Gewissen.')),
    keyLearning('Was nie auf dem Girokonto liegt, wird nicht ausgegeben.', C.green), igHandle(),
  ]);

  // 7 Caveat
  const slide7 = slideRoot(C.bg, [
    topBar(), badge('FAIRERWEISE'),
    headline('Das heißt nicht: nie wieder gönnen.', 62),
    center(
      h('div', { style: { display: 'flex', gap: '20px' } },
        cardR(txt('Falle', 30, 800, C.red), txt('Alles sofort ausgeben, ohne Plan', 28, 600, C.text), txt('Sparquote sinkt mit jeder Erhöhung', 24, 500, C.textMuted)),
        cardR(txt('Plan', 30, 800, C.green), txt('Bewusst entscheiden, was bleibt', 28, 600, C.text), txt('Sparquote wächst mit dem Gehalt', 24, 500, C.textMuted))),
      card(txt('Wichtig', 28, 700, C.text), txt('Renditen von 7 % sind eine Annahme, keine Garantie. Börsenkurse schwanken. Das ist keine Anlageberatung.', 25, 500, C.textSoft, { lineHeight: '1.4' }))),
    keyLearning('Entscheidend ist, dass du bewusst entscheidest.', C.red), igHandle(),
  ]);

  // 8 CTA
  const slide8 = slideRoot(C.bg, [
    topBar(), badge('DEIN NÄCHSTER SCHRITT'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '28px' } },
      headline('Wie viel von deiner letzten Erhöhung hast du gespart?', 68),
      h('div', { style: { display: 'flex', gap: '16px' } },
        h('div', { style: { display: 'flex', backgroundColor: C.cardBg, borderRadius: '50px', padding: '14px 28px' } }, txt('0 %', 28, 700, C.red)),
        h('div', { style: { display: 'flex', backgroundColor: C.cardBg, borderRadius: '50px', padding: '14px 28px' } }, txt('50 %', 28, 700, C.green)),
        h('div', { style: { display: 'flex', backgroundColor: C.cardBg, borderRadius: '50px', padding: '14px 28px' } }, txt('100 %', 28, 700, C.green))),
      subline('Schreib es in die Kommentare und speichere dir den Post für die nächste Gehaltsverhandlung.')),
    h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
      txt('Folge uns für mehr Finanzwissen:', 26, 600, C.textMuted), txt('@benarofinanzen', 30, 700, C.text)),
  ]);

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
    const p = path.join(OUTPUT_DIR, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(p, png);
    console.log('OK', p);
  }
}
main().catch(e => { console.error('Fehler:', e); process.exit(1); });

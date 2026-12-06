'use strict';
const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');

  const W = 1080, H = 1350;
  const TODAY = '2026-12-06';
  const OUTPUT_DIR = path.join(__dirname, 'output', `carousel_${TODAY}`, 'slides');

  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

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

  function topBar() {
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

  function keyLearning(text, accent) {
    const accentColor = accent || C.text;
    return h('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: '14px',
        backgroundColor: C.cardBg, borderRadius: '16px', padding: '22px 28px', marginTop: '20px'
      }
    },
      h('div', { style: { display: 'flex', width: '6px', minHeight: '40px', backgroundColor: accentColor, borderRadius: '3px' } }),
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

  // ─── SLIDE 1: HOOK — Stat Hero ────────────────────────────────────────────────
  // Visuelle Hintergrund-SVG: Eurowährungssymbol + Zinsstrahl
  const svgHook = `<svg width="860" height="280" viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg">
    <circle cx="430" cy="140" r="130" fill="rgba(239,68,68,0.06)" stroke="rgba(239,68,68,0.15)" stroke-width="2"/>
    <circle cx="430" cy="140" r="90" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.2)" stroke-width="2"/>
    <line x1="80" y1="140" x2="740" y2="140" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="8 8"/>
    <line x1="430" y1="20" x2="430" y2="260" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="8 8"/>
    <circle cx="200" cy="90" r="8" fill="rgba(239,68,68,0.5)"/>
    <circle cx="310" cy="110" r="6" fill="rgba(239,68,68,0.4)"/>
    <circle cx="550" cy="80" r="10" fill="rgba(239,68,68,0.6)"/>
    <circle cx="660" cy="60" r="8" fill="rgba(239,68,68,0.5)"/>
    <path d="M 160 170 Q 240 110 320 125 Q 400 140 480 100 Q 560 55 660 60" fill="none" stroke="rgba(239,68,68,0.5)" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
  const svgHookSrc = `data:image/svg+xml;base64,${Buffer.from(svgHook).toString('base64')}`;

  const slide1 = slideRoot(C.bg, [
    topBar(),
    badge('ACHTUNG — DAS KOSTET DICH GELD'),
    headline('Dein Girokonto kassiert gerade 11,5 % Zinsen', 56),
    subline('Der teuerste Kredit — und du merkst ihn kaum.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '16px' } },
      h('img', { src: svgHookSrc, width: 860, height: 280, style: { objectFit: 'contain' } }),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '24px', justifyContent: 'center', alignItems: 'flex-end' } },
        h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' } },
          h('span', { style: { fontSize: '110px', fontWeight: 800, color: C.red, lineHeight: '1', fontFamily: 'Outfit' } }, '11,5'),
          h('span', { style: { fontSize: '44px', fontWeight: 800, color: C.red, lineHeight: '1', fontFamily: 'Outfit' } }, '% Zinsen p.a.')
        )
      ),
      h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px', backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: '14px', padding: '14px 28px' } },
        h('div', { style: { display: 'flex', width: '10px', height: '10px', borderRadius: '5px', backgroundColor: C.red } }),
        h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' } }, 'Durchschnittlicher Dispo-Zins in Deutschland 2026')
      )
    ),
    keyLearning('40 Millionen Girokonten haben eine aktive Dispo-Funktion — viele unbewusst genutzt.', C.red),
    igHandle(),
  ]);

  // ─── SLIDE 2: KONTEXT — Bar Chart (Kosten bei unterschiedlichen Dispo-Beträgen) ──
  // Stacked bars: 1K / 2K / 5K Dispo über 12 Monate
  const svgBars = `<svg width="860" height="300" viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg">
    <rect x="60" y="0" width="860" height="300" fill="none"/>
    <line x1="60" y1="280" x2="820" y2="280" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
    <line x1="60" y1="0" x2="60" y2="280" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
    <rect x="100" y="230" width="140" height="50" rx="8" fill="rgba(239,68,68,0.3)" stroke="rgba(239,68,68,0.5)" stroke-width="1"/>
    <rect x="360" y="166" width="140" height="114" rx="8" fill="rgba(239,68,68,0.5)" stroke="rgba(239,68,68,0.6)" stroke-width="1"/>
    <rect x="600" y="20" width="140" height="260" rx="8" fill="rgba(239,68,68,0.75)" stroke="rgba(239,68,68,0.9)" stroke-width="1"/>
    <line x1="60" y1="166" x2="820" y2="166" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="6 6"/>
    <line x1="60" y1="90" x2="820" y2="90" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="6 6"/>
  </svg>`;
  const svgBarsSrc = `data:image/svg+xml;base64,${Buffer.from(svgBars).toString('base64')}`;

  const slide2 = slideRoot(C.bgDark, [
    topBar(),
    badge('DAS KOSTET ES WIRKLICH'),
    headline('So viel zahlt dein Dispo pro Jahr', 56),
    subline('Zinsen die still und leise dein Geld auffressen.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '12px' } },
      h('img', { src: svgBarsSrc, width: 860, height: 300, style: { objectFit: 'contain' } }),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '14px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(239,68,68,0.08)', borderRadius: '16px', padding: '18px', border: '1px solid rgba(239,68,68,0.2)' } },
          h('span', { style: { fontSize: '36px', fontWeight: 800, color: C.red, fontFamily: 'Outfit' } }, '115 EUR'),
          h('span', { style: { fontSize: '20px', fontWeight: 600, color: C.textMuted, fontFamily: 'Outfit' } }, 'bei 1.000 EUR Dispo'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'pro Jahr')
        ),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(239,68,68,0.12)', borderRadius: '16px', padding: '18px', border: '1px solid rgba(239,68,68,0.3)' } },
          h('span', { style: { fontSize: '36px', fontWeight: 800, color: C.red, fontFamily: 'Outfit' } }, '230 EUR'),
          h('span', { style: { fontSize: '20px', fontWeight: 600, color: C.textMuted, fontFamily: 'Outfit' } }, 'bei 2.000 EUR Dispo'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'pro Jahr')
        ),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(239,68,68,0.18)', borderRadius: '16px', padding: '18px', border: '1px solid rgba(239,68,68,0.5)' } },
          h('span', { style: { fontSize: '36px', fontWeight: 800, color: C.red, fontFamily: 'Outfit' } }, '575 EUR'),
          h('span', { style: { fontSize: '20px', fontWeight: 600, color: C.textMuted, fontFamily: 'Outfit' } }, 'bei 5.000 EUR Dispo'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'pro Jahr')
        )
      )
    ),
    keyLearning('Zum Vergleich: Ein ETF-Sparplan mit 100 EUR/Monat bringt dir im Schnitt 700 EUR Rendite pro Jahr.', C.red),
    igHandle(),
  ]);

  // ─── SLIDE 3: DIE FALLE — Kontrast-Karten (Dispo als kurze Lösung) ───────────
  const slide3 = slideRoot(C.bg, [
    topBar(),
    badge('DIE DISPO-FALLE'),
    headline('Warum du nicht rauskommst', 60),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } },
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '14px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', gap: '14px', border: '1px solid rgba(255,255,255,0.1)' } },
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.textMuted, fontFamily: 'Outfit' } }, 'DU DENKST'),
          h('div', { style: { display: 'flex', width: '100%', height: '3px', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: '2px' } }),
          h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, '"Ich nutze ihn nur kurz"'),
          h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, '"Nächsten Monat gleich ich das aus"'),
          h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, '"Die paar Zinsen sind minimal"')
        ),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: '20px', padding: '28px', gap: '14px', border: '1px solid rgba(239,68,68,0.3)' } },
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.red, fontFamily: 'Outfit' } }, 'DIE REALITÄT'),
          h('div', { style: { display: 'flex', width: '100%', height: '3px', backgroundColor: C.red, borderRadius: '2px' } }),
          h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.4', fontFamily: 'Outfit' } }, '67 % nutzen ihn seit über 3 Monaten'),
          h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Das nächste Gehalt füllt ihn kaum auf'),
          h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.4', fontFamily: 'Outfit' } }, '11,5 % laufen still weiter')
        )
      ),
      h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px', backgroundColor: 'rgba(239,68,68,0.08)', borderRadius: '14px', padding: '16px 24px' } },
        h('div', { style: { display: 'flex', width: '10px', height: '10px', borderRadius: '5px', backgroundColor: C.red } }),
        h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Das Gehalt kommt — aber der Dispo bleibt. Monat für Monat.')
      )
    ),
    keyLearning('Der Dispo ist kein Puffer. Er ist ein Kredit zu Wucherzinsen.', C.red),
    igHandle(),
  ]);

  // ─── SLIDE 4: WENDEPUNKT — Dispo vs. Ratenkredit ─────────────────────────────
  const slide4 = slideRoot(C.bgDark, [
    topBar(),
    badge('DER BESSERE WEG'),
    headline('Dispo vs. Ratenkredit: Das ist der Unterschied', 50),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } },
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '14px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: '20px', padding: '28px', gap: '12px', border: '1px solid rgba(239,68,68,0.3)' } },
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.red, fontFamily: 'Outfit' } }, 'DISPOKREDIT'),
          h('div', { style: { display: 'flex', width: '100%', height: '3px', backgroundColor: C.red, borderRadius: '2px' } }),
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.red, fontFamily: 'Outfit' } }, '11,5 % p.a.'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Flexibel, aber teuer'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Keine Laufzeit'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Kein Tilgungsplan')
        ),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '20px', padding: '28px', gap: '12px', border: '1px solid rgba(16,185,129,0.3)' } },
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.green, fontFamily: 'Outfit' } }, 'RATENKREDIT'),
          h('div', { style: { display: 'flex', width: '100%', height: '3px', backgroundColor: C.green, borderRadius: '2px' } }),
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, 'ab 6 % p.a.'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.text, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Feste monatliche Rate'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.text, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Klares Laufzeitende'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.text, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Strukturierte Entschuldung')
        )
      ),
      h('div', { style: { display: 'flex', flexDirection: 'column', backgroundColor: 'rgba(16,185,129,0.08)', borderRadius: '18px', padding: '22px 28px', gap: '8px', border: '1px solid rgba(16,185,129,0.2)' } },
        h('span', { style: { fontSize: '22px', fontWeight: 700, color: C.green, letterSpacing: '2px', fontFamily: 'Outfit' } }, 'RECHENBEISPIEL'),
        h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.5', fontFamily: 'Outfit' } }, '2.000 EUR Schulden über 12 Monate:'),
        h('div', { style: { display: 'flex', flexDirection: 'row', gap: '24px' } },
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.red, fontFamily: 'Outfit' } }, 'Dispo: 230 EUR Zinsen'),
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.green, fontFamily: 'Outfit' } }, 'Ratenkredit: ca. 65 EUR Zinsen')
        )
      )
    ),
    keyLearning('Ratenkredit statt Dispo spart dir bei 2.000 EUR rund 165 EUR Zinsen im Jahr.', C.green),
    igHandle(),
  ]);

  // ─── SLIDE 5: 3 WEGE RAUS — Nummerierte Schritte ─────────────────────────────
  const steps = [
    { num: '01', text: 'Schulden benennen: Wie oft und wie tief bist du im Dispo?', pct: 33 },
    { num: '02', text: 'Dispo durch günstigen Ratenkredit ablösen — spart sofort Zinsen', pct: 66 },
    { num: '03', text: 'Puffer aufbauen: 1 Monatsgehalt auf Tagesgeldkonto als Notreserve', pct: 100 },
  ];

  const slide5 = slideRoot(C.bg, [
    topBar(),
    badge('DEIN AKTIONSPLAN'),
    headline('3 Schritte raus aus dem Dispo', 58),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      ...steps.map(s =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', gap: '10px',
            padding: '22px 28px', backgroundColor: C.cardBg, borderRadius: '18px'
          }
        },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '18px' } },
            h('span', { style: { fontSize: '38px', fontWeight: 800, color: s.pct === 100 ? C.green : 'rgba(255,255,255,0.4)', minWidth: '56px', fontFamily: 'Outfit' } }, s.num),
            h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.3', fontFamily: 'Outfit' } }, s.text)
          ),
          h('div', { style: { display: 'flex', height: '6px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' } },
            h('div', { style: { display: 'flex', width: `${s.pct}%`, height: '6px', backgroundColor: s.pct === 100 ? C.green : 'rgba(255,255,255,0.4)', borderRadius: '3px' } })
          )
        )
      ),
      h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px', backgroundColor: 'rgba(16,185,129,0.08)', borderRadius: '14px', padding: '16px 24px' } },
        h('div', { style: { display: 'flex', width: '10px', height: '10px', borderRadius: '5px', backgroundColor: C.green } }),
        h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' } }, 'Schritt 1 dauert 15 Minuten. Fang heute damit an.')
      )
    ),
    keyLearning('Sobald der Puffer steht, greifst du nie wieder auf den Dispo zurück.', C.green),
    igHandle(),
  ]);

  // ─── SLIDE 6: PRINZIP — Schneeball-Methode (Arrow Flow) ──────────────────────
  const svgArrow = `<svg width="860" height="60" viewBox="0 0 860 60" xmlns="http://www.w3.org/2000/svg">
    <line x1="0" y1="30" x2="800" y2="30" stroke="rgba(16,185,129,0.4)" stroke-width="3" stroke-dasharray="12 6"/>
    <polygon points="800,20 820,30 800,40" fill="rgba(16,185,129,0.6)"/>
  </svg>`;
  const svgArrowSrc = `data:image/svg+xml;base64,${Buffer.from(svgArrow).toString('base64')}`;

  const flowSteps = [
    { label: 'Schritt 1', text: 'Dispo ablösen', color: 'rgba(239,68,68,0.15)', border: 'rgba(239,68,68,0.4)', textColor: C.textSoft },
    { label: 'Schritt 2', text: 'Zinsen sparen', color: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.15)', textColor: C.textSoft },
    { label: 'Schritt 3', text: 'Puffer aufbauen', color: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.15)', textColor: C.textSoft },
    { label: 'Schritt 4', text: 'Investieren', color: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.4)', textColor: C.green },
  ];

  const slide6 = slideRoot(C.bgDark, [
    topBar(),
    badge('DAS GROSSE BILD'),
    headline('Vom Dispo zum Depot — der Weg', 58),
    subline('Wer Schulden tilgt, befreit Kapital für Investments.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '24px' } },
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '12px', alignItems: 'stretch' } },
        ...flowSteps.map((s, i) =>
          h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', gap: '10px', backgroundColor: s.color, borderRadius: '18px', padding: '22px 18px', border: `1px solid ${s.border}`, alignItems: 'center' } },
            h('span', { style: { fontSize: '18px', fontWeight: 700, letterSpacing: '2px', color: C.textMuted, fontFamily: 'Outfit' } }, s.label),
            h('div', { style: { display: 'flex', width: '100%', height: '2px', backgroundColor: s.border, borderRadius: '1px' } }),
            h('span', { style: { fontSize: '24px', fontWeight: 700, color: s.textColor, textAlign: 'center', lineHeight: '1.3', fontFamily: 'Outfit' } }, s.text)
          )
        )
      ),
      h('img', { src: svgArrowSrc, width: 860, height: 60, style: { objectFit: 'contain' } }),
      h('div', { style: { display: 'flex', flexDirection: 'column', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '18px', padding: '24px 28px', gap: '10px', border: '1px solid rgba(16,185,129,0.25)' } },
        h('span', { style: { fontSize: '24px', fontWeight: 700, color: C.green, letterSpacing: '1px', fontFamily: 'Outfit' } }, 'DAS ZIEL'),
        h('div', { style: { display: 'flex', height: '2px', backgroundColor: 'rgba(16,185,129,0.4)', borderRadius: '1px' } }),
        h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.5', fontFamily: 'Outfit' } }, 'Die 11,5 % Zinsen die du sparst, investierst du in einen ETF-Sparplan — und lässt dein Geld endlich für dich arbeiten.')
      )
    ),
    keyLearning('Erst schuldenfrei werden, dann investieren — in dieser Reihenfolge.'),
    igHandle(),
  ]);

  // ─── SLIDE 7: TAKEAWAYS ───────────────────────────────────────────────────────
  const learnings = [
    { num: '01', text: 'Dispo-Zins: 11,5 % — der teuerste Alltagskredit den es gibt', pct: 33 },
    { num: '02', text: 'Ratenkredit statt Dispo: bis zu 165 EUR Ersparnis pro Jahr', pct: 66 },
    { num: '03', text: 'Notgroschen aufbauen: 1 Monatsgehalt auf Tagesgeldkonto', pct: 100 },
  ];

  const slide7 = slideRoot(C.bg, [
    topBar(),
    badge('DEINE 3 TAKEAWAYS'),
    headline('Das nimmst du mit', 62),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      ...learnings.map(l =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', gap: '10px',
            padding: '24px 28px', backgroundColor: C.cardBg, borderRadius: '18px'
          }
        },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '18px' } },
            h('span', { style: { fontSize: '40px', fontWeight: 800, color: l.pct === 100 ? C.green : C.text, minWidth: '60px', fontFamily: 'Outfit' } }, l.num),
            h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.3', fontFamily: 'Outfit' } }, l.text)
          ),
          h('div', { style: { display: 'flex', height: '6px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' } },
            h('div', { style: { display: 'flex', width: `${l.pct}%`, height: '6px', backgroundColor: l.pct === 100 ? C.green : C.text, borderRadius: '3px' } })
          )
        )
      ),
      h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '14px', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '16px', padding: '22px 28px', border: '1px solid rgba(16,185,129,0.3)' } },
        h('div', { style: { display: 'flex', width: '6px', minHeight: '40px', backgroundColor: C.green, borderRadius: '3px' } }),
        h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Schau jetzt in dein Konto — nutzt du gerade deinen Dispo?')
      )
    ),
    igHandle(),
  ]);

  // ─── SLIDE 8: CTA ─────────────────────────────────────────────────────────────
  const slide8 = slideRoot(C.bgDark, [
    h('div', { style: { display: 'flex', flexDirection: 'column', flex: '1', alignItems: 'center', justifyContent: 'center', gap: '28px' } },
      h('img', { src: logoB64, width: 130, height: 130, style: { borderRadius: '22px', objectFit: 'cover' } }),
      badge('JETZT HANDELN'),
      h('span', {
        style: {
          fontSize: '52px', fontWeight: 800, color: C.text,
          lineHeight: '1.15', letterSpacing: '-1.5px', textAlign: 'center',
          maxWidth: '860px', fontFamily: 'Outfit'
        }
      }, 'Wie hoch ist dein aktueller Dispo-Rahmen?'),
      h('span', {
        style: { fontSize: '28px', fontWeight: 500, color: C.textMuted, textAlign: 'center', fontFamily: 'Outfit' }
      }, 'Schreib es in die Kommentare'),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '14px', marginTop: '8px' } },
        h('div', { style: { display: 'flex', backgroundColor: 'rgba(239,68,68,0.15)', borderRadius: '50px', padding: '14px 28px', border: '1px solid rgba(239,68,68,0.3)' } },
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' } }, 'Kein Dispo')
        ),
        h('div', { style: { display: 'flex', backgroundColor: C.cardBg, borderRadius: '50px', padding: '14px 28px' } },
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.text, fontFamily: 'Outfit' } }, 'Unter 1.000 EUR')
        ),
        h('div', { style: { display: 'flex', backgroundColor: C.cardBg, borderRadius: '50px', padding: '14px 28px' } },
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.text, fontFamily: 'Outfit' } }, 'Über 1.000 EUR')
        )
      )
    ),
    h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', paddingBottom: '0px' } },
      h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textMuted, fontFamily: 'Outfit' } }, 'Folge uns für mehr Finanzwissen:'),
      h('span', { style: { fontSize: '28px', fontWeight: 700, color: C.text, fontFamily: 'Outfit' } }, '@benarofinanzen')
    ),
  ]);

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(OUTPUT_DIR, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i + 1}/${slides.length} generiert: ${pngPath}`);
  }

  console.log('\nAlle Slides erfolgreich generiert!');
  console.log(`Ausgabe: ${OUTPUT_DIR}`);
}

main().catch(e => {
  console.error('Fehler:', e);
  process.exit(1);
});

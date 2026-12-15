'use strict';
const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');

  const W = 1080, H = 1350;
  const TODAY = '2026-12-15';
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
    bg: '#001F60',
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
      width: 120,
      height: 120,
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

  function slideRoot(children) {
    return h('div', {
      style: {
        display: 'flex', flexDirection: 'column', width: W, height: H,
        padding: '60px 70px', backgroundColor: C.bg, fontFamily: 'Outfit'
      }
    }, ...children);
  }

  // ─── SLIDE 1: HOOK ───────────────────────────────────────────────────────────
  // Visual: Zwei große Boxen nebeneinander — Ausschüttend vs. Thesaurierend
  const slide1 = slideRoot([
    topBar(),
    badge('ENTSCHEIDEND FÜR DEINEN AUFBAU'),
    headline('Dividenden-ETF oder Thesaurierer?', 60),
    subline('Diese Wahl kostet dich bis zu 2.800 EUR.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: '24px', marginTop: '24px' } },
      h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(239,68,68,0.12)', borderRadius: '24px', padding: '36px 24px', gap: '12px', border: '2px solid rgba(239,68,68,0.3)', minHeight: '340px' } },
        h('div', { style: { display: 'flex', width: '72px', height: '72px', borderRadius: '50%', backgroundColor: 'rgba(239,68,68,0.2)', border: '2px solid rgba(239,68,68,0.5)', alignItems: 'center', justifyContent: 'center' } },
          h('div', { style: { width: '30px', height: '4px', backgroundColor: C.red, borderRadius: '2px' } })
        ),
        h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.red, textAlign: 'center', fontFamily: 'Outfit' } }, 'AUSSCHÜTTEND'),
        h('span', { style: { fontSize: '22px', fontWeight: 500, color: C.textSoft, textAlign: 'center', lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Dividenden werden ausbezahlt'),
        h('span', { style: { fontSize: '22px', fontWeight: 700, color: C.red, textAlign: 'center', fontFamily: 'Outfit' } }, '35.900 EUR'),
        h('span', { style: { fontSize: '18px', fontWeight: 400, color: C.textMuted, textAlign: 'center', fontFamily: 'Outfit' } }, 'nach 20 Jahren')
      ),
      h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' } },
        h('span', { style: { fontSize: '36px', fontWeight: 800, color: C.textMuted, fontFamily: 'Outfit' } }, 'VS')
      ),
      h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '24px', padding: '36px 24px', gap: '12px', border: '2px solid rgba(16,185,129,0.4)', minHeight: '340px' } },
        h('div', { style: { display: 'flex', width: '72px', height: '72px', borderRadius: '50%', backgroundColor: 'rgba(16,185,129,0.2)', border: '2px solid rgba(16,185,129,0.5)', alignItems: 'center', justifyContent: 'center' } },
          h('div', { style: { width: '30px', height: '4px', backgroundColor: C.green, borderRadius: '2px', transform: 'rotate(45deg)' } })
        ),
        h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.green, textAlign: 'center', fontFamily: 'Outfit' } }, 'THESAURIEREND'),
        h('span', { style: { fontSize: '22px', fontWeight: 500, color: C.textSoft, textAlign: 'center', lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Dividenden bleiben im Fonds'),
        h('span', { style: { fontSize: '22px', fontWeight: 700, color: C.green, textAlign: 'center', fontFamily: 'Outfit' } }, '38.700 EUR'),
        h('span', { style: { fontSize: '18px', fontWeight: 400, color: C.textMuted, textAlign: 'center', fontFamily: 'Outfit' } }, 'nach 20 Jahren')
      )
    ),
    keyLearning('Der Unterschied ist klein. Die Auswirkung auf 20 Jahre ist es nicht.', C.green),
    igHandle(),
  ]);

  // ─── SLIDE 2: DAS MISSVERSTÄNDNIS ────────────────────────────────────────────
  // Visual: Donut-Chart (72 % wählen ausschüttend, ohne den Unterschied zu kennen)
  const svgDonut = `<svg width="860" height="300" viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg">
    <circle cx="430" cy="150" r="120" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="40"/>
    <circle cx="430" cy="150" r="120" fill="none" stroke="#EF4444" stroke-width="40"
      stroke-dasharray="541 754" stroke-linecap="round" transform="rotate(-90 430 150)"/>
    <circle cx="430" cy="150" r="120" fill="none" stroke="#10B981" stroke-width="40"
      stroke-dasharray="213 754" stroke-dashoffset="-541" stroke-linecap="round" transform="rotate(-90 430 150)"/>
    <circle cx="430" cy="150" r="80" fill="#001F60"/>
  </svg>`;
  const svgDonutSrc = `data:image/svg+xml;base64,${Buffer.from(svgDonut).toString('base64')}`;

  const slide2 = slideRoot([
    topBar(),
    badge('DAS MISSVERSTÄNDNIS'),
    headline('72 % kaufen den falschen ETF-Typ', 56),
    subline('Nicht weil sie faul sind — sie kennen den Unterschied nicht.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '24px' } },
      h('div', { style: { display: 'flex', position: 'relative', alignItems: 'center', justifyContent: 'center' } },
        h('img', { src: svgDonutSrc, width: 860, height: 300, style: { objectFit: 'contain' } }),
        h('div', { style: { display: 'flex', position: 'absolute', flexDirection: 'column', alignItems: 'center' } },
          h('span', { style: { fontSize: '64px', fontWeight: 800, color: C.red, lineHeight: '1', fontFamily: 'Outfit' } }, '72 %'),
          h('span', { style: { fontSize: '20px', fontWeight: 600, color: C.textMuted, fontFamily: 'Outfit' } }, 'wählen falsch')
        )
      ),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '24px' } },
        h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px' } },
          h('div', { style: { width: '20px', height: '20px', borderRadius: '4px', backgroundColor: C.red } }),
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' } }, '72 % — Ausschüttend (unbewusst)')
        ),
        h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px' } },
          h('div', { style: { width: '20px', height: '20px', borderRadius: '4px', backgroundColor: C.green } }),
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' } }, '28 % — Thesaurierend')
        )
      )
    ),
    keyLearning('Wer den Unterschied kennt, trifft die richtige Entscheidung.', C.red),
    igHandle(),
  ]);

  // ─── SLIDE 3: SO FUNKTIONIERT'S ──────────────────────────────────────────────
  // Visual: Zwei Flow-Diagramme — was passiert mit den Dividenden?
  const svgFlow = `<svg width="860" height="280" viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="110" width="160" height="60" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
    <line x1="180" y1="140" x2="230" y2="140" stroke="rgba(255,255,255,0.4)" stroke-width="3"/>
    <line x1="225" y1="133" x2="230" y2="140" stroke="rgba(255,255,255,0.4)" stroke-width="3"/>
    <line x1="225" y1="147" x2="230" y2="140" stroke="rgba(255,255,255,0.4)" stroke-width="3"/>
    <rect x="230" y="80" width="160" height="120" rx="10" fill="rgba(239,68,68,0.15)" stroke="rgba(239,68,68,0.4)" stroke-width="2"/>
    <line x1="390" y1="100" x2="440" y2="60" stroke="#EF4444" stroke-width="3" stroke-dasharray="8 4"/>
    <rect x="440" y="20" width="160" height="80" rx="10" fill="rgba(239,68,68,0.1)" stroke="rgba(239,68,68,0.25)" stroke-width="2"/>
    <line x1="390" y1="160" x2="440" y2="200" stroke="#EF4444" stroke-width="3" stroke-dasharray="8 4"/>
    <rect x="440" y="180" width="160" height="80" rx="10" fill="rgba(239,68,68,0.1)" stroke="rgba(239,68,68,0.25)" stroke-width="2"/>
    <line x1="600" y1="60" x2="650" y2="60" stroke="rgba(255,255,255,0.3)" stroke-width="2" stroke-dasharray="6 4"/>
    <rect x="650" y="30" width="180" height="60" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
    <line x1="600" y1="220" x2="650" y2="220" stroke="rgba(16,185,129,0.6)" stroke-width="3"/>
    <line x1="645" y1="213" x2="650" y2="220" stroke="rgba(16,185,129,0.6)" stroke-width="3"/>
    <line x1="645" y1="227" x2="650" y2="220" stroke="rgba(16,185,129,0.6)" stroke-width="3"/>
    <rect x="650" y="190" width="180" height="60" rx="10" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.3)" stroke-width="2"/>
  </svg>`;
  const svgFlowSrc = `data:image/svg+xml;base64,${Buffer.from(svgFlow).toString('base64')}`;

  const slide3 = slideRoot([
    topBar(),
    badge('SO FUNKTIONIERT\'S'),
    headline('Ausschüttend vs. Thesaurierend', 54),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '20px' } },
      h('img', { src: svgFlowSrc, width: 860, height: 280, style: { objectFit: 'contain' } }),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: '20px', padding: '24px', gap: '10px', border: '1px solid rgba(239,68,68,0.25)' } },
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.red, fontFamily: 'Outfit' } }, 'AUSSCHÜTTEND'),
          h('span', { style: { fontSize: '22px', fontWeight: 500, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Dividenden werden ausbezahlt'),
          h('span', { style: { fontSize: '20px', fontWeight: 400, color: C.textMuted, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Du zahlst 26,375 % Steuer sofort'),
          h('span', { style: { fontSize: '20px', fontWeight: 400, color: C.textMuted, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Rest muss manuell reinvestiert werden')
        ),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '20px', padding: '24px', gap: '10px', border: '1px solid rgba(16,185,129,0.3)' } },
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.green, fontFamily: 'Outfit' } }, 'THESAURIEREND'),
          h('span', { style: { fontSize: '22px', fontWeight: 500, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Dividenden bleiben im Fonds'),
          h('span', { style: { fontSize: '20px', fontWeight: 400, color: C.textMuted, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Steuer erst beim Verkauf'),
          h('span', { style: { fontSize: '20px', fontWeight: 400, color: C.textMuted, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Automatischer Zinseszins-Effekt')
        )
      )
    ),
    keyLearning('Thesaurierer nutzen jeden Cent sofort — ohne Steuerabzug.', C.green),
    igHandle(),
  ]);

  // ─── SLIDE 4: DER STEUEREFFEKT ───────────────────────────────────────────────
  // Visual: Balkendiagramm — Kapital-Wachstum nach Jahren (Jahr 5, 10, 15, 20)
  const svgBars = `<svg width="860" height="300" viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg">
    <line x1="60" y1="20" x2="60" y2="270" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
    <line x1="60" y1="270" x2="840" y2="270" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
    <line x1="60" y1="190" x2="840" y2="190" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="6 4"/>
    <line x1="60" y1="130" x2="840" y2="130" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="6 4"/>
    <line x1="60" y1="70" x2="840" y2="70" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="6 4"/>
    <rect x="100" y="210" width="70" height="60" rx="6" fill="rgba(239,68,68,0.6)"/>
    <rect x="180" y="206" width="70" height="64" rx="6" fill="rgba(16,185,129,0.6)"/>
    <rect x="300" y="175" width="70" height="95" rx="6" fill="rgba(239,68,68,0.6)"/>
    <rect x="380" y="162" width="70" height="108" rx="6" fill="rgba(16,185,129,0.6)"/>
    <rect x="500" y="142" width="70" height="128" rx="6" fill="rgba(239,68,68,0.6)"/>
    <rect x="580" y="118" width="70" height="152" rx="6" fill="rgba(16,185,129,0.6)"/>
    <rect x="700" y="100" width="70" height="170" rx="6" fill="rgba(239,68,68,0.5)"/>
    <rect x="780" y="66" width="70" height="204" rx="6" fill="rgba(16,185,129,0.8)"/>
    <line x1="135" y1="210" x2="635" y2="66" stroke="rgba(16,185,129,0.4)" stroke-width="2" stroke-dasharray="10 5"/>
    <line x1="135" y1="210" x2="635" y2="100" stroke="rgba(239,68,68,0.3)" stroke-width="2" stroke-dasharray="10 5"/>
    <circle cx="135" cy="66" r="8" fill="#10B981"/>
    <circle cx="135" cy="100" r="8" fill="#EF4444"/>
  </svg>`;
  const svgBarsSrc = `data:image/svg+xml;base64,${Buffer.from(svgBars).toString('base64')}`;

  const slide4 = slideRoot([
    topBar(),
    badge('DER STEUEREFFEKT'),
    headline('26,375 % Steuer — jedes Jahr', 60),
    subline('Das kostet den Zinseszins-Effekt.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } },
      h('img', { src: svgBarsSrc, width: 860, height: 300, style: { objectFit: 'contain' } }),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px', justifyContent: 'center' } },
        h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' } },
          h('div', { style: { width: '24px', height: '12px', borderRadius: '3px', backgroundColor: C.red, opacity: '0.6' } }),
          h('span', { style: { fontSize: '22px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' } }, 'Ausschüttend')
        ),
        h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px', marginLeft: '24px' } },
          h('div', { style: { width: '24px', height: '12px', borderRadius: '3px', backgroundColor: C.green, opacity: '0.8' } }),
          h('span', { style: { fontSize: '22px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' } }, 'Thesaurierend')
        ),
        h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', marginLeft: 'auto' } },
          h('span', { style: { fontSize: '18px', fontWeight: 400, color: C.textMuted, fontFamily: 'Outfit' } }, 'Jahr 5 / 10 / 15 / 20')
        )
      )
    ),
    keyLearning('Jede versteuerte Dividende verliert den Zinseszins-Effekt für immer.', C.red),
    igHandle(),
  ]);

  // ─── SLIDE 5: NACH 20 JAHREN ─────────────────────────────────────────────────
  // Visual: Zwei große Zahl-Karten und die Differenz
  const slide5 = slideRoot([
    topBar(),
    badge('NACH 20 JAHREN'),
    headline('10.000 EUR, 7 % p.a. — der Unterschied', 52),
    subline('Einmalinvestition, 20 Jahre Laufzeit.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '24px' } },
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '20px', alignItems: 'stretch' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: '20px', padding: '28px 24px', gap: '8px', border: '1px solid rgba(239,68,68,0.3)', alignItems: 'center' } },
          h('span', { style: { fontSize: '18px', fontWeight: 700, letterSpacing: '2px', color: C.red, fontFamily: 'Outfit' } }, 'AUSSCHÜTTEND'),
          h('span', { style: { fontSize: '52px', fontWeight: 800, color: C.red, lineHeight: '1.1', fontFamily: 'Outfit' } }, '35.900'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'EUR'),
          h('span', { style: { fontSize: '20px', fontWeight: 400, color: C.textMuted, lineHeight: '1.4', textAlign: 'center', fontFamily: 'Outfit' } }, 'Steuer auf Dividenden jedes Jahr gezahlt')
        ),
        h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' } },
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.textMuted, fontFamily: 'Outfit' } }, 'VS')
        ),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '20px', padding: '28px 24px', gap: '8px', border: '2px solid rgba(16,185,129,0.4)', alignItems: 'center' } },
          h('span', { style: { fontSize: '18px', fontWeight: 700, letterSpacing: '2px', color: C.green, fontFamily: 'Outfit' } }, 'THESAURIEREND'),
          h('span', { style: { fontSize: '52px', fontWeight: 800, color: C.green, lineHeight: '1.1', fontFamily: 'Outfit' } }, '38.700'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'EUR'),
          h('span', { style: { fontSize: '20px', fontWeight: 400, color: C.textMuted, lineHeight: '1.4', textAlign: 'center', fontFamily: 'Outfit' } }, 'Steuer erst beim Verkauf, Zinseszins ungebremst')
        )
      ),
      h('div', { style: { display: 'flex', backgroundColor: 'rgba(16,185,129,0.12)', borderRadius: '16px', padding: '20px 32px', justifyContent: 'center', alignItems: 'center', gap: '16px', border: '1px solid rgba(16,185,129,0.3)' } },
        h('span', { style: { fontSize: '28px', fontWeight: 700, color: C.green, fontFamily: 'Outfit' } }, '+2.800 EUR'),
        h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textSoft, fontFamily: 'Outfit' } }, 'Vorteil Thesaurierer')
      )
    ),
    keyLearning('2.800 EUR mehr — nur durch die richtige Wahl beim ETF-Typ.', C.green),
    igHandle(),
  ]);

  // ─── SLIDE 6: AUSNAHMEN ──────────────────────────────────────────────────────
  // Visual: 3 Karten mit Ausnahmen
  const slide6 = slideRoot([
    topBar(),
    badge('AUSNAHMEN'),
    headline('3 Fälle, wo Ausschüttend Sinn macht', 52),
    subline('Nicht immer ist der Thesaurierer die beste Wahl.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } },
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '14px', marginBottom: '8px' } },
        h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: C.cardBg, borderRadius: '20px', padding: '24px 20px', gap: '10px', border: '1px solid rgba(255,255,255,0.15)', flex: '1', minHeight: '180px' } },
          h('div', { style: { width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
            h('span', { style: { fontSize: '24px', fontWeight: 800, color: C.text, fontFamily: 'Outfit' } }, '1')
          ),
          h('span', { style: { fontSize: '22px', fontWeight: 700, color: C.text, textAlign: 'center', fontFamily: 'Outfit' } }, 'Cashflow im Rentenalter'),
          h('span', { style: { fontSize: '18px', fontWeight: 400, color: C.textMuted, textAlign: 'center', lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Du brauchst monatliche Einnahmen aus dem Depot')
        ),
        h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: C.cardBg, borderRadius: '20px', padding: '24px 20px', gap: '10px', border: '1px solid rgba(255,255,255,0.15)', flex: '1', minHeight: '180px' } },
          h('div', { style: { width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
            h('span', { style: { fontSize: '24px', fontWeight: 800, color: C.text, fontFamily: 'Outfit' } }, '2')
          ),
          h('span', { style: { fontSize: '22px', fontWeight: 700, color: C.text, textAlign: 'center', fontFamily: 'Outfit' } }, 'Freistellungsauftrag nutzen'),
          h('span', { style: { fontSize: '18px', fontWeight: 400, color: C.textMuted, textAlign: 'center', lineHeight: '1.4', fontFamily: 'Outfit' } }, '1.000 EUR pro Jahr steuerfrei — optimal ausschöpfen')
        ),
        h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: C.cardBg, borderRadius: '20px', padding: '24px 20px', gap: '10px', border: '1px solid rgba(255,255,255,0.15)', flex: '1', minHeight: '180px' } },
          h('div', { style: { width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
            h('span', { style: { fontSize: '24px', fontWeight: 800, color: C.text, fontFamily: 'Outfit' } }, '3')
          ),
          h('span', { style: { fontSize: '22px', fontWeight: 700, color: C.text, textAlign: 'center', fontFamily: 'Outfit' } }, 'Psychologische Disziplin'),
          h('span', { style: { fontSize: '18px', fontWeight: 400, color: C.textMuted, textAlign: 'center', lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Dividenden als Belohnung erhöhen die Haltebereitschaft')
        )
      )
    ),
    keyLearning('Im Rentenalter wechseln viele bewusst auf Ausschüttend.', C.text),
    igHandle(),
  ]);

  // ─── SLIDE 7: ENTSCHEIDUNGS-MATRIX ──────────────────────────────────────────
  // Visual: Entscheidungsbaum-ähnliche Darstellung
  const svgTree = `<svg width="860" height="260" viewBox="0 0 860 260" xmlns="http://www.w3.org/2000/svg">
    <rect x="310" y="10" width="240" height="60" rx="10" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
    <line x1="430" y1="70" x2="260" y2="130" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
    <line x1="430" y1="70" x2="600" y2="130" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
    <rect x="100" y="130" width="320" height="60" rx="10" fill="rgba(239,68,68,0.15)" stroke="rgba(239,68,68,0.3)" stroke-width="2"/>
    <rect x="440" y="130" width="320" height="60" rx="10" fill="rgba(16,185,129,0.15)" stroke="rgba(16,185,129,0.4)" stroke-width="2"/>
    <line x1="260" y1="190" x2="180" y2="240" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
    <line x1="260" y1="190" x2="340" y2="240" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
    <rect x="80" y="230" width="200" height="30" rx="8" fill="rgba(239,68,68,0.1)" stroke="rgba(239,68,68,0.2)" stroke-width="1"/>
    <rect x="260" y="230" width="200" height="30" rx="8" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.25)" stroke-width="1"/>
    <line x1="600" y1="190" x2="600" y2="230" stroke="rgba(16,185,129,0.4)" stroke-width="2"/>
    <circle cx="600" cy="240" r="12" fill="rgba(16,185,129,0.2)" stroke="rgba(16,185,129,0.6)" stroke-width="2"/>
  </svg>`;
  const svgTreeSrc = `data:image/svg+xml;base64,${Buffer.from(svgTree).toString('base64')}`;

  const slide7 = slideRoot([
    topBar(),
    badge('DEINE ENTSCHEIDUNG'),
    headline('So wählst du den richtigen ETF-Typ', 52),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } },
      h('img', { src: svgTreeSrc, width: 860, height: 260, style: { objectFit: 'contain' } }),
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px' } },
        h('div', { style: { display: 'flex', flexDirection: 'row', gap: '12px', alignItems: 'center', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '14px', padding: '16px 20px', border: '1px solid rgba(16,185,129,0.25)' } },
          h('div', { style: { width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: '0' } },
            h('span', { style: { fontSize: '18px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, 'T')
          ),
          h('span', { style: { fontSize: '22px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Thesaurierend: Unter 55 Jahre, Vermögensaufbau, kein Cashflow-Bedarf')
        ),
        h('div', { style: { display: 'flex', flexDirection: 'row', gap: '12px', alignItems: 'center', backgroundColor: 'rgba(239,68,68,0.08)', borderRadius: '14px', padding: '16px 20px', border: '1px solid rgba(239,68,68,0.2)' } },
          h('div', { style: { width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(239,68,68,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: '0' } },
            h('span', { style: { fontSize: '18px', fontWeight: 800, color: C.red, fontFamily: 'Outfit' } }, 'A')
          ),
          h('span', { style: { fontSize: '22px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Ausschüttend: Rentenphase, Cashflow nötig, Freistellungsauftrag ausschöpfen')
        )
      )
    ),
    keyLearning('Unter 40 Jahre alt? Fast immer Thesaurierer — und zwar sofort.', C.green),
    igHandle(),
  ]);

  // ─── SLIDE 8: CALL TO ACTION ─────────────────────────────────────────────────
  const slide8 = slideRoot([
    topBar(),
    badge('BENARO FINANZEN'),
    headline('Hast du den richtigen ETF-Typ?', 60),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '24px' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '16px' } },
        h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px', alignItems: 'center', backgroundColor: C.cardBg, borderRadius: '16px', padding: '20px 24px', border: '1px solid rgba(255,255,255,0.15)' } },
          h('div', { style: { width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'rgba(16,185,129,0.2)', border: '2px solid rgba(16,185,129,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: '0' } },
            h('span', { style: { fontSize: '20px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, '1')
          ),
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.text, fontFamily: 'Outfit' } }, 'Prüfe deinen ETF — ausschüttend oder thesaurierend?')
        ),
        h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px', alignItems: 'center', backgroundColor: C.cardBg, borderRadius: '16px', padding: '20px 24px', border: '1px solid rgba(255,255,255,0.15)' } },
          h('div', { style: { width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'rgba(16,185,129,0.2)', border: '2px solid rgba(16,185,129,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: '0' } },
            h('span', { style: { fontSize: '20px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, '2')
          ),
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.text, fontFamily: 'Outfit' } }, 'Prüfe deinen Freistellungsauftrag — 1.000 EUR ausgeschöpft?')
        ),
        h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px', alignItems: 'center', backgroundColor: C.cardBg, borderRadius: '16px', padding: '20px 24px', border: '1px solid rgba(255,255,255,0.15)' } },
          h('div', { style: { width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'rgba(16,185,129,0.2)', border: '2px solid rgba(16,185,129,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: '0' } },
            h('span', { style: { fontSize: '20px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, '3')
          ),
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.text, fontFamily: 'Outfit' } }, 'Überprüfe ob ein Wechsel sich für dich lohnt')
        )
      ),
      h('div', { style: { display: 'flex', backgroundColor: 'rgba(16,185,129,0.12)', borderRadius: '16px', padding: '24px 28px', flexDirection: 'column', gap: '8px', border: '1px solid rgba(16,185,129,0.3)' } },
        h('span', { style: { fontSize: '26px', fontWeight: 700, color: C.green, fontFamily: 'Outfit' } }, 'Hast du Fragen zu deinem ETF-Depot?'),
        h('span', { style: { fontSize: '22px', fontWeight: 500, color: C.textSoft, fontFamily: 'Outfit' } }, 'Schreib uns — wir helfen dir kostenlos weiter.')
      )
    ),
    keyLearning('Speichere diesen Post — und teile ihn mit jemandem, der noch keine ETFs hat.', C.green),
    igHandle(),
  ]);

  // ─── GENERATE ALL SLIDES ─────────────────────────────────────────────────────
  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(OUTPUT_DIR, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i + 1}/${slides.length} done: ${pngPath}`);
  }
  console.log('All slides generated!');
}

main().catch(e => { console.error(e); process.exit(1); });

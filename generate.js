'use strict';
const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');

  const W = 1080, H = 1350;
  const TODAY = '2026-12-03';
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
    text: '#FFFFFF',
    textSoft: '#E5E7EB',
    textMuted: '#9CA3AF',
    cardBg: 'rgba(255,255,255,0.1)',
    border: 'rgba(255,255,255,0.2)',
    green: '#10B981',
    greenBg: 'rgba(16,185,129,0.15)',
    greenBorder: 'rgba(16,185,129,0.3)',
    red: '#EF4444',
    redBg: 'rgba(239,68,68,0.15)',
    redBorder: 'rgba(239,68,68,0.3)',
    gold: '#F59E0B',
    goldBg: 'rgba(245,158,11,0.15)',
    goldBorder: 'rgba(245,158,11,0.3)',
  };

  const h = (type, props, ...ch) => ({
    type,
    props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch }
  });

  function topBar() {
    return h('div', {
      style: { display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', marginBottom: '16px' }
    },
      h('img', { src: logoB64, width: 100, height: 100, style: { borderRadius: '12px', objectFit: 'cover' } })
    );
  }

  function badge(text, color) {
    return h('div', { style: { display: 'flex', marginBottom: '14px' } },
      h('span', {
        style: {
          display: 'flex', fontSize: '20px', fontWeight: 700, letterSpacing: '3px',
          color: color || C.text,
          backgroundColor: color ? `${color}25` : C.cardBg,
          padding: '10px 22px', borderRadius: '12px', fontFamily: 'Outfit',
          border: color ? `1px solid ${color}50` : `1px solid ${C.border}`,
        }
      }, text)
    );
  }

  function headline(text, size) {
    return h('span', {
      style: {
        fontSize: `${size || 64}px`, fontWeight: 800, color: C.text,
        lineHeight: '1.08', letterSpacing: '-1.5px', marginBottom: '8px',
        fontFamily: 'Outfit', maxWidth: '880px',
      }
    }, text);
  }

  function subline(text) {
    return h('span', {
      style: {
        fontSize: '28px', fontWeight: 500, color: C.textMuted,
        lineHeight: '1.5', marginBottom: '8px', fontFamily: 'Outfit'
      }
    }, text);
  }

  function keyLearning(text, accent) {
    return h('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: '14px',
        backgroundColor: C.cardBg, borderRadius: '16px', padding: '22px 28px', marginTop: '20px',
        border: `1px solid ${C.border}`,
      }
    },
      h('div', { style: { display: 'flex', width: '6px', minHeight: '40px', backgroundColor: accent || C.text, borderRadius: '3px', flexShrink: 0 } }),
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

  function visualFlex(children) {
    return h('div', {
      style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' }
    }, ...children);
  }

  // ─── SLIDE 1: HOOK ─────────────────────────────────────────────────────────────
  // Countdown visual with 3 stat tiles

  const svgRing = `<svg width="860" height="260" viewBox="0 0 860 260" xmlns="http://www.w3.org/2000/svg">
    <circle cx="150" cy="130" r="110" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.25)" stroke-width="3"/>
    <circle cx="150" cy="130" r="110" fill="none" stroke="#F59E0B" stroke-width="10" stroke-dasharray="192 692" stroke-linecap="round" transform="rotate(-90 150 130)"/>
    <circle cx="380" cy="130" r="80" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
    <circle cx="560" cy="130" r="80" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
    <circle cx="740" cy="130" r="80" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
  </svg>`;
  const svgRingSrc = `data:image/svg+xml;base64,${Buffer.from(svgRing).toString('base64')}`;

  const slide1 = slideRoot([
    topBar(),
    badge('JETZT HANDELN', C.gold),
    headline('Altersvorsorge-Depot startet in 29 Tagen', 56),
    subline('Welchen Anbieter wählst du?'),
    visualFlex([
      h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' } },
        h('img', { src: svgRingSrc, width: 860, height: 260, style: { objectFit: 'contain' } }),
        h('div', { style: { display: 'flex', flexDirection: 'row', gap: '24px', justifyContent: 'center', marginTop: '-200px' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', width: '300px' } },
            h('span', { style: { fontSize: '110px', fontWeight: 800, color: C.gold, lineHeight: '1', fontFamily: 'Outfit' } }, '29'),
            h('span', { style: { fontSize: '24px', fontWeight: 700, color: C.textMuted, letterSpacing: '3px', fontFamily: 'Outfit' } }, 'TAGE NOCH')
          ),
        ),
      ),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '14px', marginTop: '24px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, borderRadius: '16px', padding: '20px 16px', gap: '6px', border: `1px solid ${C.border}`, alignItems: 'center' } },
          h('span', { style: { fontSize: '34px', fontWeight: 800, color: C.text, fontFamily: 'Outfit' } }, '01.01.2027'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'Start-Datum')
        ),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.greenBg, borderRadius: '16px', padding: '20px 16px', gap: '6px', border: `1px solid ${C.greenBorder}`, alignItems: 'center' } },
          h('span', { style: { fontSize: '34px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, 'bis 540 EUR'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'Förderung/Jahr')
        ),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, borderRadius: '16px', padding: '20px 16px', gap: '6px', border: `1px solid ${C.border}`, alignItems: 'center' } },
          h('span', { style: { fontSize: '34px', fontWeight: 800, color: C.text, fontFamily: 'Outfit' } }, 'unter 0,2 %'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'ETF-Kosten Ziel')
        ),
      ),
    ]),
    keyLearning('Bis zu 540 EUR Förderung vom Staat — nur mit dem richtigen Anbieter', C.gold),
    igHandle(),
  ]);

  // ─── SLIDE 2: DAS PROBLEM ─────────────────────────────────────────────────────
  // Kontrast: Hausbank vs. Neobroker — Kosten über 30 Jahre

  const svgCostBar = `<svg width="860" height="200" viewBox="0 0 860 200" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="30" width="680" height="60" rx="10" fill="rgba(239,68,68,0.3)" stroke="rgba(239,68,68,0.5)" stroke-width="2"/>
    <rect x="40" y="30" width="680" height="60" rx="10" fill="rgba(239,68,68,0.5)"/>
    <rect x="40" y="120" width="98" height="60" rx="10" fill="rgba(16,185,129,0.4)" stroke="rgba(16,185,129,0.6)" stroke-width="2"/>
  </svg>`;
  const svgCostBarSrc = `data:image/svg+xml;base64,${Buffer.from(svgCostBar).toString('base64')}`;

  const slide2 = slideRoot([
    topBar(),
    badge('DAS PROBLEM', C.red),
    headline('Falsche Wahl kostet echtes Geld', 60),
    subline('Der Unterschied über 30 Jahre'),
    visualFlex([
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '16px' } },
        // Left: Hausbank (bad)
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', gap: '14px', backgroundColor: C.redBg, borderRadius: '20px', padding: '28px', border: `1px solid ${C.redBorder}` } },
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.red, fontFamily: 'Outfit' } }, 'TEURE HAUSBANK'),
          h('div', { style: { display: 'flex', width: '100%', height: '3px', backgroundColor: C.redBorder, borderRadius: '2px' } }),
          h('span', { style: { fontSize: '48px', fontWeight: 800, color: C.red, lineHeight: '1', fontFamily: 'Outfit' } }, '0,5 %'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Jahresgebühr extra'),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' } },
            h('span', { style: { fontSize: '23px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' } }, 'Nach 30 Jahren:'),
            h('span', { style: { fontSize: '44px', fontWeight: 800, color: C.red, lineHeight: '1', fontFamily: 'Outfit' } }, '-23.400 EUR'),
            h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'weniger im Depot'),
          ),
        ),
        // Right: Neobroker (good)
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', gap: '14px', backgroundColor: C.greenBg, borderRadius: '20px', padding: '28px', border: `1px solid ${C.greenBorder}` } },
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.green, fontFamily: 'Outfit' } }, 'RICHTIGER NEOBROKER'),
          h('div', { style: { display: 'flex', width: '100%', height: '3px', backgroundColor: C.greenBorder, borderRadius: '2px' } }),
          h('span', { style: { fontSize: '48px', fontWeight: 800, color: C.green, lineHeight: '1', fontFamily: 'Outfit' } }, '0,0 %'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Keine Depotgebühr'),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' } },
            h('span', { style: { fontSize: '23px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' } }, 'Nach 30 Jahren:'),
            h('span', { style: { fontSize: '44px', fontWeight: 800, color: C.green, lineHeight: '1', fontFamily: 'Outfit' } }, '+23.400 EUR'),
            h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'mehr im Depot'),
          ),
        ),
      ),
      h('div', { style: { display: 'flex', backgroundColor: C.cardBg, borderRadius: '14px', padding: '16px 24px', border: `1px solid ${C.border}` } },
        h('span', { style: { fontSize: '22px', fontWeight: 500, color: C.textMuted, lineHeight: '1.4', fontFamily: 'Outfit' } }, 'Basis: 1.800 EUR/Jahr, 7 % Rendite p.a., 30 Jahre Laufzeit')
      ),
    ]),
    keyLearning('0,5 % mehr Kosten = 23.400 EUR weniger nach 30 Jahren', C.red),
    igHandle(),
  ]);

  // ─── SLIDE 3: REALITÄT ─────────────────────────────────────────────────────────
  // Stat hero: 72 % würden Hausbank nehmen

  const svgPieRing = `<svg width="860" height="300" viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg">
    <circle cx="430" cy="150" r="130" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" stroke-width="3"/>
    <circle cx="430" cy="150" r="130" fill="none" stroke="#EF4444" stroke-width="30"
      stroke-dasharray="${Math.round(2 * Math.PI * 130 * 0.72)} ${Math.round(2 * Math.PI * 130)}"
      stroke-linecap="round" transform="rotate(-90 430 150)"/>
    <circle cx="430" cy="150" r="130" fill="none" stroke="#10B981" stroke-width="30"
      stroke-dasharray="${Math.round(2 * Math.PI * 130 * 0.28)} ${Math.round(2 * Math.PI * 130)}"
      stroke-linecap="round" transform="rotate(${Math.round(360 * 0.72 - 90)} 430 150)"/>
  </svg>`;
  const svgPieRingSrc = `data:image/svg+xml;base64,${Buffer.from(svgPieRing).toString('base64')}`;

  const slide3 = slideRoot([
    topBar(),
    badge('DIE REALITÄT'),
    headline('72 % würden einfach zur Hausbank gehen', 55),
    subline('Meistens die teuerste Option'),
    visualFlex([
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '24px', alignItems: 'center' } },
        h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flex: '1' } },
          h('img', { src: svgPieRingSrc, width: 300, height: 300, style: { objectFit: 'contain' } }),
        ),
        h('div', { style: { display: 'flex', flex: '1.4', flexDirection: 'column', gap: '16px' } },
          h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '16px', backgroundColor: C.redBg, borderRadius: '16px', padding: '20px 24px', border: `1px solid ${C.redBorder}` } },
            h('div', { style: { display: 'flex', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: C.red, flexShrink: 0 } }),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
              h('span', { style: { fontSize: '36px', fontWeight: 800, color: C.red, fontFamily: 'Outfit' } }, '72 %'),
              h('span', { style: { fontSize: '22px', fontWeight: 500, color: C.textSoft, fontFamily: 'Outfit' } }, 'wählen die Hausbank'),
            ),
          ),
          h('div', { style: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '16px', backgroundColor: C.greenBg, borderRadius: '16px', padding: '20px 24px', border: `1px solid ${C.greenBorder}` } },
            h('div', { style: { display: 'flex', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: C.green, flexShrink: 0 } }),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
              h('span', { style: { fontSize: '36px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, '28 %'),
              h('span', { style: { fontSize: '22px', fontWeight: 500, color: C.textSoft, fontFamily: 'Outfit' } }, 'wählen den Neobroker'),
            ),
          ),
        ),
      ),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '14px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.redBg, borderRadius: '16px', padding: '20px 24px', gap: '6px', border: `1px solid ${C.redBorder}` } },
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.red, fontFamily: 'Outfit' } }, 'bis 1,8 %'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textSoft, fontFamily: 'Outfit' } }, 'Jahresgebühr Hausbanken')
        ),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.greenBg, borderRadius: '16px', padding: '20px 24px', gap: '6px', border: `1px solid ${C.greenBorder}` } },
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, '0,0 %'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textSoft, fontFamily: 'Outfit' } }, 'Depotgebühr Neobroker')
        ),
      ),
    ]),
    keyLearning('Die Hausbank ist fast immer die teuerste Wahl — vergleiche jetzt', C.red),
    igHandle(),
  ]);

  // ─── SLIDE 4: DIE 3 KRITERIEN ─────────────────────────────────────────────────

  const slide4 = slideRoot([
    topBar(),
    badge('DIE 3 KRITERIEN'),
    headline('So wählst du den richtigen Anbieter', 58),
    subline('Alle 3 müssen stimmen'),
    visualFlex([
      ...[
        { num: '01', title: 'Kosten', desc: 'Keine Depotgebühr. ETF-Gesamtkostenquote unter 0,20 % p.a. Keine Ausgabeaufschläge.', color: C.text },
        { num: '02', title: 'ETF-Auswahl', desc: 'Mind. 500 förderfähige ETFs. Sparplanfähig ab 1 EUR. Automatische Wiederanlage inklusive.', color: C.green },
        { num: '03', title: 'Förder-Automatisierung', desc: 'Staatszulage automatisch abrufen. Einmal erlauben — kein jährlicher Aufwand mehr.', color: C.gold },
      ].map(c =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '24px',
            backgroundColor: C.cardBg, borderRadius: '20px', padding: '28px 32px',
            border: `1px solid ${C.border}`,
          }
        },
          h('span', { style: { fontSize: '48px', fontWeight: 800, color: c.color, minWidth: '72px', fontFamily: 'Outfit' } }, c.num),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: '6px' } },
            h('span', { style: { fontSize: '30px', fontWeight: 700, color: C.text, fontFamily: 'Outfit' } }, c.title),
            h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, lineHeight: '1.4', fontFamily: 'Outfit' } }, c.desc),
          )
        )
      ),
    ]),
    keyLearning('Alle 3 Kriterien erfüllen nur wenige Anbieter — wähle sorgfältig', C.gold),
    igHandle(),
  ]);

  // ─── SLIDE 5: DER VERGLEICH ───────────────────────────────────────────────────
  // 4 Anbieter-Vergleichstabelle

  function checkTag(val, color) {
    return h('div', {
      style: {
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundColor: color === C.green ? C.greenBg : (color === C.red ? C.redBg : C.goldBg),
        borderRadius: '10px', padding: '6px 12px',
        border: `1px solid ${color === C.green ? C.greenBorder : (color === C.red ? C.redBorder : C.goldBorder)}`,
      }
    },
      h('span', { style: { fontSize: '20px', fontWeight: 700, color: color, fontFamily: 'Outfit' } }, val)
    );
  }

  const providers = [
    { name: 'Trade Republic', depot: '0 EUR', etfs: '8.000+', foerder: 'Ja', foerderColor: C.green, overallColor: C.green },
    { name: 'Scalable Capital', depot: '0 EUR', etfs: '8.000+', foerder: 'Ja', foerderColor: C.green, overallColor: C.green },
    { name: 'ING', depot: '0 EUR', etfs: '1.000+', foerder: 'Geplant', foerderColor: C.gold, overallColor: C.gold },
    { name: 'DKB', depot: '0 EUR', etfs: '500+', foerder: 'Geplant', foerderColor: C.gold, overallColor: C.gold },
  ];

  const slide5 = slideRoot([
    topBar(),
    badge('DER VERGLEICH'),
    headline('4 Anbieter im Check', 64),
    subline('Altersvorsorge-Depot 2027'),
    visualFlex([
      // Header row
      h('div', {
        style: {
          display: 'flex', flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.05)',
          borderRadius: '14px', padding: '14px 20px', gap: '8px', alignItems: 'center',
        }
      },
        h('span', { style: { fontSize: '19px', fontWeight: 700, color: C.textMuted, flex: '2', fontFamily: 'Outfit' } }, 'ANBIETER'),
        h('span', { style: { fontSize: '19px', fontWeight: 700, color: C.textMuted, flex: '1', textAlign: 'center', fontFamily: 'Outfit' } }, 'DEPOT'),
        h('span', { style: { fontSize: '19px', fontWeight: 700, color: C.textMuted, flex: '1', textAlign: 'center', fontFamily: 'Outfit' } }, 'ETFs'),
        h('span', { style: { fontSize: '19px', fontWeight: 700, color: C.textMuted, flex: '1.2', textAlign: 'center', fontFamily: 'Outfit' } }, 'ZULAGE'),
      ),
      // Provider rows
      ...providers.map(p =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'row', backgroundColor: C.cardBg, borderRadius: '14px',
            padding: '18px 20px', gap: '8px', alignItems: 'center', border: `1px solid ${C.border}`,
          }
        },
          h('span', { style: { fontSize: '24px', fontWeight: 700, color: C.text, flex: '2', fontFamily: 'Outfit' } }, p.name),
          h('div', { style: { display: 'flex', flex: '1', justifyContent: 'center' } },
            checkTag(p.depot, C.green)
          ),
          h('div', { style: { display: 'flex', flex: '1', justifyContent: 'center' } },
            checkTag(p.etfs, C.green)
          ),
          h('div', { style: { display: 'flex', flex: '1.2', justifyContent: 'center' } },
            checkTag(p.foerder, p.foerderColor)
          ),
        )
      ),
    ]),
    keyLearning('Trade Republic und Scalable Capital erfüllen alle 3 Kriterien ab dem ersten Tag', C.green),
    igHandle(),
  ]);

  // ─── SLIDE 6: WELCHER ANBIETER FÜR WEN ───────────────────────────────────────

  const profiles = [
    {
      label: 'FAMILIEN',
      rec: 'Scalable Capital',
      reason: 'Höchste Fördersumme automatisch abrufen. Bis zu 900 EUR/Jahr bei 2 Kindern. Volle ETF-Auswahl inklusive.',
      labelColor: C.green,
    },
    {
      label: 'EINSTEIGER',
      rec: 'Trade Republic',
      reason: 'Einfachste Oberfläche, 1-Click-Sparplan, Mindestbetrag ab 1 EUR. Sofort startklar.',
      labelColor: C.text,
    },
    {
      label: 'ETF-PROFIS',
      rec: 'Scalable Capital',
      reason: 'Größte ETF-Auswahl, Rebalancing-Funktion, vollständige Brokerleistungen auf einer Plattform.',
      labelColor: C.gold,
    },
  ];

  const slide6 = slideRoot([
    topBar(),
    badge('DEINE EMPFEHLUNG'),
    headline('Welcher Anbieter passt zu dir?', 60),
    subline('3 Profile, 2 klare Gewinner'),
    visualFlex([
      ...profiles.map(p =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', gap: '10px',
            backgroundColor: C.cardBg, borderRadius: '20px', padding: '24px 28px',
            border: `1px solid ${C.border}`,
          }
        },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px' } },
            h('div', {
              style: {
                display: 'flex', backgroundColor: `${p.labelColor}20`, borderRadius: '10px',
                padding: '8px 16px', border: `1px solid ${p.labelColor}40`,
              }
            },
              h('span', { style: { fontSize: '19px', fontWeight: 700, color: p.labelColor, letterSpacing: '2px', fontFamily: 'Outfit' } }, p.label)
            ),
            h('span', { style: { fontSize: '26px', fontWeight: 800, color: C.text, fontFamily: 'Outfit' } }, p.rec),
          ),
          h('span', { style: { fontSize: '23px', fontWeight: 500, color: C.textMuted, lineHeight: '1.4', fontFamily: 'Outfit' } }, p.reason),
        )
      ),
    ]),
    keyLearning('Kein Anbieter ist für jeden perfekt — wähle nach deinem Profil', C.text),
    igHandle(),
  ]);

  // ─── SLIDE 7: 3 SCHRITTE BIS JAHRESENDE ─────────────────────────────────────

  const steps = [
    { num: '01', text: 'Anbieter wählen', sub: 'Trade Republic oder Scalable Capital — heute noch anmelden.', pct: 33 },
    { num: '02', text: 'Sparplan einrichten', sub: 'Ab 1 EUR/Monat. MSCI World oder FTSE All-World empfohlen.', pct: 66 },
    { num: '03', text: 'Staatszulage erlauben', sub: 'Einmalig freischalten — Anbieter holt die Förderung automatisch ab.', pct: 100 },
  ];

  const slide7 = slideRoot([
    topBar(),
    badge('JETZT HANDELN', C.gold),
    headline('Deine 3 Schritte bis Jahresende', 60),
    subline('Fertig in 10 Minuten'),
    visualFlex([
      ...steps.map(s =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', gap: '10px',
            backgroundColor: C.cardBg, borderRadius: '18px', padding: '22px 28px',
            border: `1px solid ${C.border}`,
          }
        },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '18px' } },
            h('span', { style: { fontSize: '44px', fontWeight: 800, color: s.pct === 100 ? C.green : C.text, minWidth: '64px', fontFamily: 'Outfit' } }, s.num),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
              h('span', { style: { fontSize: '28px', fontWeight: 700, color: C.text, lineHeight: '1.2', fontFamily: 'Outfit' } }, s.text),
              h('span', { style: { fontSize: '23px', fontWeight: 500, color: C.textMuted, lineHeight: '1.3', fontFamily: 'Outfit' } }, s.sub),
            ),
          ),
          h('div', { style: { display: 'flex', height: '6px', backgroundColor: C.border, borderRadius: '3px', overflow: 'hidden' } },
            h('div', { style: { display: 'flex', width: `${s.pct}%`, height: '6px', backgroundColor: s.pct === 100 ? C.green : C.text, borderRadius: '3px' } }),
          ),
        )
      ),
    ]),
    keyLearning('Wer sich jetzt registriert, startet am 01.01.2027 sofort mit Förderung', C.green),
    igHandle(),
  ]);

  // ─── SLIDE 8: CTA ─────────────────────────────────────────────────────────────

  const slide8 = slideRoot([
    topBar(),
    badge('@BENAROFINANZEN'),
    headline('Welchen Anbieter wählst du für dein AVD?', 58),
    subline('Schreib es in die Kommentare'),
    visualFlex([
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px',
          backgroundColor: C.cardBg, borderRadius: '28px', padding: '40px 48px',
          border: `1px solid ${C.border}`, flex: '1', justifyContent: 'center',
        }
      },
        h('span', { style: { fontSize: '64px', fontWeight: 800, color: C.text, lineHeight: '1', fontFamily: 'Outfit' } }, 'A oder B?'),
        h('div', { style: { display: 'flex', flexDirection: 'row', gap: '20px', width: '100%' } },
          h('div', {
            style: {
              display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center', gap: '10px',
              backgroundColor: C.greenBg, borderRadius: '16px', padding: '24px',
              border: `1px solid ${C.greenBorder}`,
            }
          },
            h('span', { style: { fontSize: '44px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, 'A'),
            h('span', { style: { fontSize: '24px', fontWeight: 700, color: C.text, fontFamily: 'Outfit', textAlign: 'center' } }, 'Trade Republic'),
          ),
          h('div', {
            style: {
              display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center', gap: '10px',
              backgroundColor: 'rgba(99,102,241,0.15)', borderRadius: '16px', padding: '24px',
              border: '1px solid rgba(99,102,241,0.3)',
            }
          },
            h('span', { style: { fontSize: '44px', fontWeight: 800, color: '#818CF8', fontFamily: 'Outfit' } }, 'B'),
            h('span', { style: { fontSize: '24px', fontWeight: 700, color: C.text, fontFamily: 'Outfit', textAlign: 'center' } }, 'Scalable Capital'),
          ),
        ),
        h('span', { style: { fontSize: '26px', fontWeight: 500, color: C.textMuted, textAlign: 'center', lineHeight: '1.5', fontFamily: 'Outfit' } }, 'Speichere diese Slide — du brauchst sie ab dem 01.01.2027'),
        h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, textAlign: 'center', fontFamily: 'Outfit' } }, 'Folge @benarofinanzen für tägliche Finanztipps'),
      ),
    ]),
    keyLearning('Benaro Finanzen — dein Wegbegleiter für smarte Geldentscheidungen', C.text),
    igHandle(),
  ]);

  // ─── GENERATE ALL SLIDES ─────────────────────────────────────────────────────

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];
  const labels = [
    'Hook: 29 Tage bis zum Start',
    'Problem: Falsche Wahl kostet Geld',
    'Realität: 72 % zur Hausbank',
    'Die 3 Kriterien',
    'Der Vergleich: 4 Anbieter',
    'Welcher Anbieter für wen',
    '3 Schritte bis Jahresende',
    'CTA: A oder B?',
  ];

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(OUTPUT_DIR, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i + 1}/${slides.length} generiert: ${labels[i]}`);
  }

  console.log(`\nAlle 8 Slides erfolgreich generiert in: ${OUTPUT_DIR}`);
}

main().catch(e => { console.error(e); process.exit(1); });

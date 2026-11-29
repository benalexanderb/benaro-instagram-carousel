const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default;
  const { Resvg } = require('@resvg/resvg-js');

  const fontDir = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400, 500, 600, 700, 800].flatMap(w => [
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-${w}-normal.woff`)) },
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-ext-${w}-normal.woff`)) },
  ]);

  const C = {
    bg: '#001F61',
    text: '#FFFFFF',
    textSoft: '#E5E7EB',
    textMuted: '#9CA3AF',
    cardBg: 'rgba(255,255,255,0.1)',
    border: 'rgba(255,255,255,0.2)',
    green: '#10B981',
    red: '#EF4444',
  };

  const W = 1080, H = 1350;

  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(
    path.join(__dirname, 'skills/instagram-carousel-skill/templates/benaro-logo.jpg')
  ).toString('base64');

  const h = (type, props, ...ch) => ({
    type, props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch }
  });

  function logoImg(size = 96) {
    return h('img', { src: logoB64, width: size, height: size, style: { borderRadius: '12px', objectFit: 'cover', flexShrink: '0' } });
  }

  function badgeEl(text) {
    return h('span', { style: { display: 'flex', fontSize: '20px', fontWeight: 700, letterSpacing: '3px', color: C.text, backgroundColor: C.cardBg, padding: '10px 22px', borderRadius: '12px' } }, text);
  }

  function header(badgeText) {
    return h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' } },
      badgeEl(badgeText),
      logoImg()
    );
  }

  function headline(text, size) {
    return h('span', { style: { fontSize: `${size || 60}px`, fontWeight: 800, color: C.text, lineHeight: '1.08', letterSpacing: '-1.5px', marginBottom: '8px' } }, text);
  }

  function subline(text) {
    return h('span', { style: { fontSize: '26px', fontWeight: 500, color: C.textMuted, lineHeight: '1.5', marginTop: '6px', marginBottom: '4px' } }, text);
  }

  function keyLearning(text, accent) {
    return h('div', { style: { display: 'flex', alignItems: 'center', gap: '14px', backgroundColor: C.cardBg, borderRadius: '16px', padding: '20px 28px', marginTop: 'auto' } },
      h('div', { style: { display: 'flex', width: '6px', minHeight: '36px', backgroundColor: accent || C.text, borderRadius: '3px', flexShrink: '0' } }),
      h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.4' } }, text)
    );
  }

  function footer() {
    return h('div', { style: { display: 'flex', marginTop: '12px' } },
      h('span', { style: { fontSize: '22px', fontWeight: 500, color: C.textMuted } }, '@benarofinanzen')
    );
  }

  function slideRoot(children) {
    return h('div', { style: { display: 'flex', flexDirection: 'column', width: W, height: H, padding: '70px', backgroundColor: C.bg, fontFamily: 'Outfit' } }, ...children);
  }

  // ===== SLIDE 1: HOOK — Dezember-Effekt =====
  const monthLabels = ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
  const slide1 = slideRoot([
    header('JETZT WICHTIG'),
    headline('Dezember ist der stärkste Börsenmonat des Jahres', 56),
    subline('Und die meisten Anleger wissen nicht einmal warum'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '28px' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' } },
        h('span', { style: { fontSize: '130px', fontWeight: 800, color: C.green, lineHeight: '1' } }, '+1,8%'),
        h('span', { style: { fontSize: '26px', fontWeight: 700, color: C.textSoft, letterSpacing: '3px' } }, 'DURCHSCHNITT IM DEZEMBER'),
        h('span', { style: { fontSize: '22px', fontWeight: 400, color: C.textMuted } }, 'S&P 500 seit 1950 — der statistisch stärkste Monat')
      ),
      h('div', { style: { display: 'flex', gap: '10px', alignItems: 'flex-end' } },
        ...monthLabels.map((m, i) =>
          h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' } },
            h('div', { style: { width: '54px', height: '10px', borderRadius: '5px', backgroundColor: i === 11 ? C.green : 'rgba(255,255,255,0.15)' } }),
            h('span', { style: { fontSize: '16px', fontWeight: i === 11 ? 800 : 400, color: i === 11 ? C.green : C.textMuted } }, m)
          )
        )
      )
    ),
    keyLearning('Wer im Dezember investiert bleibt, profitiert — ob er es weiss oder nicht'),
    footer(),
  ]);

  // ===== SLIDE 2: CONTEXT — Bar Chart (monatliche Durchschnittsrenditen) =====
  const monthReturns = [0.8, -1.1, 1.5, 2.1, 0.4, -0.8, 1.2, -1.5, 0.9, 1.1, 0.6, 1.8];
  const maxAbsReturn = Math.max(...monthReturns.map(v => Math.abs(v)));
  const barW2 = 54, barSpacing2 = 18;
  const totalChartW = monthReturns.length * (barW2 + barSpacing2) - barSpacing2;
  const chartH2 = 280;
  const midY2 = chartH2 / 2;

  const svgChart = `<svg width="${totalChartW}" height="${chartH2}" viewBox="0 0 ${totalChartW} ${chartH2}" xmlns="http://www.w3.org/2000/svg">
    <line x1="0" y1="${midY2}" x2="${totalChartW}" y2="${midY2}" stroke="rgba(255,255,255,0.3)" stroke-width="2" stroke-dasharray="6,4"/>
    ${monthReturns.map((v, i) => {
      const x = i * (barW2 + barSpacing2);
      const barH = Math.abs(v) / maxAbsReturn * (midY2 - 20);
      const y = v >= 0 ? midY2 - barH : midY2;
      const fill = i === 11 ? '#10B981' : (v >= 0 ? 'rgba(255,255,255,0.55)' : '#EF4444');
      return `<rect x="${x}" y="${y}" width="${barW2}" height="${barH}" rx="5" fill="${fill}"/>`;
    }).join('\n    ')}
  </svg>`;
  const svgChartSrc = `data:image/svg+xml;base64,${Buffer.from(svgChart).toString('base64')}`;

  const slide2 = slideRoot([
    header('DER DEZEMBER-EFFEKT'),
    headline('Welcher Monat bringt am meisten Rendite?', 54),
    subline('Durchschnittliche Monatsrenditen — S&P 500 seit 1950'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '12px' } },
      h('img', { src: svgChartSrc, width: totalChartW, height: chartH2, style: { objectFit: 'contain' } }),
      h('div', { style: { display: 'flex', gap: `${barSpacing2}px` } },
        ...monthLabels.map((m, i) =>
          h('span', { style: { width: `${barW2}px`, fontSize: '16px', fontWeight: i === 11 ? 800 : 400, color: i === 11 ? C.green : C.textMuted, textAlign: 'center' } }, m)
        )
      ),
      h('div', { style: { display: 'flex', gap: '24px', marginTop: '16px' } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
          h('div', { style: { width: '14px', height: '14px', borderRadius: '4px', backgroundColor: 'rgba(255,255,255,0.55)' } }),
          h('span', { style: { fontSize: '20px', color: C.textMuted } }, 'Positiver Monat')
        ),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
          h('div', { style: { width: '14px', height: '14px', borderRadius: '4px', backgroundColor: C.red } }),
          h('span', { style: { fontSize: '20px', color: C.textMuted } }, 'Negativer Monat')
        ),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
          h('div', { style: { width: '14px', height: '14px', borderRadius: '4px', backgroundColor: C.green } }),
          h('span', { style: { fontSize: '20px', color: C.green } }, 'Dezember')
        )
      )
    ),
    keyLearning('Dezember ist in 74 % aller Jahre positiv — kein anderer Monat schlaegt das'),
    footer(),
  ]);

  // ===== SLIDE 3: PROBLEM — Warum 85% es verpassen =====
  const funnelSteps = [
    { label: 'Deutsche mit Ersparnissen', pct: 100, barPct: '100%', color: 'rgba(255,255,255,0.2)', num: '100%' },
    { label: 'Davon in ETFs oder Aktien investiert', pct: 20, barPct: '20%', color: 'rgba(255,255,255,0.4)', num: '20%' },
    { label: 'Mit aktiver Jahresend-Strategie', pct: 5, barPct: '5%', color: C.green, num: '5%' },
  ];

  const slide3 = slideRoot([
    header('DAS PROBLEM'),
    headline('Warum 85 % diesen Vorteil verschenken', 56),
    subline('Was die meisten Deutschen im Dezember mit Geld machen'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '24px' } },
      ...funnelSteps.map(step =>
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
          h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
            h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textSoft } }, step.label),
            h('span', { style: { fontSize: '32px', fontWeight: 800, color: step.color === C.green ? C.green : C.text } }, step.num)
          ),
          h('div', { style: { display: 'flex', height: '16px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '8px', overflow: 'hidden' } },
            h('div', { style: { width: step.barPct, height: '16px', backgroundColor: step.color, borderRadius: '8px' } })
          )
        )
      ),
      h('div', { style: { display: 'flex', backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: '14px', padding: '20px 24px', border: '1px solid rgba(239,68,68,0.25)', marginTop: '8px' } },
        h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, lineHeight: '1.5' } }, 'Die häufigste Reaktion im Dezember: Abwarten — und dabei die stärksten Börsenwoche des Jahres verpassen')
      )
    ),
    keyLearning('Nur 5 % der deutschen Sparer haben eine aktive Jahresend-Strategie — du gehörst bald dazu', C.green),
    footer(),
  ]);

  // ===== SLIDE 4: TURNING POINT — Panik vs. Strategie =====
  const slide4 = slideRoot([
    header('ERKENNTNIS'),
    headline('Panik vs. Strategie im Dezember', 60),
    subline('Wie unterschiedliche Anleger das Jahresende erleben'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } },
      h('div', { style: { display: 'flex', gap: '16px', flex: '1', maxHeight: '800px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: '20px', padding: '28px', gap: '12px', border: '1px solid rgba(239,68,68,0.3)' } },
          h('span', { style: { fontSize: '18px', fontWeight: 700, letterSpacing: '2px', color: C.red } }, 'PANIK-ANLEGER'),
          h('div', { style: { display: 'flex', width: '100%', height: '3px', backgroundColor: 'rgba(239,68,68,0.3)', borderRadius: '2px' } }),
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, lineHeight: '1.5' } }, '"Die Märkte sind zu hoch — ich warte ab"'),
          h('span', { style: { fontSize: '22px', fontWeight: 400, color: C.textMuted, lineHeight: '1.5' } }, 'Verkauft im Oktober. Wartet auf den Crash. Kauft erst im Februar zurück — und verpasst die beste Börsensaison'),
          h('div', { style: { display: 'flex', marginTop: 'auto' } },
            h('span', { style: { fontSize: '28px', fontWeight: 800, color: C.red } }, '-2,8% Verlust durch Timing')
          )
        ),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '20px', padding: '28px', gap: '12px', border: '1px solid rgba(16,185,129,0.3)' } },
          h('span', { style: { fontSize: '18px', fontWeight: 700, letterSpacing: '2px', color: C.green } }, 'STRATEGISCHER ANLEGER'),
          h('div', { style: { display: 'flex', width: '100%', height: '3px', backgroundColor: 'rgba(16,185,129,0.3)', borderRadius: '2px' } }),
          h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, lineHeight: '1.5' } }, '"Mein Sparplan läuft durch — immer"'),
          h('span', { style: { fontSize: '22px', fontWeight: 400, color: C.textMuted, lineHeight: '1.5' } }, 'Bleibt investiert, profitiert vom Dezember-Effekt und nutzt Volatilität für günstigere Einstandspreise'),
          h('div', { style: { display: 'flex', marginTop: 'auto' } },
            h('span', { style: { fontSize: '28px', fontWeight: 800, color: C.green } }, '+1,8% extra durch Disziplin')
          )
        )
      )
    ),
    keyLearning('Ruhig bleiben ist die hochbezahlteste Fähigkeit an der Börse'),
    footer(),
  ]);

  // ===== SLIDE 5: PROOF — 3 Treiber des Dezember-Effekts =====
  const drivers = [
    { num: '01', title: 'Window Dressing', desc: 'Fondsmanager kaufen Gewinner-Aktien zum Jahresende — für eine schönere Bilanz. Das treibt Kurse hoch', pct: 33 },
    { num: '02', title: 'Jahresend-Zuflüsse', desc: 'Weihnachtsgeld und Jahresboni fliessen direkt in Sparpläne und Depots — mehr Nachfrage, höhere Kurse', pct: 66 },
    { num: '03', title: 'Stille Handelstage', desc: 'Niedriges Volumen zwischen Weihnachten und Neujahr führt zu weniger Volatilität — Märkte driften nach oben', pct: 100 },
  ];

  const slide5 = slideRoot([
    header('DIE 3 TREIBER'),
    headline('Warum der Dezember-Effekt real ist', 54),
    subline('Drei messbare Faktoren die den Markt im Dezember stärken'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '18px' } },
      ...drivers.map(d =>
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px', padding: '22px 28px', backgroundColor: C.cardBg, borderRadius: '18px' } },
          h('div', { style: { display: 'flex', alignItems: 'flex-start', gap: '18px' } },
            h('span', { style: { fontSize: '34px', fontWeight: 800, color: d.pct === 100 ? C.green : C.text, minWidth: '56px', lineHeight: '1' } }, d.num),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px', flex: '1' } },
              h('span', { style: { fontSize: '26px', fontWeight: 700, color: C.text } }, d.title),
              h('span', { style: { fontSize: '22px', fontWeight: 400, color: C.textMuted, lineHeight: '1.5' } }, d.desc)
            )
          ),
          h('div', { style: { display: 'flex', height: '6px', backgroundColor: C.border, borderRadius: '3px', overflow: 'hidden' } },
            h('div', { style: { width: `${d.pct}%`, height: '6px', backgroundColor: d.pct === 100 ? C.green : C.text, borderRadius: '3px' } })
          )
        )
      )
    ),
    keyLearning('Diese 3 Effekte verstärken sich gegenseitig — Dezember ist zuverlässig der beste Monat'),
    footer(),
  ]);

  // ===== SLIDE 6: PRINCIPLE — Langfrist-Treppenprinzip (SVG) =====
  const stairSvg = `<svg width="860" height="280" viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="rgba(255,255,255,0.3)"/>
        <stop offset="100%" stop-color="#10B981"/>
      </linearGradient>
    </defs>
    <line x1="30" y1="265" x2="840" y2="265" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
    <path d="M 30 245 C 100 230 150 215 220 190 C 270 175 300 185 340 160 C 390 140 430 125 500 100 C 560 78 590 90 630 68 C 680 44 720 40 820 18" stroke="url(#g1)" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="220" cy="190" r="10" fill="#10B981"/>
    <circle cx="500" cy="100" r="10" fill="#10B981"/>
    <circle cx="820" cy="18" r="10" fill="#10B981"/>
    <line x1="220" y1="258" x2="220" y2="275" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
    <line x1="500" y1="258" x2="500" y2="275" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
    <line x1="820" y1="258" x2="820" y2="275" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
  </svg>`;
  const stairSrc = `data:image/svg+xml;base64,${Buffer.from(stairSvg).toString('base64')}`;

  const slide6 = slideRoot([
    header('DAS PRINZIP'),
    headline('Zeit + Geduld = Zinseszins auf Höchstniveau', 54),
    subline('Der Dezember-Effekt ist ein jährlicher Booster auf deinem Langfristweg'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '20px' } },
      h('img', { src: stairSrc, width: 860, height: 280, style: { objectFit: 'contain' } }),
      h('div', { style: { display: 'flex', justifyContent: 'space-between', paddingLeft: '60px', paddingRight: '60px' } },
        h('span', { style: { fontSize: '20px', fontWeight: 600, color: C.textMuted } }, 'Jahr 1'),
        h('span', { style: { fontSize: '20px', fontWeight: 600, color: C.textMuted } }, 'Jahr 10'),
        h('span', { style: { fontSize: '20px', fontWeight: 600, color: C.green } }, 'Jahr 25')
      ),
      h('div', { style: { display: 'flex', backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '14px', padding: '22px 28px', border: '1px solid rgba(16,185,129,0.25)', marginTop: '8px' } },
        h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.5' } }, '"Jeder Dezember ist ein weiterer Schritt Richtung finanzielle Freiheit — genieße ihn, statt ihn zu fürchten"')
      )
    ),
    keyLearning('Langfristig drinbleiben und saisonale Stärke nutzen — mehr braucht es nicht'),
    footer(),
  ]);

  // ===== SLIDE 7: LEARNINGS — 4 Aktionen für einen starken Dezember =====
  const actions = [
    { num: '01', text: 'Sparplan weiterlaufen lassen — niemals pausieren oder stoppen', pct: 25 },
    { num: '02', text: 'Dezember-Dividenden sofort reinvestieren statt ausgeben', pct: 50 },
    { num: '03', text: 'Portfolio rebalancieren, bevor das neue Jahr beginnt', pct: 75 },
    { num: '04', text: 'Liquidität für die Vorabpauschale im Januar bereitstellen', pct: 100 },
  ];

  const slide7 = slideRoot([
    header('JETZT HANDELN'),
    headline('4 Massnahmen für deinen besten Dezember', 54),
    subline('Was du in den nächsten 4 Wochen konkret umsetzen solltest'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      ...actions.map(a =>
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px', padding: '20px 26px', backgroundColor: C.cardBg, borderRadius: '16px' } },
          h('div', { style: { display: 'flex', alignItems: 'flex-start', gap: '16px' } },
            h('span', { style: { fontSize: '32px', fontWeight: 800, color: a.pct === 100 ? C.green : C.text, minWidth: '56px', lineHeight: '1.1' } }, a.num),
            h('span', { style: { fontSize: '25px', fontWeight: 600, color: C.text, lineHeight: '1.4', flex: '1' } }, a.text)
          ),
          h('div', { style: { display: 'flex', height: '6px', backgroundColor: C.border, borderRadius: '3px', overflow: 'hidden' } },
            h('div', { style: { width: `${a.pct}%`, height: '6px', backgroundColor: a.pct === 100 ? C.green : C.text, borderRadius: '3px' } })
          )
        )
      )
    ),
    keyLearning('Diese 4 Massnahmen kosten dich 30 Minuten und lohnen sich jahrelang'),
    footer(),
  ]);

  // ===== SLIDE 8: CTA =====
  const slide8 = slideRoot([
    header('FAZIT'),
    headline('Was war deine teuerste Börsen-Fehlentscheidung?', 50),
    subline('Schreib es in die Kommentare — wir helfen dir, es besser zu machen'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '28px' } },
      h('img', { src: logoB64, width: 150, height: 150, style: { borderRadius: '24px', objectFit: 'cover' } }),
      h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' } },
        h('span', { style: { fontSize: '32px', fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: '1.3' } }, 'Folge @benarofinanzen'),
        h('span', { style: { fontSize: '24px', fontWeight: 400, color: C.textMuted, textAlign: 'center', lineHeight: '1.5' } }, 'für täglich einen Schritt mehr Richtung finanzielle Freiheit')
      ),
      h('div', { style: { display: 'flex', backgroundColor: 'rgba(16,185,129,0.15)', borderRadius: '16px', padding: '18px 32px', border: '1px solid rgba(16,185,129,0.3)' } },
        h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.green } }, 'Speichern und mit Freunden teilen')
      )
    ),
    keyLearning('Dezember ist nicht der Monat zum Zögern — er ist der Monat zum Handeln', C.green),
    footer(),
  ]);

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];
  const outputDir = path.join(__dirname, 'output', 'carousel_2026-11-29', 'slides');
  fs.mkdirSync(outputDir, { recursive: true });

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(outputDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i + 1}/${slides.length} done`);
  }
  console.log('All slides generated!');
}

main().catch(e => { console.error(e); process.exit(1); });

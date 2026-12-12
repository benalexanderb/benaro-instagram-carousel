const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');

  const fontDir = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400,500,600,700,800].flatMap(w => [
    { name:'Outfit', weight:w, style:'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-${w}-normal.woff`)) },
    { name:'Outfit', weight:w, style:'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-ext-${w}-normal.woff`)) },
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

  function logo() {
    return h('img', {
      src: logoB64,
      width: 100, height: 100,
      style: { borderRadius: '12px', objectFit: 'cover' }
    });
  }

  function topRow(badgeText) {
    return h('div', { style: { display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'20px' } },
      h('div', { style: { display:'flex' } },
        h('span', { style: { display:'flex', fontSize:'22px', fontWeight:700, letterSpacing:'3px',
          color: C.text, backgroundColor: C.cardBg, padding:'10px 22px', borderRadius:'12px' } }, badgeText)
      ),
      logo()
    );
  }

  function headline(text, size=64) {
    return h('span', { style: { fontSize:`${size}px`, fontWeight:800,
      color: C.text, lineHeight:'1.08', letterSpacing:'-1.5px', marginBottom:'6px' } }, text);
  }

  function subline(text) {
    return h('span', { style: { fontSize:'28px', fontWeight:500,
      color: C.textMuted, lineHeight:'1.5', marginTop:'8px' } }, text);
  }

  function keyLearning(text) {
    return h('div', { style: { display:'flex', alignItems:'center', gap:'14px',
      backgroundColor: C.cardBg, borderRadius:'16px', padding:'22px 28px', marginTop:'16px' } },
      h('div', { style: { display:'flex', width:'6px', minHeight:'40px',
        backgroundColor: C.text, borderRadius:'3px' } }),
      h('span', { style: { fontSize:'28px', fontWeight:600,
        color: C.text, lineHeight:'1.4' } }, text)
    );
  }

  function igFooter() {
    return h('div', { style: { display:'flex', alignItems:'center', marginTop:'10px' } },
      h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted } }, '@benarofinanzen')
    );
  }

  function slide(content) {
    return h('div', { style: {
      display:'flex', flexDirection:'column',
      width: W, height: H,
      padding:'70px',
      backgroundColor: C.bg,
      fontFamily:'Outfit'
    } }, ...content);
  }

  // =========================================================
  // SLIDE 1 — HOOK: Tagesgeld verliert Zinsen 2027
  // =========================================================
  const slide1 = slide([
    topRow('WICHTIG'),
    headline('Tagesgeld-\nZinsen fallen\n2027', 68),
    subline('Was du jetzt noch sichern kannst'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'20px' } },
      // Two big stat cards
      h('div', { style: { display:'flex', flexDirection:'row', gap:'16px' } },
        h('div', { style: { display:'flex', flex:'1', flexDirection:'column', backgroundColor: C.cardBg, borderRadius:'20px', padding:'30px', gap:'10px' } },
          h('span', { style: { fontSize:'56px', fontWeight:800, color: C.green } }, '4,25%'),
          h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted, lineHeight:'1.4' } }, 'Tagesgeld-Zins\n2024')
        ),
        h('div', { style: { display:'flex', flex:'1', flexDirection:'column', backgroundColor: 'rgba(239,68,68,0.15)', borderRadius:'20px', padding:'30px', gap:'10px' } },
          h('span', { style: { fontSize:'56px', fontWeight:800, color: C.red } }, '~2,0%'),
          h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted, lineHeight:'1.4' } }, 'Prognose\n2027')
        )
      ),
      h('div', { style: { display:'flex', flexDirection:'column', backgroundColor: C.cardBg, borderRadius:'20px', padding:'28px', gap:'8px' } },
        h('span', { style: { fontSize:'30px', fontWeight:700, color: C.text } }, 'Bei 20.000 EUR Erspartem:'),
        h('span', { style: { fontSize:'26px', fontWeight:500, color: C.textMuted } }, 'Unterschied: 450 EUR weniger Zinsen pro Jahr')
      )
    ),
    keyLearning('Wer jetzt handelt, sichert sich die heutigen Konditionen'),
    igFooter()
  ]);

  // =========================================================
  // SLIDE 2 — EZB-Chart: Zinstrend
  // =========================================================
  // SVG line chart showing rate decline
  const chartSvg = `<svg width="900" height="300" viewBox="0 0 900 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#10B981" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="#10B981" stop-opacity="0.0"/>
      </linearGradient>
      <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#EF4444" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="#EF4444" stop-opacity="0.0"/>
      </linearGradient>
    </defs>
    <!-- Y-axis grid lines -->
    <line x1="80" y1="40" x2="880" y2="40" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
    <line x1="80" y1="90" x2="880" y2="90" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
    <line x1="80" y1="140" x2="880" y2="140" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
    <line x1="80" y1="190" x2="880" y2="190" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
    <line x1="80" y1="240" x2="880" y2="240" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
    <!-- Data path: Sep24=4.25% x=80 y=40, Sep25=3.5% x=270 y=90, Sep26=2.5% x=460 y=165, Dez26=2.5% x=600 y=165, mid27=2.0% x=740 y=190, end27=1.75% x=880 y=215 -->
    <!-- Area fill under green part (before cutoff) -->
    <path d="M80,40 C150,40 200,80 270,90 C340,100 380,140 460,165 L460,300 L80,300 Z" fill="url(#g1)"/>
    <!-- Area fill under red part (prognosis) -->
    <path d="M460,165 C530,165 560,180 600,185 C670,190 710,200 740,205 C800,215 840,220 880,230 L880,300 L460,300 Z" fill="url(#g2)"/>
    <!-- Green line (historical) -->
    <path d="M80,40 C150,40 200,80 270,90 C340,100 380,140 460,165" stroke="#10B981" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- Red dashed line (prognosis) -->
    <path d="M460,165 C530,165 560,180 600,185 C670,190 710,200 740,205 C800,215 840,220 880,230" stroke="#EF4444" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="12,6"/>
    <!-- Data points -->
    <circle cx="80" cy="40" r="7" fill="#10B981"/>
    <circle cx="270" cy="90" r="7" fill="#10B981"/>
    <circle cx="460" cy="165" r="7" fill="#10B981"/>
    <circle cx="880" cy="230" r="7" fill="#EF4444"/>
    <!-- Vertical cutoff line -->
    <line x1="460" y1="20" x2="460" y2="260" stroke="rgba(255,255,255,0.3)" stroke-width="2" stroke-dasharray="6,4"/>
  </svg>`;
  const chartSrc = `data:image/svg+xml;base64,${Buffer.from(chartSvg).toString('base64')}`;

  const slide2 = slide([
    topRow('EZB-ZINSTREND'),
    headline('Zinsen fallen —\nTagesgeld folgt', 60),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px' } },
      h('img', { src: chartSrc, width: 900, height: 300, style: { objectFit:'contain' } }),
      // X-axis labels
      h('div', { style: { display:'flex', flexDirection:'row', justifyContent:'space-between', paddingLeft:'60px', paddingRight:'10px' } },
        h('span', { style: { fontSize:'22px', fontWeight:600, color: C.green } }, '2024'),
        h('span', { style: { fontSize:'22px', fontWeight:600, color: C.green } }, '2025'),
        h('span', { style: { fontSize:'22px', fontWeight:600, color: C.textMuted } }, 'Heute'),
        h('span', { style: { fontSize:'22px', fontWeight:600, color: C.red } }, '2027 Prog.')
      ),
      h('div', { style: { display:'flex', flexDirection:'row', gap:'24px', marginTop:'10px' } },
        h('div', { style: { display:'flex', flexDirection:'row', alignItems:'center', gap:'8px' } },
          h('div', { style: { width:'28px', height:'4px', backgroundColor: C.green, borderRadius:'2px' } }),
          h('span', { style: { fontSize:'22px', color: C.textMuted } }, 'Historisch')
        ),
        h('div', { style: { display:'flex', flexDirection:'row', alignItems:'center', gap:'8px' } },
          h('div', { style: { width:'28px', height:'4px', backgroundColor: C.red, borderRadius:'2px' } }),
          h('span', { style: { fontSize:'22px', color: C.textMuted } }, 'Prognose')
        )
      )
    ),
    keyLearning('EZB senkt 2027 weiter — Tagesgeld-Zinsen könnten auf 1,5–2 % fallen'),
    igFooter()
  ]);

  // =========================================================
  // SLIDE 3 — PROBLEM: Was passiert wenn du wartest?
  // =========================================================
  const slide3 = slide([
    topRow('DAS PROBLEM'),
    headline('Jedes Jahr\nwartest du\nteuer', 64),
    subline('Was Zins-Prokrastination kostet'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'14px' } },
      // Funnel-style declining cards
      ...[
        { year:'2024', rate:'4,25 %', extra:'', color: C.green, w:'100%' },
        { year:'2025', rate:'3,50 %', extra:'- 150 EUR/Jahr*', color: '#F59E0B', w:'85%' },
        { year:'2026', rate:'2,50 %', extra:'- 350 EUR/Jahr*', color: '#F97316', w:'70%' },
        { year:'2027', rate:'~1,75 %', extra:'- 500 EUR/Jahr*', color: C.red, w:'56%' },
      ].map(r =>
        h('div', { style: { display:'flex', flexDirection:'row', alignItems:'center', gap:'12px' } },
          h('div', { style: { display:'flex', flexDirection:'row', alignItems:'center', gap:'12px',
            width: r.w, backgroundColor: C.cardBg, borderRadius:'16px', padding:'18px 24px' } },
            h('div', { style: { width:'10px', minHeight:'36px', backgroundColor: r.color, borderRadius:'4px' } }),
            h('span', { style: { fontSize:'24px', fontWeight:700, color: C.text, minWidth:'70px' } }, r.year),
            h('span', { style: { fontSize:'30px', fontWeight:800, color: r.color } }, r.rate),
            r.extra ? h('span', { style: { fontSize:'22px', fontWeight:500, color: C.textMuted, marginLeft:'auto' } }, r.extra) : h('span', {}, '')
          )
        )
      )
    ),
    h('span', { style: { fontSize:'20px', color: C.textMuted, marginTop:'8px' } }, '*Bei 20.000 EUR, gegenüber 2024'),
    keyLearning('Wer wartet, verliert jedes Jahr mehr Zinsertrag'),
    igFooter()
  ]);

  // =========================================================
  // SLIDE 4 — TURNING POINT: Erwartung vs. Realität
  // =========================================================
  const slide4 = slide([
    topRow('FESTGELD'),
    headline('Was die meisten\ndenken — und\nwas stimmt', 56),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px' } },
      h('div', { style: { display:'flex', flexDirection:'row', gap:'14px' } },
        h('div', { style: { display:'flex', flex:'1', flexDirection:'column', backgroundColor: C.cardBg, borderRadius:'20px', padding:'28px', gap:'14px' } },
          h('span', { style: { fontSize:'22px', fontWeight:700, letterSpacing:'2px', color: C.textMuted } }, 'MYTHOS'),
          h('div', { style: { display:'flex', width:'100%', height:'3px', backgroundColor: C.border, borderRadius:'2px' } }),
          h('span', { style: { fontSize:'26px', fontWeight:600, color: C.textSoft, lineHeight:'1.4' } }, '"Festgeld ist umständlich und bindet mich zu lange"'),
          h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted, lineHeight:'1.4', marginTop:'8px' } }, '"1 Jahr ist zu lang — was wenn ich das Geld brauche?"')
        ),
        h('div', { style: { display:'flex', flex:'1', flexDirection:'column', backgroundColor: 'rgba(16,185,129,0.15)', borderRadius:'20px', padding:'28px', gap:'14px' } },
          h('span', { style: { fontSize:'22px', fontWeight:700, letterSpacing:'2px', color: C.green } }, 'REALITAT'),
          h('div', { style: { display:'flex', width:'100%', height:'3px', backgroundColor: 'rgba(16,185,129,0.4)', borderRadius:'2px' } }),
          h('span', { style: { fontSize:'26px', fontWeight:600, color: C.text, lineHeight:'1.4' } }, 'Schon ab 3 Monaten verfügbar — und 0,5–1 % mehr Zinsen'),
          h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted, lineHeight:'1.4', marginTop:'8px' } }, 'Tagesgeld für Notgroschen, Festgeld für Rücklagen')
        )
      )
    ),
    keyLearning('Festgeld ab 3 Monaten = mehr Zins ohne langen Verzicht'),
    igFooter()
  ]);

  // =========================================================
  // SLIDE 5 — PROOF: Rechenbeispiel
  // =========================================================
  const slide5 = slide([
    topRow('RECHENBEISPIEL'),
    headline('20.000 EUR —\n3 Szenarien\nvergleichen', 60),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'14px' } },
      ...[
        { label:'Girokonto', rate:'0,0 %', earn:'0 EUR', note:'Null Ertrag', color:'rgba(239,68,68,0.15)', accent: C.red },
        { label:'Tagesgeld 2027', rate:'~2,0 %', earn:'400 EUR/Jahr', note:'Zinsen fallen weiter', color: C.cardBg, accent: C.textMuted },
        { label:'Festgeld 1 Jahr', rate:'3,5 %', earn:'700 EUR/Jahr', note:'Jetzt sichern!', color:'rgba(16,185,129,0.12)', accent: C.green },
      ].map(s =>
        h('div', { style: { display:'flex', flexDirection:'row', alignItems:'center', gap:'16px',
          backgroundColor: s.color, borderRadius:'18px', padding:'24px 28px' } },
          h('div', { style: { display:'flex', flex:'1', flexDirection:'column', gap:'6px' } },
            h('span', { style: { fontSize:'26px', fontWeight:700, color: C.text } }, s.label),
            h('span', { style: { fontSize:'22px', fontWeight:500, color: C.textMuted } }, s.note)
          ),
          h('div', { style: { display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'4px' } },
            h('span', { style: { fontSize:'34px', fontWeight:800, color: s.accent } }, s.rate),
            h('span', { style: { fontSize:'22px', fontWeight:600, color: s.accent } }, s.earn)
          )
        )
      )
    ),
    keyLearning('Festgeld bringt 300 EUR mehr als Tagesgeld — pro Jahr, automatisch'),
    igFooter()
  ]);

  // =========================================================
  // SLIDE 6 — STRATEGIE: Die Festgeld-Leiter
  // =========================================================
  const slide6 = slide([
    topRow('DEINE STRATEGIE'),
    headline('Die\nFestgeld-\nLeiter', 68),
    subline('So teilst du 20.000 EUR optimal auf'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px' } },
      ...[
        { num:'01', label:'Notgroschen', amount:'6.000 EUR', where:'Tagesgeld', desc:'Jederzeit verfügbar — für Notfälle', color: C.cardBg, pct: 33 },
        { num:'02', label:'Festgeld 1 Jahr', amount:'7.000 EUR', where:'3,5 % p.a.', desc:'Läuft ab Dez. 2027 — verlängerbar', color:'rgba(16,185,129,0.1)', pct: 66 },
        { num:'03', label:'Festgeld 2 Jahre', amount:'7.000 EUR', where:'3,8 % p.a.', desc:'Höchster Zinssatz — läuft bis Dez. 2028', color:'rgba(16,185,129,0.18)', pct: 100 },
      ].map(s =>
        h('div', { style: { display:'flex', flexDirection:'column', gap:'10px', padding:'22px 26px', backgroundColor: s.color, borderRadius:'18px' } },
          h('div', { style: { display:'flex', flexDirection:'row', alignItems:'center', gap:'16px' } },
            h('span', { style: { fontSize:'36px', fontWeight:800, color: C.green, minWidth:'50px' } }, s.num),
            h('div', { style: { display:'flex', flex:'1', flexDirection:'column' } },
              h('div', { style: { display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'center' } },
                h('span', { style: { fontSize:'26px', fontWeight:700, color: C.text } }, s.label),
                h('span', { style: { fontSize:'24px', fontWeight:800, color: C.green } }, s.amount)
              ),
              h('span', { style: { fontSize:'22px', fontWeight:500, color: C.textMuted } }, `${s.where} — ${s.desc}`)
            )
          ),
          h('div', { style: { display:'flex', height:'5px', backgroundColor:'rgba(255,255,255,0.1)', borderRadius:'3px', overflow:'hidden' } },
            h('div', { style: { display:'flex', width:`${s.pct}%`, height:'5px', backgroundColor: C.green, borderRadius:'3px' } })
          )
        )
      )
    ),
    keyLearning('3 Töpfe, 1 System — mehr Zinsen, volle Kontrolle'),
    igFooter()
  ]);

  // =========================================================
  // SLIDE 7 — LEARNINGS: 4 Key Takeaways
  // =========================================================
  const learnings = [
    { num:'01', text:'EZB-Zinssenkungen drücken Tagesgeld auf ~1,5–2 % bis Ende 2027', pct:25 },
    { num:'02', text:'Festgeld ab 3 Monaten — schon jetzt bis zu 3,8 % p.a. sichern', pct:50 },
    { num:'03', text:'Notgroschen bleibt auf Tagesgeld, Rücklagen ins Festgeld', pct:75 },
    { num:'04', text:'Festgeld-Leiter kombiniert Verfügbarkeit und maximale Rendite', pct:100 },
  ];

  const slide7 = slide([
    topRow('DEINE TAKEAWAYS'),
    headline('4 Dinge die\ndu jetzt weißt', 60),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'12px' } },
      ...learnings.map(l =>
        h('div', { style: { display:'flex', flexDirection:'column', gap:'10px', padding:'20px 26px', backgroundColor: C.cardBg, borderRadius:'16px' } },
          h('div', { style: { display:'flex', flexDirection:'row', alignItems:'center', gap:'16px' } },
            h('span', { style: { fontSize:'36px', fontWeight:800, color: l.pct === 100 ? C.green : C.text, minWidth:'56px' } }, l.num),
            h('span', { style: { fontSize:'26px', fontWeight:600, color: C.text, lineHeight:'1.3' } }, l.text)
          ),
          h('div', { style: { display:'flex', height:'5px', backgroundColor:'rgba(255,255,255,0.1)', borderRadius:'3px', overflow:'hidden' } },
            h('div', { style: { display:'flex', width:`${l.pct}%`, height:'5px', backgroundColor: l.pct === 100 ? C.green : C.text, borderRadius:'3px' } })
          )
        )
      )
    ),
    igFooter()
  ]);

  // =========================================================
  // SLIDE 8 — CTA
  // =========================================================
  const slide8 = slide([
    topRow('LETZTE FRAGE'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', alignItems:'center', gap:'28px' } },
      h('img', { src: logoB64, width:150, height:150, style:{ borderRadius:'18px', objectFit:'cover' } }),
      h('span', { style: { fontSize:'50px', fontWeight:800, color: C.text, textAlign:'center', lineHeight:'1.15', letterSpacing:'-1px' } },
        'Liegt dein Geld\nnoch auf dem\nTagesgeld?'
      ),
      h('span', { style: { fontSize:'30px', fontWeight:500, color: C.textMuted, textAlign:'center', lineHeight:'1.5' } },
        'Schreib uns — wir zeigen dir,\nwelches Festgeld jetzt passt.'
      ),
      h('div', { style: { display:'flex', flexDirection:'column', alignItems:'center', gap:'10px' } },
        h('span', { style: { fontSize:'28px', fontWeight:700, color: C.green } }, 'Speichern nicht vergessen')
      )
    ),
    h('div', { style: { display:'flex', alignItems:'center', marginTop:'10px' } },
      h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted } }, '@benarofinanzen')
    )
  ]);

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];
  const outDir = path.join(__dirname, 'output', 'carousel_2026-12-12', 'slides');

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(outDir, `slide-${String(i+1).padStart(2,'0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i+1}/${slides.length} done`);
  }
  console.log('All slides generated!');
}

main().catch(e => { console.error(e); process.exit(1); });

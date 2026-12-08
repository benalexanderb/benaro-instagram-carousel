const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default;
  const { Resvg } = require('@resvg/resvg-js');

  const fontDir = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400,500,600,700,800].flatMap(w => [
    { name:'Outfit', weight:w, style:'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-${w}-normal.woff`)) },
    { name:'Outfit', weight:w, style:'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-ext-${w}-normal.woff`)) },
  ]);

  const C = {
    bg:      '#001F60',
    text:    '#FFFFFF',
    textSoft:'#E5E7EB',
    textMuted:'#9CA3AF',
    cardBg:  'rgba(255,255,255,0.1)',
    border:  'rgba(255,255,255,0.2)',
    green:   '#10B981',
    red:     '#EF4444',
  };

  const W = 1080, H = 1350;

  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(
    path.join(__dirname, 'skills/instagram-carousel-skill/templates/benaro-logo.jpg')
  ).toString('base64');

  const h = (type, props, ...ch) => ({
    type, props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch }
  });

  function logo(size=120) {
    return h('img', { src: logoB64, width: size, height: size, style: { borderRadius:'12px' } });
  }

  function badgeEl(text) {
    return h('span', { style: { display:'flex', fontSize:'22px', fontWeight:700, letterSpacing:'3px',
      color: C.text, backgroundColor: C.cardBg, padding:'10px 22px', borderRadius:'12px' } }, text);
  }

  function header(badgeText) {
    return h('div', { style: { display:'flex', flexDirection:'row', justifyContent:'space-between',
      alignItems:'flex-start', marginBottom:'20px' } },
      badgeEl(badgeText),
      logo(120),
    );
  }

  function headlineEl(text, size) {
    const sz = size || 60;
    return h('span', { style: { fontSize:`${sz}px`, fontWeight:800, color: C.text,
      lineHeight:'1.08', letterSpacing:'-1.5px', marginBottom:'6px' } }, text);
  }

  function sublineEl(text) {
    return h('span', { style: { fontSize:'28px', fontWeight:500, color: C.textMuted,
      lineHeight:'1.5', marginTop:'8px', marginBottom:'4px' } }, text);
  }

  function keyLearningEl(text, accent) {
    const col = accent || C.text;
    return h('div', { style: { display:'flex', alignItems:'center', gap:'14px',
      backgroundColor: C.cardBg, borderRadius:'16px', padding:'22px 28px', marginTop:'20px' } },
      h('div', { style: { display:'flex', width:'6px', minHeight:'40px', backgroundColor: col, borderRadius:'3px' } }),
      h('span', { style: { fontSize:'28px', fontWeight:600, color: C.text, lineHeight:'1.4' } }, text),
    );
  }

  function igHandleEl() {
    return h('div', { style: { display:'flex', alignItems:'center', marginTop:'10px' } },
      h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted } }, '@benarofinanzen'),
    );
  }

  // ========== SLIDE 1: HOOK ==========
  const slide1 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H,
    padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    header('JETZT HANDELN'),
    headlineEl('95 % machen jedes Jahr denselben Fehler mit Geld', 56),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'28px' } },
      h('div', { style: { display:'flex', flexDirection:'column', alignItems:'center', gap:'4px' } },
        h('span', { style: { fontSize:'160px', fontWeight:800, color: C.red, lineHeight:'1', letterSpacing:'-4px' } }, '95'),
        h('span', { style: { fontSize:'40px', fontWeight:700, color: C.textMuted, letterSpacing:'3px' } }, 'PROZENT'),
      ),
      h('div', { style: { display:'flex', flexDirection:'column', gap:'12px', alignItems:'center' } },
        h('span', { style: { fontSize:'30px', fontWeight:600, color: C.textSoft, lineHeight:'1.4', textAlign:'center' } },
          'scheitern an ihren Finanz-Vorsätzen'),
        h('span', { style: { fontSize:'26px', fontWeight:500, color: C.textMuted, lineHeight:'1.5', textAlign:'center' } },
          'Nicht wegen mangelnder Disziplin — sondern weil der Plan fehlt.'),
      ),
      h('div', { style: { display:'flex', justifyContent:'center', gap:'16px' } },
        h('div', { style: { display:'flex', width:'18px', height:'18px', borderRadius:'9px', backgroundColor:'rgba(239,68,68,0.7)' } }),
        h('div', { style: { display:'flex', width:'18px', height:'18px', borderRadius:'9px', backgroundColor:'rgba(239,68,68,0.5)' } }),
        h('div', { style: { display:'flex', width:'18px', height:'18px', borderRadius:'9px', backgroundColor:'rgba(239,68,68,0.5)' } }),
        h('div', { style: { display:'flex', width:'18px', height:'18px', borderRadius:'9px', backgroundColor:'rgba(239,68,68,0.3)' } }),
        h('div', { style: { display:'flex', width:'18px', height:'18px', borderRadius:'9px', backgroundColor: C.green } }),
      ),
    ),
    keyLearningEl('In diesem Carousel: 5 Vorsätze für 2027, die diesmal wirklich funktionieren.'),
    igHandleEl(),
  );

  // ========== SLIDE 2: WARUM VORSÄTZE SCHEITERN ==========
  const failReasons = [
    { num:'01', label:'ZU VAGE', text:'"Ich spare mehr" — kein Betrag, kein Datum, kein Konto', pct:80 },
    { num:'02', label:'KEIN SYSTEM', text:'Sparen per Hand statt automatischem Dauerauftrag', pct:60 },
    { num:'03', label:'KEIN STARTDATUM', text:'Ohne festes Datum stirbt jeder Vorsatz im Februar', pct:35 },
  ];
  const slide2 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H,
    padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    header('DAS PROBLEM'),
    headlineEl('Warum Vorsätze scheitern', 64),
    sublineEl('Die 3 häufigsten Fehler beim Jahreswechsel'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'18px' } },
      ...failReasons.map(item =>
        h('div', { style: { display:'flex', flexDirection:'column', gap:'10px', padding:'24px 28px',
          backgroundColor: C.cardBg, borderRadius:'18px' } },
          h('div', { style: { display:'flex', alignItems:'center', gap:'18px' } },
            h('span', { style: { fontSize:'40px', fontWeight:800, color: C.red, minWidth:'60px' } }, item.num),
            h('div', { style: { display:'flex', flexDirection:'column', gap:'2px' } },
              h('span', { style: { fontSize:'21px', fontWeight:700, letterSpacing:'2px', color: C.red } }, item.label),
              h('span', { style: { fontSize:'26px', fontWeight:600, color: C.text, lineHeight:'1.3' } }, item.text),
            ),
          ),
          h('div', { style: { display:'flex', height:'6px', backgroundColor: C.border, borderRadius:'3px', overflow:'hidden' } },
            h('div', { style: { display:'flex', width:`${item.pct}%`, height:'6px', backgroundColor: C.red, borderRadius:'3px' } }),
          ),
        )
      ),
    ),
    keyLearningEl('Ohne System ist jeder Vorsatz nur ein frommer Wunsch.', C.red),
    igHandleEl(),
  );

  // ========== SLIDE 3: VAGE VS. KONKRET ==========
  const slide3 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H,
    padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    header('DIE WAHRHEIT'),
    headlineEl('Vage vs. Konkret', 64),
    sublineEl('Der Unterschied, der alles entscheidet'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px' } },
      h('div', { style: { display:'flex', gap:'16px' } },
        // Links: scheitert
        h('div', { style: { display:'flex', flex:'1', flexDirection:'column',
          backgroundColor: 'rgba(239,68,68,0.1)', borderRadius:'20px', padding:'30px', gap:'14px',
          border: '1px solid rgba(239,68,68,0.3)' } },
          h('span', { style: { fontSize:'21px', fontWeight:700, letterSpacing:'2px', color: C.red } }, 'SCHEITERT'),
          h('div', { style: { display:'flex', width:'100%', height:'3px', backgroundColor:'rgba(239,68,68,0.3)', borderRadius:'2px' } }),
          h('span', { style: { fontSize:'28px', fontWeight:700, color: C.textSoft, lineHeight:'1.4' } },
            '"Ich spare 2027 mehr Geld."'),
          h('div', { style: { display:'flex', flexDirection:'column', gap:'10px', marginTop:'4px' } },
            h('span', { style: { fontSize:'22px', fontWeight:500, color: 'rgba(255,255,255,0.4)', lineHeight:'1.5' } }, 'Kein Betrag'),
            h('span', { style: { fontSize:'22px', fontWeight:500, color: 'rgba(255,255,255,0.4)', lineHeight:'1.5' } }, 'Kein Konto'),
            h('span', { style: { fontSize:'22px', fontWeight:500, color: 'rgba(255,255,255,0.4)', lineHeight:'1.5' } }, 'Kein Datum'),
          ),
        ),
        // Rechts: funktioniert
        h('div', { style: { display:'flex', flex:'1', flexDirection:'column',
          backgroundColor: 'rgba(16,185,129,0.1)', borderRadius:'20px', padding:'30px', gap:'14px',
          border: '1px solid rgba(16,185,129,0.3)' } },
          h('span', { style: { fontSize:'21px', fontWeight:700, letterSpacing:'2px', color: C.green } }, 'FUNKTIONIERT'),
          h('div', { style: { display:'flex', width:'100%', height:'3px', backgroundColor:'rgba(16,185,129,0.3)', borderRadius:'2px' } }),
          h('span', { style: { fontSize:'28px', fontWeight:700, color: C.textSoft, lineHeight:'1.4' } },
            '"2. Jan.: 100 EUR Dauerauftrag auf ETF-Konto."'),
          h('div', { style: { display:'flex', flexDirection:'column', gap:'10px', marginTop:'4px' } },
            h('span', { style: { fontSize:'22px', fontWeight:500, color: 'rgba(255,255,255,0.65)', lineHeight:'1.5' } }, 'Konkreter Betrag'),
            h('span', { style: { fontSize:'22px', fontWeight:500, color: 'rgba(255,255,255,0.65)', lineHeight:'1.5' } }, 'Konkretes Konto'),
            h('span', { style: { fontSize:'22px', fontWeight:500, color: 'rgba(255,255,255,0.65)', lineHeight:'1.5' } }, 'Konkretes Datum'),
          ),
        ),
      ),
    ),
    keyLearningEl('Konkret und automatisch schlägt vage und motiviert jedes Mal.'),
    igHandleEl(),
  );

  // ========== SLIDE 4: DIE 5 VORSÄTZE ==========
  const vorsaetze = [
    { num:'01', title:'Notgroschen aufbauen', sub:'3 Monatsgehälter auf Tagesgeld (bis 4,0 % p.a.)' },
    { num:'02', title:'Altersvorsorge-Depot', sub:'Ab 1. Januar: Bis 540 EUR Förderung vom Staat', highlight: true },
    { num:'03', title:'ETF-Sparplan starten', sub:'Mind. 50 EUR/Monat — automatisch, nicht manuell' },
    { num:'04', title:'Versicherungs-Check', sub:'PHV und Berufsunfähigkeit prüfen oder abschliessen' },
    { num:'05', title:'Steuererklärung 2026', sub:'Frist: 31. März 2027 — im Schnitt 1.095 EUR zurück' },
  ];
  const slide4 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H,
    padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    header('DEIN PLAN 2027'),
    headlineEl('5 Vorsätze, die wirklich klappen', 60),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'14px' } },
      ...vorsaetze.map(item =>
        h('div', { style: { display:'flex', flexDirection:'row', alignItems:'center', gap:'20px',
          padding:'18px 24px', backgroundColor: C.cardBg, borderRadius:'16px',
          border: item.highlight ? `1px solid ${C.green}` : '1px solid rgba(255,255,255,0.08)' } },
          h('span', { style: { fontSize:'34px', fontWeight:800,
            color: item.highlight ? C.green : C.textMuted, minWidth:'52px' } }, item.num),
          h('div', { style: { display:'flex', flexDirection:'column', gap:'2px' } },
            h('span', { style: { fontSize:'28px', fontWeight:700, color: C.text } }, item.title),
            h('span', { style: { fontSize:'21px', fontWeight:500, color: C.textMuted, lineHeight:'1.4' } }, item.sub),
          ),
        )
      ),
    ),
    keyLearningEl('Vorsatz 02 startet am 1. Januar 2027 — Warteliste jetzt setzen!', C.green),
    igHandleEl(),
  );

  // ========== SLIDE 5: DIE ZAHLEN (SVG Chart) ==========
  const chartW = 870, chartH = 400;
  const maxVal = 9500;
  const padL = 20, padR = 20, padT = 20, padB = 20;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  // 50 EUR/Monat über 10 Jahre: ETF (7 % p.a.) vs. Girokonto (0,5 % p.a.)
  const etfVals  = [0, 624, 1289, 2000, 2758, 3568, 4432, 5355, 6341, 7393, 8655];
  const gkVals   = [0, 603, 1209, 1818, 2430, 3045, 3663, 4284, 4909, 5537, 6168];
  const nYears   = etfVals.length;

  const xp = i => padL + (i / (nYears - 1)) * plotW;
  const yp = v => padT + plotH - (v / maxVal) * plotH;

  const etfPath = etfVals.map((v, i) => `${i===0?'M':'L'} ${xp(i).toFixed(1)} ${yp(v).toFixed(1)}`).join(' ');
  const gkPath  = gkVals.map((v, i)  => `${i===0?'M':'L'} ${xp(i).toFixed(1)} ${yp(v).toFixed(1)}`).join(' ');

  const chartSvg = `<svg width="${chartW}" height="${chartH}" viewBox="0 0 ${chartW} ${chartH}" xmlns="http://www.w3.org/2000/svg">
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT+plotH}" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
    <line x1="${padL}" y1="${padT+plotH}" x2="${padL+plotW}" y2="${padT+plotH}" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
    <line x1="${padL}" y1="${yp(2500).toFixed(1)}" x2="${padL+plotW}" y2="${yp(2500).toFixed(1)}" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="6,6"/>
    <line x1="${padL}" y1="${yp(5000).toFixed(1)}" x2="${padL+plotW}" y2="${yp(5000).toFixed(1)}" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="6,6"/>
    <line x1="${padL}" y1="${yp(7500).toFixed(1)}" x2="${padL+plotW}" y2="${yp(7500).toFixed(1)}" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="6,6"/>
    <path d="${gkPath}"  stroke="rgba(255,255,255,0.3)" stroke-width="3" fill="none"/>
    <path d="${etfPath}" stroke="#10B981" stroke-width="4.5" fill="none"/>
    <circle cx="${xp(10).toFixed(1)}" cy="${yp(8655).toFixed(1)}" r="9" fill="#10B981"/>
    <circle cx="${xp(10).toFixed(1)}" cy="${yp(6168).toFixed(1)}" r="7" fill="rgba(255,255,255,0.35)"/>
    <circle cx="${xp(5).toFixed(1)}"  cy="${yp(3568).toFixed(1)}" r="6" fill="#10B981"/>
    <circle cx="${xp(5).toFixed(1)}"  cy="${yp(3045).toFixed(1)}" r="5" fill="rgba(255,255,255,0.3)"/>
  </svg>`;
  const chartSrc = `data:image/svg+xml;base64,${Buffer.from(chartSvg).toString('base64')}`;

  const slide5 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H,
    padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    header('DIE ZAHLEN'),
    headlineEl('50 EUR/Monat — was nach 10 Jahren passiert', 54),
    sublineEl('ETF-Sparplan (7 % p.a.) vs. Girokonto (0,5 % p.a.)'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px' } },
      h('img', { src: chartSrc, width: chartW, height: chartH, style: { objectFit:'contain' } }),
      h('div', { style: { display:'flex', justifyContent:'space-between', paddingLeft:'20px', paddingRight:'20px' } },
        h('span', { style: { fontSize:'21px', color: C.textMuted } }, 'Jahr 0'),
        h('span', { style: { fontSize:'21px', color: C.textMuted } }, 'Jahr 5'),
        h('span', { style: { fontSize:'21px', color: C.textMuted } }, 'Jahr 10'),
      ),
      h('div', { style: { display:'flex', gap:'24px', marginTop:'4px' } },
        h('div', { style: { display:'flex', alignItems:'center', gap:'10px' } },
          h('div', { style: { display:'flex', width:'28px', height:'4px', backgroundColor: C.green, borderRadius:'2px' } }),
          h('span', { style: { fontSize:'24px', fontWeight:600, color: C.green } }, 'ETF: 8.655 EUR'),
        ),
        h('div', { style: { display:'flex', alignItems:'center', gap:'10px' } },
          h('div', { style: { display:'flex', width:'28px', height:'4px', backgroundColor:'rgba(255,255,255,0.3)', borderRadius:'2px' } }),
          h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted } }, 'Girokonto: 6.168 EUR'),
        ),
      ),
      h('div', { style: { display:'flex', alignItems:'center', gap:'12px', backgroundColor:'rgba(16,185,129,0.1)',
        borderRadius:'14px', padding:'14px 22px', border:'1px solid rgba(16,185,129,0.3)' } },
        h('span', { style: { fontSize:'30px', fontWeight:800, color: C.green } }, '+2.487 EUR mehr'),
        h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted } }, 'allein durch 7 % ETF-Rendite'),
      ),
    ),
    keyLearningEl('7 % p.a. ist der langfristige historische Durchschnitt des MSCI World.', C.green),
    igHandleEl(),
  );

  // ========== SLIDE 6: 5 AKTIONEN HEUTE ==========
  const aktionen = [
    { num:'01', text:'Altersvorsorge-Depot Warteliste setzen', time:'5 Min.' },
    { num:'02', text:'Automatischen ETF-Sparplan einrichten', time:'10 Min.' },
    { num:'03', text:'PHV prüfen oder erstmals abschliessen', time:'5 Min.' },
    { num:'04', text:'Freistellungsauftrag aktualisieren', time:'3 Min.' },
    { num:'05', text:'Kalender: Steuer bis 31. März 2027', time:'2 Min.' },
  ];
  const slide6 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H,
    padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    header('DEIN START HEUTE'),
    headlineEl('5 Aktionen — noch heute erledigt', 58),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'13px' } },
      ...aktionen.map((item, i) => {
        const pct = (i + 1) * 20;
        const isLast = i === 4;
        return h('div', { style: { display:'flex', flexDirection:'column', gap:'8px', padding:'18px 24px',
          backgroundColor: C.cardBg, borderRadius:'16px' } },
          h('div', { style: { display:'flex', alignItems:'center', justifyContent:'space-between' } },
            h('div', { style: { display:'flex', alignItems:'center', gap:'18px' } },
              h('span', { style: { fontSize:'34px', fontWeight:800, color: isLast ? C.green : C.text, minWidth:'52px' } }, item.num),
              h('span', { style: { fontSize:'26px', fontWeight:600, color: C.text, lineHeight:'1.3' } }, item.text),
            ),
            h('span', { style: { fontSize:'21px', fontWeight:600, color: C.green,
              backgroundColor:'rgba(16,185,129,0.12)', padding:'6px 14px', borderRadius:'8px' } }, item.time),
          ),
          h('div', { style: { display:'flex', height:'5px', backgroundColor: C.border, borderRadius:'3px', overflow:'hidden' } },
            h('div', { style: { display:'flex', width:`${pct}%`, height:'5px',
              backgroundColor: isLast ? C.green : C.text, borderRadius:'3px' } }),
          ),
        );
      }),
    ),
    keyLearningEl('Total: 25 Minuten für ein besseres Finanzjahr 2027.', C.green),
    igHandleEl(),
  );

  // ========== SLIDE 7: CTA ==========
  const slide7 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H,
    padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    h('div', { style: { display:'flex', flexDirection:'row', justifyContent:'flex-start',
      alignItems:'flex-start', marginBottom:'20px' } },
      badgeEl('UND JETZT DU'),
    ),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center',
      alignItems:'center', gap:'32px' } },
      h('img', { src: logoB64, width: 160, height: 160, style: { borderRadius:'24px' } }),
      h('span', { style: { fontSize:'50px', fontWeight:800, color: C.text, lineHeight:'1.2',
        textAlign:'center', letterSpacing:'-1px' } },
        'Welchen Vorsatz setzt du 2027 als Erstes um?'),
      h('span', { style: { fontSize:'28px', fontWeight:500, color: C.textMuted, textAlign:'center', lineHeight:'1.5' } },
        'Schreib es in die Kommentare — du bist damit nicht allein.'),
      h('div', { style: { display:'flex', flexDirection:'column', gap:'10px', alignItems:'center' } },
        h('span', { style: { fontSize:'30px', fontWeight:700, color: C.green } }, 'Speichern nicht vergessen'),
        h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted } }, 'damit du es im Januar wiederfindest'),
      ),
    ),
    keyLearningEl('Folge @benarofinanzen für tägliche Finanztipps rund um Sparen und Investieren.', C.green),
    igHandleEl(),
  );

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7];
  const outDir = path.join(__dirname, 'output/carousel_2026-12-08/slides');

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width:W, height:H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(outDir, `slide-${String(i+1).padStart(2,'0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i+1}/${slides.length} generiert`);
  }
  console.log('Alle Slides fertig!');
}

main().catch(e => { console.error(e); process.exit(1); });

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
    bg: '#001F61',
    text: '#FFFFFF',
    textSoft: '#E5E7EB',
    textMuted: '#9CA3AF',
    cardBg: 'rgba(255,255,255,0.1)',
    border: 'rgba(255,255,255,0.2)',
    green: '#10B981',
    red: '#EF4444',
  };

  const W = 1080, H = 1350, P = 70;

  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(
    path.join(__dirname, 'skills/instagram-carousel-skill/templates/benaro-logo.jpg')
  ).toString('base64');

  const h = (type, props, ...ch) => ({
    type, props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch }
  });

  function logo() {
    return h('img', { src: logoB64, width: 120, height: 120, style: { objectFit:'cover', borderRadius:'12px' }});
  }

  function topRow(badgeText) {
    return h('div', { style: { display:'flex', flexDirection:'row', alignItems:'flex-start', marginBottom:'20px', gap:'16px' }},
      h('div', { style: { display:'flex', flex:'1' }},
        h('span', { style: {
          display:'flex', fontSize:'22px', fontWeight:700, letterSpacing:'3px',
          color: C.text, backgroundColor: C.cardBg, padding:'10px 22px', borderRadius:'12px'
        }}, badgeText),
      ),
      logo(),
    );
  }

  function headline(text, size) {
    const sz = size || 64;
    return h('span', { style: {
      fontSize:`${sz}px`, fontWeight:800, color: C.text,
      lineHeight:'1.08', letterSpacing:'-1.5px', marginBottom:'6px'
    }}, text);
  }

  function subline(text) {
    return h('span', { style: {
      fontSize:'28px', fontWeight:500, color: C.textMuted, lineHeight:'1.5', marginTop:'8px'
    }}, text);
  }

  function keyLearning(text, accent) {
    const accentColor = accent || C.text;
    return h('div', { style: {
      display:'flex', alignItems:'center', gap:'14px',
      backgroundColor: C.cardBg, borderRadius:'16px', padding:'22px 28px', marginTop:'24px'
    }},
      h('div', { style: { display:'flex', width:'6px', minHeight:'40px', backgroundColor: accentColor, borderRadius:'3px' }}),
      h('span', { style: { fontSize:'27px', fontWeight:600, color: C.text, lineHeight:'1.4' }}, text),
    );
  }

  function igHandle() {
    return h('div', { style: { display:'flex', alignItems:'center', marginTop:'14px' }},
      h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted }}, '@benarofinanzen'),
    );
  }

  // =========================================================
  // SLIDE 1 — HOOK: Altersvorsorge-Depot startet in 3 Wochen
  // =========================================================
  const slide1 = h('div', { style: {
    display:'flex', flexDirection:'column', width:W, height:H, padding:`${P}px`,
    backgroundColor: C.bg, fontFamily:'Outfit'
  }},
    topRow('NUR NOCH 3 WOCHEN'),
    headline('Das größte\nFinanz-Upgrade\ndeines Lebens\nstartet jetzt.', 58),
    subline('Altersvorsorge-Depot ab 1. Januar 2027'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'24px' }},
      // Kalender-Visual: Dez 31 -> Jan 1
      h('div', { style: { display:'flex', flexDirection:'row', gap:'24px', justifyContent:'center', alignItems:'center' }},
        h('div', { style: { display:'flex', flexDirection:'column', alignItems:'center', gap:'10px' }},
          h('span', { style: { fontSize:'22px', fontWeight:700, letterSpacing:'3px', color: C.textMuted }}, 'DEZEMBER'),
          h('div', { style: {
            display:'flex', width:'170px', height:'170px', backgroundColor: C.cardBg,
            borderRadius:'24px', alignItems:'center', justifyContent:'center',
            border: `2px solid rgba(255,255,255,0.2)`
          }},
            h('span', { style: { fontSize:'88px', fontWeight:800, color: C.text }}, '31'),
          ),
          h('span', { style: { fontSize:'22px', fontWeight:600, color: C.textMuted }}, 'Jetzt starten'),
        ),
        h('div', { style: { display:'flex', flexDirection:'column', alignItems:'center', gap:'8px', paddingBottom:'20px' }},
          h('div', { style: { width:'50px', height:'4px', backgroundColor: C.green, borderRadius:'2px' }}),
          h('div', { style: { width:'0', height:'0',
            borderTop:'12px solid transparent', borderBottom:'12px solid transparent',
            borderLeft:`14px solid ${C.green}`
          }}),
        ),
        h('div', { style: { display:'flex', flexDirection:'column', alignItems:'center', gap:'10px' }},
          h('span', { style: { fontSize:'22px', fontWeight:700, letterSpacing:'3px', color: C.green }}, 'JANUAR 2027'),
          h('div', { style: {
            display:'flex', width:'170px', height:'170px', backgroundColor: 'rgba(16,185,129,0.15)',
            borderRadius:'24px', alignItems:'center', justifyContent:'center',
            border: `2px solid ${C.green}`
          }},
            h('span', { style: { fontSize:'88px', fontWeight:800, color: C.green }}, '1'),
          ),
          h('span', { style: { fontSize:'22px', fontWeight:600, color: C.green }}, 'Start'),
        ),
      ),
      // Info-Karten
      h('div', { style: { display:'flex', flexDirection:'row', gap:'14px' }},
        ...[
          { label: 'Foerderung', value: 'bis 540 €/Jahr', color: C.green },
          { label: 'Zielgruppe', value: 'Alle Deutschen', color: C.text },
          { label: 'Depot nötig', value: 'Ja — jetzt!', color: C.red },
        ].map(item => h('div', { style: {
          display:'flex', flex:'1', flexDirection:'column', gap:'6px',
          backgroundColor: C.cardBg, borderRadius:'18px', padding:'18px 16px'
        }},
          h('span', { style: { fontSize:'21px', fontWeight:500, color: C.textMuted, lineHeight:'1.3' }}, item.label),
          h('span', { style: { fontSize:'24px', fontWeight:800, color: item.color, lineHeight:'1.2' }}, item.value),
        ))
      ),
    ),
    keyLearning('Ohne Depot kein Zugang zum Altersvorsorge-Depot ab 2027.'),
    igHandle(),
  );

  // =========================================================
  // SLIDE 2 — STAT HERO: Das Problem
  // =========================================================
  const slide2 = h('div', { style: {
    display:'flex', flexDirection:'column', width:W, height:H, padding:`${P}px`,
    backgroundColor: C.bg, fontFamily:'Outfit'
  }},
    topRow('DAS PROBLEM'),
    headline('17 Millionen\nDeutsche haben\nnoch kein Depot.', 60),
    subline('Und werden das Altersvorsorge-Depot verpassen.'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', alignItems:'center', gap:'28px' }},
      h('div', { style: {
        display:'flex', flexDirection:'column', alignItems:'center',
        backgroundColor: C.cardBg, borderRadius:'28px', padding:'40px 70px', gap:'6px'
      }},
        h('span', { style: { fontSize:'140px', fontWeight:800, color: C.text, lineHeight:'0.95', letterSpacing:'-4px' }}, '17'),
        h('span', { style: { fontSize:'40px', fontWeight:700, color: C.textMuted, letterSpacing:'-1px' }}, 'Millionen'),
        h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted, textAlign:'center', lineHeight:'1.4' }}, 'Deutsche ohne ETF-Depot'),
      ),
      h('div', { style: { display:'flex', flexDirection:'column', gap:'12px', width:'100%' }},
        h('div', { style: { display:'flex', flexDirection:'row', justifyContent:'space-between' }},
          h('span', { style: { fontSize:'24px', fontWeight:600, color: C.textMuted }}, '0'),
          h('span', { style: { fontSize:'24px', fontWeight:600, color: C.textMuted }}, '40 Mio. anspruchsberechtigt'),
        ),
        h('div', { style: {
          display:'flex', height:'24px', backgroundColor: C.border, borderRadius:'12px', overflow:'hidden'
        }},
          h('div', { style: {
            display:'flex', width:'43%', height:'24px',
            backgroundColor: C.red, borderRadius:'12px'
          }}),
        ),
        h('span', { style: { fontSize:'24px', fontWeight:700, color: C.red }}, '43 % noch ohne Depot'),
      ),
    ),
    keyLearning('Jeder kann heute noch ein Depot eröffnen — in 10 Minuten.'),
    igHandle(),
  );

  // =========================================================
  // SLIDE 3 — KONTRAST: Sparbuch vs. ETF-Depot
  // =========================================================
  const slide3 = h('div', { style: {
    display:'flex', flexDirection:'column', width:W, height:H, padding:`${P}px`,
    backgroundColor: C.bg, fontFamily:'Outfit'
  }},
    topRow('DER UNTERSCHIED'),
    headline('Sparbuch\noder ETF-Depot?\nDie ehrliche\nRechnung.', 56),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px' }},
      h('div', { style: { display:'flex', flexDirection:'row', gap:'14px' }},
        h('div', { style: {
          display:'flex', flex:'1', flexDirection:'column', gap:'12px',
          backgroundColor: 'rgba(239,68,68,0.1)', borderRadius:'20px', padding:'28px',
          border: `1px solid rgba(239,68,68,0.3)`
        }},
          h('span', { style: { fontSize:'22px', fontWeight:700, letterSpacing:'2px', color: C.red }}, 'SPARBUCH'),
          h('div', { style: { width:'100%', height:'2px', backgroundColor: 'rgba(239,68,68,0.25)', borderRadius:'1px' }}),
          h('span', { style: { fontSize:'54px', fontWeight:800, color: C.red, lineHeight:'1' }}, '0,5 %'),
          h('span', { style: { fontSize:'23px', fontWeight:500, color: C.textSoft }}, 'Zinsen p.a.'),
          h('div', { style: { height:'1px', backgroundColor: C.border }}),
          h('span', { style: { fontSize:'23px', fontWeight:500, color: C.textSoft, lineHeight:'1.4' }}, '10.000 € nach 30 Jahren:'),
          h('span', { style: { fontSize:'38px', fontWeight:800, color: C.red }}, '11.614 €'),
          h('span', { style: { fontSize:'21px', fontWeight:500, color: 'rgba(239,68,68,0.6)' }}, 'Real: Kaufkraftverlust'),
        ),
        h('div', { style: {
          display:'flex', flex:'1', flexDirection:'column', gap:'12px',
          backgroundColor: 'rgba(16,185,129,0.1)', borderRadius:'20px', padding:'28px',
          border: `1px solid rgba(16,185,129,0.4)`
        }},
          h('span', { style: { fontSize:'22px', fontWeight:700, letterSpacing:'2px', color: C.green }}, 'ETF-DEPOT'),
          h('div', { style: { width:'100%', height:'2px', backgroundColor: 'rgba(16,185,129,0.25)', borderRadius:'1px' }}),
          h('span', { style: { fontSize:'54px', fontWeight:800, color: C.green, lineHeight:'1' }}, '~ 7 %'),
          h('span', { style: { fontSize:'23px', fontWeight:500, color: C.textSoft }}, 'Rendite p.a. historisch'),
          h('div', { style: { height:'1px', backgroundColor: C.border }}),
          h('span', { style: { fontSize:'23px', fontWeight:500, color: C.textSoft, lineHeight:'1.4' }}, '10.000 € nach 30 Jahren:'),
          h('span', { style: { fontSize:'38px', fontWeight:800, color: C.green }}, '76.123 €'),
          h('span', { style: { fontSize:'21px', fontWeight:500, color: 'rgba(16,185,129,0.6)' }}, '+ staatl. Förderung ab 2027'),
        ),
      ),
    ),
    keyLearning('7x mehr Vermögen — nur durch den richtigen Ort für dein Geld.'),
    igHandle(),
  );

  // =========================================================
  // SLIDE 4 — 5 SCHRITTE: Depot eröffnen
  // =========================================================
  const steps = [
    { num:'01', title:'Broker wählen', desc:'Trade Republic, Scalable oder ING', done: true },
    { num:'02', title:'Depot eröffnen', desc:'Komplett digital, 10 Minuten', done: true },
    { num:'03', title:'VideoIdent', desc:'Legitimation per App', done: false },
    { num:'04', title:'ETF aussuchen', desc:'z.B. MSCI World oder FTSE All-World', done: false },
    { num:'05', title:'Sparplan einrichten', desc:'Ab 1 Euro pro Monat möglich', done: false },
  ];

  const slide4 = h('div', { style: {
    display:'flex', flexDirection:'column', width:W, height:H, padding:`${P}px`,
    backgroundColor: C.bg, fontFamily:'Outfit'
  }},
    topRow('DEIN FAHRPLAN'),
    headline('Dein erstes\nDepot in\n5 Schritten.', 68),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'13px' }},
      ...steps.map((step, idx) => h('div', { style: {
        display:'flex', flexDirection:'row', alignItems:'center', gap:'18px',
        backgroundColor: C.cardBg, borderRadius:'18px', padding:'18px 22px',
        border: idx < 2 ? `1px solid rgba(16,185,129,0.4)` : `1px solid transparent`
      }},
        h('span', { style: { fontSize:'34px', fontWeight:800, color: idx < 2 ? C.green : C.text, minWidth:'54px' }}, step.num),
        h('div', { style: { display:'flex', flexDirection:'column', gap:'3px', flex:'1' }},
          h('span', { style: { fontSize:'27px', fontWeight:700, color: C.text, lineHeight:'1.2' }}, step.title),
          h('span', { style: { fontSize:'22px', fontWeight:400, color: C.textMuted, lineHeight:'1.3' }}, step.desc),
        ),
        idx < 2
          ? h('div', { style: {
              display:'flex', width:'34px', height:'34px', borderRadius:'17px',
              backgroundColor: C.green, alignItems:'center', justifyContent:'center'
            }},
              h('span', { style: { fontSize:'16px', fontWeight:800, color:'#FFFFFF' }}, 'OK')
            )
          : h('div', { style: {
              display:'flex', width:'34px', height:'34px', borderRadius:'17px',
              backgroundColor: C.border
            }}),
      ))
    ),
    keyLearning('Schritte 1 und 2 dauern zusammen weniger als 10 Minuten.'),
    igHandle(),
  );

  // =========================================================
  // SLIDE 5 — ETF-AUSWAHL: 3 ETFs für Anfänger
  // =========================================================
  const etfs = [
    { num:'1.', name:'MSCI World', detail:'ca. 1.400 Aktien', region:'Industrieländer', ter:'TER: ab 0,12 %', star: true },
    { num:'2.', name:'FTSE All-World', detail:'ca. 3.700 Aktien', region:'Weltweit inkl. Schwellenländer', ter:'TER: ab 0,15 %', star: false },
    { num:'3.', name:'MSCI World ESG', detail:'ca. 700 Aktien', region:'Nachhaltig, Industrieländer', ter:'TER: ab 0,17 %', star: false },
  ];

  const slide5 = h('div', { style: {
    display:'flex', flexDirection:'column', width:W, height:H, padding:`${P}px`,
    backgroundColor: C.bg, fontFamily:'Outfit'
  }},
    topRow('ETF FÜR ANFÄNGER'),
    headline('3 ETFs die\njeder kennen\nsollte.', 68),
    subline('Einfach, günstig, global diversifiziert'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px' }},
      ...etfs.map((etf) => h('div', { style: {
        display:'flex', flexDirection:'row', gap:'18px', alignItems:'center',
        backgroundColor: etf.star ? 'rgba(16,185,129,0.12)' : C.cardBg,
        borderRadius:'20px', padding:'22px 26px',
        border: etf.star ? `1px solid rgba(16,185,129,0.5)` : `1px solid ${C.border}`
      }},
        h('div', { style: {
          display:'flex', width:'56px', height:'56px', borderRadius:'14px',
          backgroundColor: etf.star ? C.green : 'rgba(255,255,255,0.08)',
          alignItems:'center', justifyContent:'center', flexShrink:'0'
        }},
          h('span', { style: { fontSize:'24px', fontWeight:800, color:'#FFFFFF' }}, etf.num),
        ),
        h('div', { style: { display:'flex', flexDirection:'column', gap:'3px', flex:'1' }},
          h('span', { style: { fontSize:'30px', fontWeight:800, color: etf.star ? C.green : C.text }}, etf.name),
          h('span', { style: { fontSize:'22px', fontWeight:500, color: C.textSoft }}, etf.detail),
          h('span', { style: { fontSize:'21px', fontWeight:400, color: C.textMuted }}, etf.region),
        ),
        h('div', { style: {
          display:'flex', backgroundColor: C.cardBg, borderRadius:'10px', padding:'8px 12px', flexShrink:'0'
        }},
          h('span', { style: { fontSize:'21px', fontWeight:600, color: C.textSoft }}, etf.ter),
        ),
      ))
    ),
    keyLearning('Tipp: Ein einziger MSCI World ETF reicht für den Start.'),
    igHandle(),
  );

  // =========================================================
  // SLIDE 6 — ZINSESZINS-CHART: 100 € Sparplan über 30 Jahre
  // =========================================================
  const svgW = 880, svgH = 360;
  const monthlyRateETF = Math.pow(1.07, 1/12) - 1;
  const monthlyRateSpar = Math.pow(1.005, 1/12) - 1;
  const years = 30;
  const maxY = 125000;

  const toX = (y) => 30 + (y / years) * (svgW - 40);
  const toY = (v) => (svgH - 10) - (v / maxY) * (svgH - 20);

  const etfPts = [], sparPts = [];
  for (let y = 0; y <= years; y++) {
    const m = y * 12;
    const ev = m === 0 ? 0 : 100 * (Math.pow(1 + monthlyRateETF, m) - 1) / monthlyRateETF;
    const sv = m === 0 ? 0 : 100 * (Math.pow(1 + monthlyRateSpar, m) - 1) / monthlyRateSpar;
    etfPts.push([toX(y), toY(ev)]);
    sparPts.push([toX(y), toY(sv)]);
  }

  const etfD = etfPts.map((p,i) => `${i===0?'M':'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const sparD = sparPts.map((p,i) => `${i===0?'M':'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const fillD = etfD + ` L${toX(30).toFixed(1)},${svgH} L${toX(0).toFixed(1)},${svgH} Z`;

  const chartSvg = `<svg width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0.02"/>
    </linearGradient>
  </defs>
  <line x1="${toX(0)}" y1="${toY(0)}" x2="${toX(30)}" y2="${toY(0)}" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
  <line x1="${toX(0)}" y1="${toY(30000)}" x2="${toX(30)}" y2="${toY(30000)}" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="6,6"/>
  <line x1="${toX(0)}" y1="${toY(60000)}" x2="${toX(30)}" y2="${toY(60000)}" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="6,6"/>
  <line x1="${toX(0)}" y1="${toY(90000)}" x2="${toX(30)}" y2="${toY(90000)}" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="6,6"/>
  <line x1="${toX(0)}" y1="${toY(120000)}" x2="${toX(30)}" y2="${toY(120000)}" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="6,6"/>
  <path d="${fillD}" fill="url(#g1)"/>
  <path d="${sparD}" stroke="#EF4444" stroke-width="3" fill="none" stroke-dasharray="10,5"/>
  <path d="${etfD}" stroke="#10B981" stroke-width="4" fill="none"/>
  <circle cx="${toX(30).toFixed(1)}" cy="${toY(etfPts[30][1] > 0 ? maxY : 0).toFixed(1)}" r="8" fill="#10B981"/>
</svg>`;

  const chartSrc = `data:image/svg+xml;base64,${Buffer.from(chartSvg).toString('base64')}`;

  const slide6 = h('div', { style: {
    display:'flex', flexDirection:'column', width:W, height:H, padding:`${P}px`,
    backgroundColor: C.bg, fontFamily:'Outfit'
  }},
    topRow('DER ZINSESZINS'),
    headline('100 € pro Monat.\n30 Jahre warten.\nWas bleibt übrig?', 58),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px' }},
      h('img', { src: chartSrc, width: svgW, height: svgH, style: { objectFit:'contain' }}),
      h('div', { style: { display:'flex', flexDirection:'row', gap:'16px', marginTop:'4px' }},
        h('div', { style: {
          display:'flex', flex:'1', flexDirection:'row', alignItems:'center', gap:'12px',
          backgroundColor: 'rgba(16,185,129,0.1)', borderRadius:'14px', padding:'16px 20px'
        }},
          h('div', { style: { width:'28px', height:'4px', backgroundColor: C.green, borderRadius:'2px', flexShrink:'0' }}),
          h('div', { style: { display:'flex', flexDirection:'column', gap:'2px' }},
            h('span', { style: { fontSize:'21px', fontWeight:500, color: C.textMuted }}, 'ETF-Sparplan'),
            h('span', { style: { fontSize:'30px', fontWeight:800, color: C.green }}, 'ca. 122.000 €'),
          ),
        ),
        h('div', { style: {
          display:'flex', flex:'1', flexDirection:'row', alignItems:'center', gap:'12px',
          backgroundColor: 'rgba(239,68,68,0.08)', borderRadius:'14px', padding:'16px 20px'
        }},
          h('div', { style: { width:'28px', height:'4px', backgroundColor: C.red, borderRadius:'2px', flexShrink:'0' }}),
          h('div', { style: { display:'flex', flexDirection:'column', gap:'2px' }},
            h('span', { style: { fontSize:'21px', fontWeight:500, color: C.textMuted }}, 'Sparbuch (0,5 %)'),
            h('span', { style: { fontSize:'30px', fontWeight:800, color: C.red }}, 'ca. 41.400 €'),
          ),
        ),
      ),
    ),
    keyLearning('Das ETF-Depot liefert fast 3x mehr Vermögen als das Sparbuch.'),
    igHandle(),
  );

  // =========================================================
  // SLIDE 7 — KEY LEARNINGS
  // =========================================================
  const learnings = [
    { num:'01', text:'Ohne Depot kein Altersvorsorge-Depot ab 2027', pct:25 },
    { num:'02', text:'Depot eröffnen geht digital in 10 Minuten', pct:50 },
    { num:'03', text:'1 ETF reicht — der MSCI World ist ideal für Anfänger', pct:75 },
    { num:'04', text:'100 €/Monat über 30 Jahre wachsen auf ca. 122.000 €', pct:100 },
  ];

  const slide7 = h('div', { style: {
    display:'flex', flexDirection:'column', width:W, height:H, padding:`${P}px`,
    backgroundColor: C.bg, fontFamily:'Outfit'
  }},
    topRow('DEINE TAKEAWAYS'),
    headline('Das nimmst\ndu heute mit.', 68),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'14px' }},
      ...learnings.map(l => h('div', { style: {
        display:'flex', flexDirection:'column', gap:'10px', padding:'20px 22px',
        backgroundColor: C.cardBg, borderRadius:'18px'
      }},
        h('div', { style: { display:'flex', alignItems:'center', gap:'18px' }},
          h('span', { style: { fontSize:'36px', fontWeight:800, color: l.pct===100 ? C.green : C.text, minWidth:'56px' }}, l.num),
          h('span', { style: { fontSize:'25px', fontWeight:600, color: C.text, lineHeight:'1.3' }}, l.text),
        ),
        h('div', { style: { display:'flex', height:'6px', backgroundColor: C.border, borderRadius:'3px', overflow:'hidden' }},
          h('div', { style: { display:'flex', width:`${l.pct}%`, height:'6px', backgroundColor: l.pct===100 ? C.green : C.text, borderRadius:'3px' }}),
        ),
      ))
    ),
    igHandle(),
  );

  // =========================================================
  // SLIDE 8 — CTA
  // =========================================================
  const slide8 = h('div', { style: {
    display:'flex', flexDirection:'column', width:W, height:H, padding:`${P}px`,
    backgroundColor: C.bg, fontFamily:'Outfit'
  }},
    topRow('JETZT HANDELN'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', alignItems:'center', gap:'24px' }},
      h('img', { src: logoB64, width:150, height:150, style: { objectFit:'cover', borderRadius:'22px' }}),
      h('span', { style: {
        fontSize:'50px', fontWeight:800, color: C.text, textAlign:'center',
        lineHeight:'1.15', letterSpacing:'-1.5px'
      }}, 'Hast du schon\ndein Depot?'),
      h('span', { style: {
        fontSize:'28px', fontWeight:500, color: C.textMuted, textAlign:'center', lineHeight:'1.5'
      }}, 'Teile diesen Post mit jemandem,\nder noch keins hat.'),
      h('div', { style: {
        display:'flex', flexDirection:'row', gap:'16px', width:'100%', marginTop:'8px'
      }},
        ...[
          { text:'Speichern nicht vergessen' },
          { text:'Schreib uns, wenn du Fragen hast' },
        ].map(item => h('div', { style: {
          display:'flex', flex:'1', alignItems:'center', justifyContent:'center',
          backgroundColor: C.cardBg, borderRadius:'16px', padding:'18px 14px'
        }},
          h('span', { style: { fontSize:'22px', fontWeight:600, color: C.textSoft, textAlign:'center', lineHeight:'1.3' }}, item.text),
        ))
      ),
    ),
    h('div', { style: { display:'flex', flexDirection:'column', alignItems:'center', gap:'6px', marginTop:'16px' }},
      h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted }}, 'Folge uns für tägliche Finanztipps'),
      igHandle(),
    ),
  );

  // =========================================================
  // RENDER ALL SLIDES
  // =========================================================
  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];
  const outputDir = path.join(__dirname, 'output', 'carousel_2026-12-09', 'slides');

  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width:W, height:H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode:'width', value:W } });
    const pngData = resvg.render();
    const pngPath = path.join(outputDir, `slide-${String(i+1).padStart(2,'0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i+1}/${slides.length} generiert`);
  }
  console.log('Alle Slides erfolgreich generiert!');
}

main().catch(e => { console.error(e); process.exit(1); });

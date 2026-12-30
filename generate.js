const fs = require('fs');
const path = require('path');
const TODAY = new Date().toISOString().slice(0,10);
async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');
  const fontDir = '/tmp/workspace/node_modules/@fontsource/outfit/files';
  const fonts = [400,500,600,700,800].flatMap(w => [
    { name:'Outfit', weight:w, style:'normal', data: fs.readFileSync(`${fontDir}/outfit-latin-${w}-normal.woff`) },
    { name:'Outfit', weight:w, style:'normal', data: fs.readFileSync(`${fontDir}/outfit-latin-ext-${w}-normal.woff`) },
  ]);
  const logo = 'data:image/jpeg;base64,' + fs.readFileSync('/tmp/workspace/skills/instagram-carousel-skill/templates/benaro-logo.jpg').toString('base64');
  const C = { bg:'#001f60', text:'#FFFFFF', textSoft:'#E5E7EB', textMuted:'#9CA3AF', cardBg:'rgba(255,255,255,0.1)', border:'rgba(255,255,255,0.2)', green:'#10B981', red:'#EF4444' };
  const W=1080, H=1350;
  const h = (type, props, ...ch) => ({ type, props: { ...props, children: ch.length===1 ? ch[0] : ch.length===0 ? undefined : ch } });
  const svgImg = (svg, w, hh) => h('img', { src:`data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`, width:w, height:hh });

  const top = (label) => h('div', { style:{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'24px' } },
    h('div', { style:{ display:'flex' } }, h('span', { style:{ display:'flex', fontSize:'22px', fontWeight:700, letterSpacing:'3px', color:C.text, backgroundColor:C.cardBg, padding:'10px 22px', borderRadius:'12px' } }, label)),
    h('img', { src:logo, width:120, height:120, style:{ borderRadius:'12px' } }));
  const headline = (t, size=64) => h('span', { style:{ fontSize:`${size}px`, fontWeight:800, color:C.text, lineHeight:'1.08', letterSpacing:'-1.5px' } }, t);
  const subline = (t) => h('span', { style:{ fontSize:'30px', fontWeight:500, color:C.textSoft, lineHeight:'1.4', marginTop:'16px' } }, t);
  const body = (...c) => h('div', { style:{ display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', marginTop:'24px', marginBottom:'24px' } }, ...c);
  const key = (t, accent=C.text) => h('div', { style:{ display:'flex', alignItems:'center', gap:'16px', backgroundColor:C.cardBg, borderRadius:'16px', padding:'22px 28px' } },
    h('div', { style:{ display:'flex', width:'6px', height:'44px', backgroundColor:accent, borderRadius:'3px' } }),
    h('span', { style:{ fontSize:'29px', fontWeight:600, color:C.text, lineHeight:'1.35' } }, t));
  const handle = () => h('span', { style:{ fontSize:'24px', fontWeight:500, color:C.textMuted, marginTop:'16px' } }, '@benarofinanzen');
  const root = (...c) => h('div', { style:{ display:'flex', flexDirection:'column', width:W, height:H, padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } }, ...c, handle());

  // Slide 1 – Hook: 30 Münz-Säulen -> Balkenvergleich als Mini-Grafik
  const s1svg = `<svg width="940" height="330" viewBox="0 0 940 330" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="20" width="940" height="120" rx="20" fill="#10B981"/>
    <rect x="0" y="180" width="${940*49840/71968}" height="120" rx="20" fill="#EF4444"/>
  </svg>`;
  const slide1 = root(top('ACHTUNG'),
    body(headline('Diese Zahl klingt harmlos und kostet dich 22.100 €', 76),
      h('div', { style:{ display:'flex', flexDirection:'column', marginTop:'36px', position:'relative' } },
        svgImg(s1svg, 940, 330),
        h('span', { style:{ position:'absolute', left:'28px', top:'56px', fontSize:'36px', fontWeight:800, color:'#001f60' } }, '0,2 % Kosten: 71.968 €'),
        h('span', { style:{ position:'absolute', left:'28px', top:'216px', fontSize:'36px', fontWeight:800, color:'#FFFFFF' } }, '1,5 % Kosten: 49.840 €'))),
    key('Beispiel: 10.000 € über 30 Jahre bei 7 % Bruttorendite'));

  // Slide 2 – Linienchart
  const pts = (r) => [0,5,10,15,20,25,30].map((y,i)=>{ const v=10000*Math.pow(1+r,y); return [i*140+20, 400-(v-0)/72000*380]; });
  const path_ = (p) => p.map((q,i)=>(i?'L':'M')+q[0]+' '+q[1]).join(' ');
  const pa = pts(.068), pb = pts(.055);
  const s2svg = `<svg width="880" height="420" viewBox="0 0 880 420" xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="400" x2="860" y2="400" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
    <path d="${path_(pa)}" stroke="#10B981" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${path_(pb)}" stroke="#EF4444" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${pa[6][0]}" cy="${pa[6][1]}" r="12" fill="#10B981"/><circle cx="${pb[6][0]}" cy="${pb[6][1]}" r="12" fill="#EF4444"/></svg>`;
  const legend = (col, t) => h('div', { style:{ display:'flex', alignItems:'center', gap:'12px' } }, h('div', { style:{ display:'flex', width:'22px', height:'22px', borderRadius:'11px', backgroundColor:col } }), h('span', { style:{ fontSize:'29px', fontWeight:600, color:C.text } }, t));
  const slide2 = root(top('DIE KURVE'), headline('Die Schere öffnet sich jedes Jahr weiter'),
    body(h('div', { style:{ display:'flex', flexDirection:'column', backgroundColor:C.cardBg, borderRadius:'24px', padding:'36px', gap:'20px' } },
      h('div', { style:{ display:'flex', gap:'36px' } }, legend(C.green,'0,2 % Kosten'), legend(C.red,'1,5 % Kosten')),
      svgImg(s2svg, 880, 420),
      h('div', { style:{ display:'flex', justifyContent:'space-between' } }, ['Start','10 Jahre','20 Jahre','30 Jahre'].map(t=>h('span', { style:{ fontSize:'26px', fontWeight:500, color:C.textMuted } }, t))))),
    key('Gebühren wirken wie der Zinseszins, nur rückwärts'));

  // Slide 3 – Stat hero
  const slide3 = root(top('DAS ERGEBNIS'), headline('So viel Unterschied nach 30 Jahren'),
    body(h('div', { style:{ display:'flex', flexDirection:'column', alignItems:'center', backgroundColor:C.cardBg, borderRadius:'24px', padding:'48px 36px', gap:'8px' } },
      h('span', { style:{ fontSize:'140px', fontWeight:800, color:C.red, letterSpacing:'-3px', lineHeight:'1' } }, '22.128 €'),
      h('span', { style:{ fontSize:'32px', fontWeight:600, color:C.textSoft, textAlign:'center', lineHeight:'1.35', marginTop:'12px' } }, 'weniger Vermögen, nur wegen 1,3 Prozentpunkten mehr Kosten pro Jahr'),
      h('div', { style:{ display:'flex', gap:'16px', marginTop:'28px' } },
        h('div', { style:{ display:'flex', flexDirection:'column', alignItems:'center', backgroundColor:'rgba(16,185,129,0.2)', borderRadius:'16px', padding:'18px 28px' } }, h('span', { style:{ fontSize:'44px', fontWeight:800, color:C.green } }, '71.968 €'), h('span', { style:{ fontSize:'24px', fontWeight:500, color:C.textSoft } }, 'bei 0,2 %')),
        h('div', { style:{ display:'flex', flexDirection:'column', alignItems:'center', backgroundColor:'rgba(239,68,68,0.2)', borderRadius:'16px', padding:'18px 28px' } }, h('span', { style:{ fontSize:'44px', fontWeight:800, color:C.red } }, '49.840 €'), h('span', { style:{ fontSize:'24px', fontWeight:500, color:C.textSoft } }, 'bei 1,5 %'))))),
    key('Das sind rund 44 % mehr Endvermögen bei niedrigen Kosten', C.red));

  // Slide 4 – Erwartung vs Realität
  const card = (lab, t1, t2, bgc, tc, lc) => h('div', { style:{ display:'flex', flex:'1', flexDirection:'column', backgroundColor:bgc, borderRadius:'22px', padding:'32px', gap:'16px' } },
    h('span', { style:{ fontSize:'22px', fontWeight:700, letterSpacing:'2px', color:lc } }, lab),
    h('span', { style:{ fontSize:'34px', fontWeight:800, color:tc, lineHeight:'1.2' } }, t1),
    h('span', { style:{ fontSize:'28px', fontWeight:500, color:tc, lineHeight:'1.4' } }, t2));
  const slide4 = root(top('DER IRRTUM'), headline('„Das sind doch nur 1,3 Prozent“'),
    body(h('div', { style:{ display:'flex', gap:'16px' } },
      card('WAS MAN DENKT', 'Kleiner Betrag', 'Ein Prozent fällt im Alltag kaum auf.', C.cardBg, C.textSoft, C.textMuted),
      card('WAS PASSIERT', 'Jahr für Jahr', 'Die Kosten schmälern das Kapital, das für dich arbeiten würde.', '#FFFFFF', '#001f60', '#6B7280'))),
    key('Prozente zählen auf dein ganzes Vermögen, nicht nur auf den Gewinn', C.red));

  // Slide 5 – Wo Kosten stecken
  const cell = (n, t, d) => h('div', { style:{ display:'flex', flex:'1', flexDirection:'column', backgroundColor:C.cardBg, borderRadius:'22px', padding:'30px', gap:'10px' } },
    h('div', { style:{ display:'flex', width:'56px', height:'56px', borderRadius:'28px', backgroundColor:'#FFFFFF', alignItems:'center', justifyContent:'center' } }, h('span', { style:{ fontSize:'28px', fontWeight:800, color:'#001f60' } }, n)),
    h('span', { style:{ fontSize:'32px', fontWeight:700, color:C.text } }, t),
    h('span', { style:{ fontSize:'26px', fontWeight:500, color:C.textSoft, lineHeight:'1.35' } }, d));
  const slide5 = root(top('DIE KOSTENFALLEN'), headline('Hier verstecken sich die Gebühren'),
    body(h('div', { style:{ display:'flex', flexDirection:'column', gap:'16px' } },
      h('div', { style:{ display:'flex', gap:'16px' } }, cell('1','Fondskosten','Laufende Gebühr (TER), jedes Jahr im Fondspreis'), cell('2','Ausgabeaufschlag','Einmalige Gebühr beim Kauf, bei manchen Fonds')),
      h('div', { style:{ display:'flex', gap:'16px' } }, cell('3','Ordergebühr','Kosten pro Kauf beim Broker oder Sparplan'), cell('4','Depotgebühr','Laufende Kosten für das Depot selbst')))),
    key('Prüfe alle vier, bevor du dich für einen Fonds entscheidest'));

  // Slide 6 – Learnings
  const L = [['01','Gesamtkosten pro Jahr in Prozent prüfen',25],['02','Breite ETFs sind oft deutlich günstiger',50],['03','Sparplan ohne Ordergebühr wählen',75],['04','Kosten einmal im Jahr neu vergleichen',100]];
  const slide6 = root(top('DEINE CHECKLISTE'), headline('4 Schritte gegen teure Gebühren'),
    body(h('div', { style:{ display:'flex', flexDirection:'column', gap:'14px' } }, L.map(([n,t,p]) => h('div', { style:{ display:'flex', flexDirection:'column', gap:'12px', padding:'22px 28px', backgroundColor:C.cardBg, borderRadius:'18px' } },
      h('div', { style:{ display:'flex', alignItems:'center', gap:'18px' } }, h('span', { style:{ fontSize:'40px', fontWeight:800, color:p===100?C.green:C.text, minWidth:'64px' } }, n), h('span', { style:{ fontSize:'29px', fontWeight:600, color:C.text, lineHeight:'1.3' } }, t)),
      h('div', { style:{ display:'flex', height:'6px', backgroundColor:C.border, borderRadius:'3px' } }, h('div', { style:{ display:'flex', width:`${p}%`, height:'6px', backgroundColor:p===100?C.green:C.text, borderRadius:'3px' } })))))),
    key('Wer Kosten senkt, erhöht seine Rendite ohne Mehrrisiko', C.green));

  // Slide 7 – CTA
  const slide7 = root(top('JETZT DU'),
    body(h('div', { style:{ display:'flex', flexDirection:'column', alignItems:'center', gap:'28px' } },
      headline('Wie hoch sind die Kosten in deinem Depot?', 68),
      h('div', { style:{ display:'flex', gap:'12px' } }, [0,1,2,3,4].map(i=>h('div', { style:{ display:'flex', width:'40px', height:`${40+i*24}px`, backgroundColor:i===4?C.green:C.border, borderRadius:'8px', alignSelf:'flex-end' } }))),
      h('span', { style:{ fontSize:'34px', fontWeight:700, color:C.text, lineHeight:'1.4' } }, 'Folge für mehr Wissen rund um Geld und Vermögensaufbau'))),
    key('Hinweis: Rechenbeispiel, keine Anlageberatung und keine Renditegarantie'));

  const slides = [slide1,slide2,slide3,slide4,slide5,slide6,slide7];
  for (let i=0;i<slides.length;i++) {
    const svg = await satori(slides[i], { width:W, height:H, fonts });
    const png = new Resvg(svg, { fitTo:{ mode:'width', value:W } }).render().asPng();
    fs.writeFileSync(`/tmp/workspace/output/carousel_${TODAY}/slides/slide-${String(i+1).padStart(2,'0')}.png`, png);
    console.log('Slide', i+1);
  }
}
main().catch(e=>{console.error(e);process.exit(1);});

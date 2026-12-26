const fs = require('fs');
const path = require('path');
const D = new Date().toISOString().slice(0,10);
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

  const top = (label) => h('div', { style:{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'28px' } },
    h('div', { style:{ display:'flex' } }, h('span', { style:{ display:'flex', fontSize:'22px', fontWeight:700, letterSpacing:'3px', color:C.text, backgroundColor:C.cardBg, padding:'10px 22px', borderRadius:'12px' } }, label)),
    h('img', { src:logo, width:120, height:120, style:{ borderRadius:'12px' } }));
  const headline = (t, size=64) => h('span', { style:{ fontSize:`${size}px`, fontWeight:800, color:C.text, lineHeight:'1.08', letterSpacing:'-1.5px' } }, t);
  const subline = (t) => h('span', { style:{ fontSize:'30px', fontWeight:500, color:C.textSoft, lineHeight:'1.4', marginTop:'18px' } }, t);
  const visual = (...c) => h('div', { style:{ display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', marginTop:'24px', marginBottom:'24px' } }, ...c);
  const key = (t, color=C.text) => h('div', { style:{ display:'flex', alignItems:'center', gap:'16px', backgroundColor:C.cardBg, borderRadius:'16px', padding:'22px 28px' } },
    h('div', { style:{ display:'flex', width:'6px', height:'44px', backgroundColor:color, borderRadius:'3px' } }),
    h('span', { style:{ fontSize:'29px', fontWeight:600, color:C.text, lineHeight:'1.35' } }, t));
  const handle = () => h('span', { style:{ fontSize:'24px', fontWeight:500, color:C.textMuted, marginTop:'16px' } }, '@benarofinanzen');
  const root = (...c) => h('div', { style:{ display:'flex', flexDirection:'column', width:W, height:H, padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } }, ...c);

  // ---- Slide 1: Hook + 12 Monats-Kacheln
  const months = ['JAN','FEB','MÄR','APR','MAI','JUN','JUL','AUG','SEP','OKT','NOV','DEZ'];
  const s1 = root(
    top('DAS KOSTET DICH NICHTS'),
    headline('Dein Vorsatz für 2027 dauert 5 Minuten', 76),
    subline('Einmal einrichten. Zwölf Monate wirkt es von allein.'),
    visual(h('div', { style:{ display:'flex', flexWrap:'wrap', gap:'16px' } },
      months.map((m,i)=> h('div', { style:{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', width:'218px', height:'130px', borderRadius:'20px', backgroundColor: i===0 ? C.green : C.cardBg, gap:'6px' } },
        h('span', { style:{ fontSize:'30px', fontWeight:800, color:C.text } }, m),
        h('span', { style:{ fontSize:'26px', fontWeight:600, color: i===0 ? C.text : C.textMuted } }, i===0 ? 'Start' : 'läuft')))
    )),
    key('Ein Dauerauftrag schlägt jede gute Absicht.'),
    handle());

  // ---- Slide 2: Problem (Balken füllen sich)
  const bar = (label, pct, color, val) => h('div', { style:{ display:'flex', flexDirection:'column', gap:'10px' } },
    h('div', { style:{ display:'flex', justifyContent:'space-between' } },
      h('span', { style:{ fontSize:'30px', fontWeight:600, color:C.text } }, label),
      h('span', { style:{ fontSize:'30px', fontWeight:800, color } }, val)),
    h('div', { style:{ display:'flex', height:'34px', backgroundColor:C.border, borderRadius:'17px', overflow:'hidden' } },
      h('div', { style:{ display:'flex', width:`${pct}%`, height:'34px', backgroundColor:color, borderRadius:'17px' } })));
  const s2 = root(
    top('DAS PASSIERT JEDEN MONAT'),
    headline('Was am Monatsende übrig ist, wird meist ausgegeben'),
    subline('Das Geld fließt dorthin, wo Platz ist.'),
    visual(h('div', { style:{ display:'flex', flexDirection:'column', gap:'34px', backgroundColor:C.cardBg, borderRadius:'24px', padding:'40px' } },
      bar('Monatsanfang: Gehalt kommt an', 100, C.green, 'voll'),
      bar('Monatsmitte: Ausgaben laufen', 70, C.textMuted, 'weniger'),
      bar('Monatsende: Rest zum Sparen', 6, C.red, 'fast leer'))),
    key('Sparen nach Gefühl scheitert – nicht an dir, sondern am System.', C.red),
    handle());

  // ---- Slide 3: Kontrast Reihenfolge
  const flow = (title, steps, bgc, tc, accent) => h('div', { style:{ display:'flex', flex:'1', flexDirection:'column', backgroundColor:bgc, borderRadius:'24px', padding:'32px', gap:'14px' } },
    h('span', { style:{ fontSize:'24px', fontWeight:700, letterSpacing:'2px', color:accent } }, title),
    ...steps.map((s,i)=> h('div', { style:{ display:'flex', alignItems:'center', gap:'14px' } },
      h('span', { style:{ display:'flex', width:'46px', height:'46px', borderRadius:'23px', backgroundColor:accent, color:'#FFFFFF', alignItems:'center', justifyContent:'center', fontSize:'26px', fontWeight:800 } }, String(i+1)),
      h('span', { style:{ fontSize:'30px', fontWeight:600, color:tc, lineHeight:'1.2' } }, s))));
  const s3 = root(
    top('DER WENDEPUNKT'),
    headline('Dreh die Reihenfolge um'),
    subline('Gleiches Gehalt, anderes Ergebnis.'),
    visual(h('div', { style:{ display:'flex', gap:'20px' } },
      flow('BISHER', ['Gehalt kommt','Alles ausgeben','Rest sparen'], C.cardBg, C.textSoft, C.red),
      flow('NEU', ['Gehalt kommt','Sparen','Rest ausgeben'], '#FFFFFF', '#001f60', C.green))),
    key('Zahl dich zuerst: Erst sparen, dann leben.', C.green),
    handle());

  // ---- Slide 4: 3 Schritte
  const step = (n, t, d) => h('div', { style:{ display:'flex', alignItems:'center', gap:'24px', backgroundColor:C.cardBg, borderRadius:'22px', padding:'30px 32px' } },
    h('span', { style:{ fontSize:'56px', fontWeight:800, color:C.green, minWidth:'70px' } }, n),
    h('div', { style:{ display:'flex', flexDirection:'column', gap:'6px' } },
      h('span', { style:{ fontSize:'34px', fontWeight:700, color:C.text } }, t),
      h('span', { style:{ fontSize:'29px', fontWeight:500, color:C.textSoft, lineHeight:'1.3' } }, d)));
  const conn = () => h('div', { style:{ display:'flex', justifyContent:'center' } }, h('div', { style:{ display:'flex', width:'4px', height:'22px', backgroundColor:C.border } }));
  const s4 = root(
    top('SO GEHT\'S'),
    headline('In 3 Schritten zum Auto-Sparplan'),
    visual(h('div', { style:{ display:'flex', flexDirection:'column' } },
      step('1','Betrag festlegen','Klein starten, zum Beispiel 100 € oder 200 €.'), conn(),
      step('2','Dauerauftrag anlegen','Am Tag nach Gehaltseingang aufs Sparkonto oder in den ETF-Sparplan.'), conn(),
      step('3','Den Rest verplanen','Was bleibt, ist dein Budget – ohne schlechtes Gewissen.'))),
    key('Automatisch schlägt Willenskraft.', C.green),
    handle());

  // ---- Slide 5: Beispielrechnung
  const s5 = root(
    top('DIE RECHNUNG'),
    headline('200 € pro Monat. 30 Jahre.'),
    subline('Beispielrechnung mit angenommenen 7 % pro Jahr – keine Garantie.'),
    visual(h('div', { style:{ display:'flex', flexDirection:'column', gap:'30px', backgroundColor:C.cardBg, borderRadius:'24px', padding:'40px' } },
      bar('Du zahlst ein', 29.5, C.textMuted, '72.000 €'),
      bar('Daraus werden etwa', 100, C.green, '244.000 €'),
      h('span', { style:{ fontSize:'28px', fontWeight:500, color:C.textSoft, lineHeight:'1.4' } }, 'Den Unterschied von rund 172.000 € liefern die Zinseszinsen – ohne dass du etwas tust.'))),
    key('Die Zeit arbeitet für dich – wenn du früh anfängst.'),
    handle());

  // ---- Slide 6: Warten kostet
  const s6 = root(
    top('ACHTUNG'),
    headline('10 Jahre später starten kostet dich über 139.000 €'),
    subline('Gleiche 200 € pro Monat, gleiche 7 % – nur der Start ist später.'),
    visual(h('div', { style:{ display:'flex', flexDirection:'column', gap:'30px', backgroundColor:C.cardBg, borderRadius:'24px', padding:'40px' } },
      bar('Start 2027 (30 Jahre)', 100, C.green, '244.000 €'),
      bar('Start 2037 (20 Jahre)', 43, C.red, '104.000 €'))),
    key('Nicht der Betrag entscheidet – der Startzeitpunkt.', C.red),
    handle());

  // ---- Slide 7: Learnings
  const L = [['01','Zuerst sparen, dann ausgeben',25],['02','Dauerauftrag statt Willenskraft',50],['03','Klein anfangen ist besser als nie',75],['04','Jetzt einrichten, nicht im Februar',100]];
  const s7 = root(
    top('DEINE TAKEAWAYS'),
    headline('4 Dinge für dein Finanzjahr 2027'),
    visual(h('div', { style:{ display:'flex', flexDirection:'column', gap:'18px' } },
      L.map(([n,t,p])=> h('div', { style:{ display:'flex', flexDirection:'column', gap:'12px', padding:'24px 28px', backgroundColor:C.cardBg, borderRadius:'18px' } },
        h('div', { style:{ display:'flex', alignItems:'center', gap:'18px' } },
          h('span', { style:{ fontSize:'40px', fontWeight:800, color: p===100 ? C.green : C.text, minWidth:'64px' } }, n),
          h('span', { style:{ fontSize:'30px', fontWeight:600, color:C.text, lineHeight:'1.3' } }, t)),
        h('div', { style:{ display:'flex', height:'8px', backgroundColor:C.border, borderRadius:'4px', overflow:'hidden' } },
          h('div', { style:{ display:'flex', width:`${p}%`, height:'8px', backgroundColor: p===100 ? C.green : C.text, borderRadius:'4px' } })))))),
    key('Ein Sparplan ist keine Geldanlage-Empfehlung, sondern ein Anfang.'),
    handle());

  // ---- Slide 8: CTA
  const s8 = root(
    h('div', { style:{ display:'flex', justifyContent:'flex-end', marginBottom:'28px' } }),
    h('div', { style:{ display:'flex', flex:'1', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'36px' } },
      h('img', { src:logo, width:180, height:180, style:{ borderRadius:'16px' } }),
      h('span', { style:{ fontSize:'68px', fontWeight:800, color:C.text, textAlign:'center', lineHeight:'1.1', letterSpacing:'-1.5px' } }, 'Wie viel sparst du ab Januar automatisch?'),
      h('span', { style:{ fontSize:'34px', fontWeight:600, color:C.textSoft, textAlign:'center', lineHeight:'1.4' } }, 'Schreib deinen Betrag in die Kommentare und speichere den Beitrag für den Jahresstart.'),
      h('span', { style:{ fontSize:'34px', fontWeight:700, color:C.green, textAlign:'center' } }, 'Folge für mehr Wissen rund um deine Finanzen')),
    handle());

  const slides = [s1,s2,s3,s4,s5,s6,s7,s8];
  const out = `/tmp/workspace/output/carousel_${D}/slides`;
  fs.mkdirSync(out, { recursive:true });
  for (let i=0;i<slides.length;i++) {
    const svg = await satori(slides[i], { width:W, height:H, fonts });
    const png = new Resvg(svg, { fitTo:{ mode:'width', value:W } }).render().asPng();
    fs.writeFileSync(`${out}/slide-${String(i+1).padStart(2,'0')}.png`, png);
    console.log('Slide', i+1, 'done');
  }
}
main().catch(e => { console.error(e); process.exit(1); });

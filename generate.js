const fs = require('fs');
const satori = require('satori').default || require('satori');
const { Resvg } = require('@resvg/resvg-js');
const fontDir = '/tmp/workspace/node_modules/@fontsource/outfit/files';
const fonts = [400,500,600,700,800].flatMap(w => [
  { name:'Outfit', weight:w, style:'normal', data: fs.readFileSync(`${fontDir}/outfit-latin-${w}-normal.woff`) },
  { name:'Outfit', weight:w, style:'normal', data: fs.readFileSync(`${fontDir}/outfit-latin-ext-${w}-normal.woff`) },
]);
const logo = 'data:image/jpeg;base64,' + fs.readFileSync('/tmp/workspace/skills/instagram-carousel-skill/templates/benaro-logo.jpg').toString('base64');
const C = { bg:'#001f60', text:'#FFFFFF', soft:'#E5E7EB', muted:'#9CA3AF', card:'rgba(255,255,255,0.1)', border:'rgba(255,255,255,0.2)', green:'#10B981', red:'#EF4444' };
const outDir = '/tmp/workspace/output/carousel_2026-12-31/slides';

// Rechenbeispiel: 200 € / Monat, 10 Jahre, 7 % p.a. (angenommen)
const r = 0.07/12, n = 120, rate = 200;
const fv = Math.round(rate * ((Math.pow(1+r,n)-1)/r));
const paid = rate*n;
const eur = v => v.toLocaleString('de-DE') + ' €';
const FV = eur(fv), PAID = eur(paid), GAIN = eur(fv-paid);

const h = (type, style, children) => ({ type, props: { style: { display:'flex', ...style }, children } });
const T = (txt, style) => h('div', style, txt);

function frame(badge, headline, visual, learning, opts={}) {
  const hs = opts.hSize || 64;
  return h('div', { width:1080, height:1350, background:C.bg, flexDirection:'column', padding:'60px 64px', fontFamily:'Outfit', color:C.text }, [
    h('div', { justifyContent:'space-between', alignItems:'flex-start', height:120 }, [
      T(badge, { fontSize:24, fontWeight:700, letterSpacing:3, color:opts.badgeColor||C.green, background:C.card, padding:'14px 26px', borderRadius:40, marginTop:10 }),
      { type:'img', props:{ src:logo, width:120, height:120, style:{ borderRadius:12 } } },
    ]),
    h('div', { flex:1, flexDirection:'column', justifyContent:'center', gap:28 }, [
      T(headline, { fontSize:hs, fontWeight:800, lineHeight:1.08 }),
      h('div', { flexDirection:'column', gap:16 }, visual),
    ]),
    learning ? h('div', { background:C.card, borderLeft:`8px solid ${opts.accent||C.green}`, padding:'26px 32px', borderRadius:16, fontSize:32, fontWeight:600, lineHeight:1.25, marginBottom:20 }, learning) : h('div', {}, ''),
    T('@benarofinanzen', { fontSize:29, fontWeight:500, color:C.muted, justifyContent:'center' }),
  ]);
}
const card = (children, style={}) => h('div', { flexDirection:'column', background:C.card, border:`2px solid ${C.border}`, borderRadius:24, padding:'30px 34px', ...style }, children);
const pill = (txt, col) => T(txt, { fontSize:29, fontWeight:700, background:col, color:'#fff', padding:'10px 24px', borderRadius:30 });

const slides = [];

// 1 Hook
slides.push(frame('ACHTUNG', 'Dein Spar-Vorsatz scheitert im Januar. Es sei denn, du machst das.', [
  h('div', { flexWrap:'wrap', gap:14, marginTop:10 }, ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'].map((m,i) =>
    h('div', { width:150, height:110, borderRadius:20, background: i===0?C.green:C.card, border:`2px solid ${C.border}`, alignItems:'center', justifyContent:'center', flexDirection:'column' }, [
      T(m, { fontSize:30, fontWeight:700 }),
      T(i===0?'Start':'?', { fontSize:29, color: i===0?'#fff':C.muted, fontWeight:500 }),
    ]))),
  T('2027 beginnt in wenigen Stunden.', { fontSize:34, color:C.soft, fontWeight:500, marginTop:14 }),
], 'Sparen klappt nicht durch Willenskraft, sondern durch die richtige Reihenfolge.', { hSize:68 }));

// 2 Reihenfolge
const flow = (steps, col, title) => card([
  T(title, { fontSize:29, fontWeight:700, color:col, marginBottom:18 }),
  h('div', { alignItems:'center', gap:14 }, steps.flatMap((s,i) => [
    h('div', { flex:1, background: s.hl? col : 'rgba(255,255,255,0.12)', borderRadius:18, padding:'22px 12px', justifyContent:'center', fontSize:30, fontWeight:700, textAlign:'center' }, s.t),
    ...(i<steps.length-1 ? [T('>', { fontSize:40, fontWeight:700, color:C.muted })] : []),
  ])),
]);
slides.push(frame('DAS PROBLEM', 'Die meisten sparen in der falschen Reihenfolge', [
  flow([{t:'Gehalt'},{t:'Ausgaben'},{t:'Rest = Sparen?', hl:true}], C.red, 'SO MACHEN ES DIE MEISTEN'),
  flow([{t:'Gehalt'},{t:'Sparplan', hl:true},{t:'Ausgaben'}], C.green, 'SO MACHEN ES DIE, DIE DRANBLEIBEN'),
], 'Was am Monatsende übrig ist, reicht selten. Erst sparen, dann leben.', { accent:C.red }));

// 3 Rechnung (Balken)
const maxW = 800;
const bar = (label, val, col, w) => h('div', { flexDirection:'column', gap:10 }, [
  T(label, { fontSize:29, color:C.soft, fontWeight:500 }),
  h('div', { width:w, height:84, background:col, borderRadius:16, alignItems:'center', paddingLeft:26, fontSize:40, fontWeight:800 }, val),
]);
slides.push(frame('DIE RECHNUNG', `200 € im Monat werden in 10 Jahren zu ${FV}`, [
  card([
    bar('Eingezahlt (200 € × 120 Monate)', PAID, '#3B5BA9', Math.round(maxW*paid/fv)),
    h('div', { height:10 }, ''),
    bar('Rechenbeispiel mit 7 % p.a.', FV, C.green, maxW),
  ], { flexDirection:'column' }),
  T(`Davon ${GAIN} Zinseszins-Effekt`, { fontSize:34, fontWeight:700, color:C.green }),
  T('Annahme: 7 % p.a., gleichbleibend. Keine Garantie, Kursschwankungen möglich.', { fontSize:29, color:C.muted }),
], 'Dein Geld arbeitet nur, wenn es regelmäßig investiert wird.', { hSize:62 }));

// 4 Erwartung vs Realität
slides.push(frame('DER WENDEPUNKT', 'Übrig bleibt selten etwas', [
  h('div', { gap:20 }, [
    card([ pill('Alter Weg', C.red), T('„Ich spare, was am Monatsende übrig ist."', { fontSize:34, fontWeight:700, lineHeight:1.2, marginTop:18 }), T('Der Konsum frisst es auf.', { fontSize:29, color:C.soft, marginTop:14 }) ], { flex:1, flexDirection:'column' }),
    card([ pill('Neuer Weg', C.green), T('„Ich spare, bevor ich es ausgeben kann."', { fontSize:34, fontWeight:700, lineHeight:1.2, marginTop:18 }), T('Automatisch am Zahltag.', { fontSize:29, color:C.soft, marginTop:14 }) ], { flex:1, flexDirection:'column' }),
  ]),
], 'Pay yourself first: Du bezahlst zuerst dich selbst.'));

// 5 Schritte
const step = (n, t, d) => card([
  h('div', { alignItems:'center', gap:26 }, [
    h('div', { width:76, height:76, borderRadius:38, background:C.green, alignItems:'center', justifyContent:'center', fontSize:40, fontWeight:800, flexShrink:0 }, String(n)),
    h('div', { flexDirection:'column', gap:6, flex:1 }, [ T(t, { fontSize:36, fontWeight:700 }), T(d, { fontSize:29, color:C.soft, lineHeight:1.2 }) ]),
  ]),
], { padding:'24px 30px' });
slides.push(frame('SO GEHT’S', 'In 4 Schritten zum automatischen Sparplan', [
  step(1,'Betrag festlegen','Starte lieber klein, aber regelmäßig.'),
  step(2,'Sparplan einrichten','Per Dauerauftrag oder ETF-Sparplan.'),
  step(3,'Ausführung nach Gehaltseingang','So bleibt kein Raum für Ausreden.'),
  step(4,'Bei Gehaltserhöhung anheben','Die Rate wächst mit deinem Einkommen.'),
], 'Einmal einrichten, dann läuft es von allein.', { hSize:60 }));

// 6 Learnings
const learn = (t, pct) => card([
  T(t, { fontSize:32, fontWeight:700 }),
  h('div', { height:14, borderRadius:8, background:'rgba(255,255,255,0.15)', marginTop:14 }, [ h('div', { width:`${pct}%`, height:14, borderRadius:8, background:C.green }, '') ]),
], { flexDirection:'column', padding:'24px 32px' });
slides.push(frame('DEINE TAKEAWAYS', 'Das nimmst du mit', [
  learn('1  Die Reihenfolge entscheidet', 25),
  learn('2  Automatisieren schlägt Willenskraft', 50),
  learn('3  Auch kleine Raten wachsen über Jahre', 75),
  learn('4  Rate mit dem Gehalt steigern', 100),
], 'Heute einrichten statt „irgendwann“ starten.'));

// 7 CTA
slides.push(h('div', { width:1080, height:1350, background:C.bg, flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'80px 70px', fontFamily:'Outfit', color:C.text, gap:40 }, [
  { type:'img', props:{ src:logo, width:150, height:150, style:{ borderRadius:12 } } },
  T('Wie viel legst du ab Januar automatisch zur Seite?', { fontSize:70, fontWeight:800, textAlign:'center', lineHeight:1.12, justifyContent:'center' }),
  h('div', { gap:16, flexWrap:'wrap', justifyContent:'center' }, ['50 €','100 €','200 €','mehr'].map((v,i)=> T(v, { fontSize:40, fontWeight:700, background: i===2?C.green:C.card, border:`2px solid ${C.border}`, padding:'16px 34px', borderRadius:20 }))),
  T('Schreib es in die Kommentare und folge @benarofinanzen für mehr Finanzwissen.', { fontSize:32, color:C.soft, textAlign:'center', lineHeight:1.3, justifyContent:'center' }),
]));

(async () => {
  for (let i=0;i<slides.length;i++) {
    const svg = await satori(slides[i], { width:1080, height:1350, fonts });
    const png = new Resvg(svg, { fitTo:{ mode:'width', value:1080 } }).render().asPng();
    fs.writeFileSync(`${outDir}/slide-0${i+1}.png`, png);
    console.log('slide', i+1);
  }
  console.log({FV,PAID,GAIN});
})().catch(e=>{console.error(e);process.exit(1)});

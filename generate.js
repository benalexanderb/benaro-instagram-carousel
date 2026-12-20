const fs=require('fs'),path=require('path');
const D=new Date().toISOString().slice(0,10);
const OUT=`/tmp/workspace/output/carousel_${D}/slides`;
async function main(){
const satori=(await import('satori')).default||require('satori');
const {Resvg}=require('@resvg/resvg-js');
const fontDir='/tmp/workspace/node_modules/@fontsource/outfit/files';
const fonts=[400,500,600,700,800].flatMap(w=>[
 {name:'Outfit',weight:w,style:'normal',data:fs.readFileSync(`${fontDir}/outfit-latin-${w}-normal.woff`)},
 {name:'Outfit',weight:w,style:'normal',data:fs.readFileSync(`${fontDir}/outfit-latin-ext-${w}-normal.woff`)}]);
const logo='data:image/jpeg;base64,'+fs.readFileSync('/tmp/workspace/skills/instagram-carousel-skill/templates/benaro-logo.jpg').toString('base64');
const C={bg:'#001f60',text:'#FFFFFF',soft:'#E5E7EB',muted:'#9CA3AF',card:'rgba(255,255,255,0.1)',border:'rgba(255,255,255,0.2)',green:'#10B981',red:'#EF4444'};
const W=1080,H=1350;
const h=(type,props,...ch)=>({type,props:{...props,children:ch.length===1?ch[0]:ch.length===0?undefined:ch}});
const row=(st,...c)=>h('div',{style:{display:'flex',...st}},...c);
const col=(st,...c)=>h('div',{style:{display:'flex',flexDirection:'column',...st}},...c);
const sp=(t,st)=>h('span',{style:{display:'flex',...st}},t);
const svgImg=(s,w,hh)=>h('img',{src:'data:image/svg+xml;base64,'+Buffer.from(s).toString('base64'),width:w,height:hh});
function top(badgeText){return row({justifyContent:'space-between',alignItems:'flex-start',marginBottom:'28px'},
 sp(badgeText,{fontSize:'22px',fontWeight:700,letterSpacing:'3px',color:C.text,backgroundColor:C.card,padding:'10px 22px',borderRadius:'12px'}),
 h('img',{src:logo,width:120,height:120,style:{borderRadius:'12px'}}));}
const headline=(t,size=64)=>sp(t,{fontSize:`${size}px`,fontWeight:800,color:C.text,lineHeight:'1.08',letterSpacing:'-1.5px',marginBottom:'6px'});
const subline=t=>sp(t,{fontSize:'30px',fontWeight:500,color:C.soft,lineHeight:'1.4',marginTop:'10px'});
const key=(t,color=C.text)=>row({alignItems:'center',gap:'14px',backgroundColor:C.card,borderRadius:'16px',padding:'22px 28px',marginTop:'24px'},
 row({width:'6px',minHeight:'44px',alignSelf:'stretch',backgroundColor:color,borderRadius:'3px'}),
 sp(t,{fontSize:'29px',fontWeight:600,color:C.text,lineHeight:'1.4',flex:1}));
const handle=()=>sp('@benarofinanzen',{fontSize:'24px',fontWeight:500,color:C.muted,marginTop:'16px'});
const slide=(badge,...c)=>col({width:W,height:H,padding:'70px',backgroundColor:C.bg,fontFamily:'Outfit'},top(badge),...c,handle());
const main_=(...c)=>col({flex:1,justifyContent:'center',gap:'24px'},...c);
const S=[];

// 1 Hook
{const bars=[{l:'Ohne Kostenfalle',v:566711,c:C.green,w:100},{l:'Mit Kostenfalle',v:424130,c:C.red,w:75}];
S.push(slide('DAS ZAHLT NIEMAND LAUT',
 headline('Dieser eine Prozentpunkt kostet dich 142.581 €',72),
 subline('Gleiche Sparrate. Gleiche Zeit. Nur die Gebühren sind anders.'),
 main_(...bars.map(b=>col({gap:'10px'},
  sp(b.l,{fontSize:'28px',fontWeight:600,color:C.soft}),
  row({width:'100%'},row({width:`${b.w}%`,height:'84px',backgroundColor:b.c,borderRadius:'16px',alignItems:'center',paddingLeft:'26px'},
   sp(b.v.toLocaleString('de-DE')+' €',{fontSize:'38px',fontWeight:800,color:'#FFFFFF'})))))),
 key('Modellrechnung: 500 € monatlich, 30 Jahre, 7 % Rendite vor Kosten.')));}

// 2 Chart: Kurven
{const pts=(r)=>{const m=Math.pow(1+r,1/12)-1;let v=0,a=[];for(let i=1;i<=360;i++){v=(v+500)*(1+m);if(i%12===0)a.push(v)}return a};
const a=pts(0.068),b=pts(0.052),max=a[29];
const px=(i,v)=>[30+i*(800/29),380-(v/max)*350];
const path_=arr=>arr.map((v,i)=>{const [x,y]=px(i,v);return(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}).join(' ');
const svg=`<svg width="860" height="420" viewBox="0 0 860 420" xmlns="http://www.w3.org/2000/svg"><line x1="30" y1="380" x2="840" y2="380" stroke="rgba(255,255,255,0.3)" stroke-width="2"/><path d="${path_(a)}" fill="none" stroke="#10B981" stroke-width="7" stroke-linecap="round"/><path d="${path_(b)}" fill="none" stroke="#EF4444" stroke-width="7" stroke-linecap="round"/><circle cx="${px(29,a[29])[0]}" cy="${px(29,a[29])[1]}" r="11" fill="#10B981"/><circle cx="${px(29,b[29])[0]}" cy="${px(29,b[29])[1]}" r="11" fill="#EF4444"/></svg>`;
S.push(slide('DIE LÜCKE WÄCHST',
 headline('Je länger du sparst, desto teurer wird es'),
 main_(row({backgroundColor:C.card,borderRadius:'24px',padding:'28px',justifyContent:'center'},svgImg(svg,860,420)),
  row({gap:'28px',justifyContent:'center'},
   row({alignItems:'center',gap:'12px'},row({width:'22px',height:'22px',borderRadius:'11px',backgroundColor:C.green}),sp('0,2 % Kosten p. a.',{fontSize:'28px',fontWeight:600})),
   row({alignItems:'center',gap:'12px'},row({width:'22px',height:'22px',borderRadius:'11px',backgroundColor:C.red}),sp('1,8 % Kosten p. a.',{fontSize:'28px',fontWeight:600})))),
 key('Nach 10 Jahren fällt die Lücke kaum auf. Nach 30 Jahren ist sie riesig.',C.red)));}

// 3 Statt Hero
S.push(slide('ACHTUNG',
 headline('So viel von deinem Vermögen frisst die Gebühr'),
 main_(col({alignItems:'center',backgroundColor:C.card,borderRadius:'28px',padding:'44px',gap:'8px'},
  sp('142.581 €',{fontSize:'120px',fontWeight:800,color:C.red,letterSpacing:'-3px'}),
  sp('weniger Endvermögen',{fontSize:'34px',fontWeight:600,color:C.soft})),
  row({gap:'16px'},
   col({flex:1,backgroundColor:C.card,borderRadius:'20px',padding:'28px',gap:'6px'},sp('EINGEZAHLT',{fontSize:'22px',fontWeight:700,letterSpacing:'2px',color:C.muted}),sp('180.000 €',{fontSize:'44px',fontWeight:800})),
   col({flex:1,backgroundColor:C.card,borderRadius:'20px',padding:'28px',gap:'6px'},sp('LÜCKE IN %',{fontSize:'22px',fontWeight:700,letterSpacing:'2px',color:C.muted}),sp('rund 25 %',{fontSize:'44px',fontWeight:800,color:C.red})))),
 key('Du zahlst 180.000 € ein. Die Gebühr kostet fast so viel wie 80 % davon.',C.red)));

// 4 Erwartung vs Realität
S.push(slide('DER IRRTUM',
 headline('„Das sind doch nur 1,8 %“'),
 main_(row({gap:'16px'},
  col({flex:1,backgroundColor:C.card,borderRadius:'20px',padding:'30px',gap:'14px'},
   sp('WAS DU DENKST',{fontSize:'22px',fontWeight:700,letterSpacing:'2px',color:C.muted}),
   row({height:'4px',backgroundColor:C.border,borderRadius:'2px'}),
   sp('Ein kleiner Prozentsatz, den ich kaum merke.',{fontSize:'30px',fontWeight:600,color:C.soft,lineHeight:'1.4'})),
  col({flex:1,backgroundColor:'#FFFFFF',borderRadius:'20px',padding:'30px',gap:'14px'},
   sp('WAS PASSIERT',{fontSize:'22px',fontWeight:700,letterSpacing:'2px',color:'#6B7280'}),
   row({height:'4px',backgroundColor:'#E5E7EB',borderRadius:'2px'}),
   sp('Jedes Jahr wird ein Teil deines gesamten Vermögens abgezogen, auch auf die Rendite.',{fontSize:'30px',fontWeight:700,color:'#001f60',lineHeight:'1.4'})))),
 key('Kosten werden auf dein Vermögen berechnet, nicht auf deinen Gewinn.')));

// 5 Vergleich Produkte
{const items=[{n:'Günstiger Welt-ETF',v:'ca. 0,2 %',c:C.green,w:11},{n:'Aktiv gemanagter Fonds',v:'ca. 1,5 %',c:'#F59E0B',w:75},{n:'Fondspolice mit Mantel',v:'ca. 1,8 %+',c:C.red,w:90}];
S.push(slide('WO DIE KOSTEN STECKEN',
 headline('Diese Produkte liegen oft weit auseinander'),
 subline('Typische Größenordnungen pro Jahr. Prüfe immer die Angaben deines Anbieters.'),
 main_(...items.map(i=>col({gap:'10px'},
  row({justifyContent:'space-between'},sp(i.n,{fontSize:'30px',fontWeight:600}),sp(i.v,{fontSize:'30px',fontWeight:800,color:i.c})),
  row({width:'100%',height:'34px',backgroundColor:C.card,borderRadius:'17px'},row({width:`${i.w}%`,height:'34px',backgroundColor:i.c,borderRadius:'17px'}))))),
 key('Die Zahl heißt Gesamtkostenquote (TER) oder Effektivkosten. Genau dort schauen.')));}

// 6 Checkliste
{const st=[['01','Gesamtkosten im Produktinfoblatt suchen'],['02','Kosten pro Jahr in Euro umrechnen'],['03','Mit einem günstigen Index-ETF vergleichen'],['04','Wechsel prüfen, bevor es teurer wird']];
S.push(slide('DEIN 4-SCHRITTE-CHECK',
 headline('So prüfst du deine Kosten in 10 Minuten'),
 main_(...st.map((s,i)=>col({gap:'10px',padding:'22px 28px',backgroundColor:C.card,borderRadius:'18px'},
  row({alignItems:'center',gap:'18px'},sp(s[0],{fontSize:'40px',fontWeight:800,color:i===3?C.green:C.text,minWidth:'64px'}),sp(s[1],{fontSize:'29px',fontWeight:600,lineHeight:'1.3',flex:1})),
  row({height:'6px',backgroundColor:C.border,borderRadius:'3px'},row({width:`${(i+1)*25}%`,height:'6px',backgroundColor:i===3?C.green:C.text,borderRadius:'3px'}))))),
 key('Wer früh vergleicht, spart über Jahrzehnte fünfstellige Beträge.',C.green)));}

// 7 CTA
S.push(slide('UND JETZT DU',
 main_(col({alignItems:'center',gap:'28px'},
  sp('Wie hoch sind die Kosten in deinem Depot oder deiner Police?',{fontSize:'62px',fontWeight:800,textAlign:'center',lineHeight:'1.12',letterSpacing:'-1.5px',justifyContent:'center'}),
  sp('Schreib uns in die Kommentare, wir schauen gemeinsam drauf.',{fontSize:'32px',fontWeight:500,color:C.soft,textAlign:'center',justifyContent:'center',lineHeight:'1.4'}),
  sp('Folge für mehr Wissen rund um Geldanlage',{fontSize:'32px',fontWeight:700,color:C.green,textAlign:'center',justifyContent:'center'}))),
 key('Hinweis: Modellrechnung, keine Anlageberatung. Renditen sind nicht garantiert.')));

for(let i=0;i<S.length;i++){
 const svg=await satori(S[i],{width:W,height:H,fonts});
 const png=new Resvg(svg,{fitTo:{mode:'width',value:W}}).render().asPng();
 fs.writeFileSync(path.join(OUT,`slide-${String(i+1).padStart(2,'0')}.png`),png);
 console.log('slide',i+1);}
}
main().catch(e=>{console.error(e);process.exit(1)});

'use strict';
const fs = require('fs'), path = require('path');
(async () => {
  const satori = (await import('satori')).default;
  const { Resvg } = require('@resvg/resvg-js');
  const W = 1080, H = 1350;
  const TODAY = new Date().toISOString().slice(0,10);
  const OUT = path.join(__dirname, 'output', `carousel_${TODAY}`, 'slides');
  fs.mkdirSync(OUT, { recursive: true });
  const fd = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400,500,600,700,800].flatMap(w => [
    { name:'Outfit', weight:w, style:'normal', data: fs.readFileSync(`${fd}/outfit-latin-${w}-normal.woff`) },
    { name:'Outfit', weight:w, style:'normal', data: fs.readFileSync(`${fd}/outfit-latin-ext-${w}-normal.woff`) },
  ]);
  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname,'skills/instagram-carousel-skill/templates/benaro-logo.jpg')).toString('base64');
  const C = { bg:'#001f60', text:'#FFFFFF', soft:'#E5E7EB', muted:'#9CA3AF', card:'rgba(255,255,255,0.1)', green:'#10B981', red:'#EF4444' };
  const h = (type, props, ...ch) => ({ type, props: { ...props, children: ch.length===1 ? ch[0] : ch.length===0 ? undefined : ch } });
  const T = (text, size, weight, color, extra={}) => h('span', { style: { display:'flex', fontSize:`${size}px`, fontWeight:weight, color, fontFamily:'Outfit', lineHeight:'1.15', ...extra } }, text);
  const svgImg = (svg, w, hh) => h('img', { src: 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64'), width:w, height:hh });
  const top = (badge) => h('div', { style:{ display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'20px' } },
    h('div', { style:{ display:'flex', backgroundColor:C.card, padding:'10px 22px', borderRadius:'12px' } }, T(badge, 22, 700, C.text, { letterSpacing:'3px' })),
    h('img', { src: logoB64, width:120, height:120, style:{ borderRadius:'12px', objectFit:'cover' } }));
  const key = (text, accent) => h('div', { style:{ display:'flex', alignItems:'center', gap:'16px', backgroundColor:C.card, borderRadius:'16px', padding:'24px 28px', marginTop:'20px' } },
    h('div', { style:{ display:'flex', width:'6px', height:'48px', backgroundColor:accent, borderRadius:'3px' } }),
    T(text, 28, 600, C.text, { lineHeight:'1.35', flex:1 }));
  const root = (badge, kids) => h('div', { style:{ display:'flex', flexDirection:'column', width:W, height:H, padding:'60px 70px', backgroundColor:C.bg, fontFamily:'Outfit' } }, top(badge), ...kids);
  const body = (...k) => h('div', { style:{ display:'flex', flex:1, flexDirection:'column', justifyContent:'center', gap:'20px' } }, ...k);
  const card = (big, small, col) => h('div', { style:{ display:'flex', flex:1, flexDirection:'column', gap:'8px', backgroundColor:C.card, borderRadius:'20px', padding:'26px', borderTop:`6px solid ${col}` } },
    T(big, 46, 800, col), T(small, 24, 500, C.soft, { lineHeight:'1.3' }));
  const row = (...k) => h('div', { style:{ display:'flex', flexDirection:'row', gap:'16px' } }, ...k);

  // bar chart helper (svg)
  const bars = (items, maxV, w=940, hh=420) => {
    const bw = Math.floor((w - 40*(items.length+1)) / items.length);
    let s = `<svg width="${w}" height="${hh}" xmlns="http://www.w3.org/2000/svg">`;
    items.forEach((it,i) => {
      const bh = Math.round((it.v/maxV)*(hh-70)); const x = 40 + i*(bw+40);
      s += `<rect x="${x}" y="${hh-40-bh}" width="${bw}" height="${bh}" rx="12" fill="${it.c}"/>`;
    });
    return svgImg(s + '</svg>', w, hh);
  };

  const slides = [];
  slides.push(root('SPARRATE', [
    T('Eine Gewohnheit macht aus 350.000 € fast 480.000 €.', 70, 800, C.text, { letterSpacing:'-2px', lineHeight:'1.05' }),
    T('Und sie kostet dich im ersten Jahr keine 10 € extra im Monat.', 30, 500, C.muted, { marginTop:'16px' }),
    body(row(card('350.836 €', 'Sparrate bleibt gleich', C.red), card('481.438 €', 'Sparrate steigt um 3 % p. a.', C.green)),
         T('Gleicher Start: 300 € im Monat. Gleiche 30 Jahre.', 32, 700, C.text, { justifyContent:'center', textAlign:'center' })),
    key('Swipe: So funktioniert die dynamische Sparrate.', C.green)]));
  slides.push(root('DAS PROBLEM', [
    T('Dein Gehalt wächst. Deine Sparrate nicht.', 62, 800, C.text, { letterSpacing:'-1.5px' }),
    body(row(card('+3 %', 'Gehaltserhöhung pro Jahr (Annahme)', C.green), card('300 €', 'Sparrate seit Jahren unverändert', C.red), card('0 €', 'davon landen zusätzlich im Depot', C.red)),
         T('Mehr Gehalt versickert oft im Alltag – unbemerkt.', 30, 500, C.soft, { lineHeight:'1.4' })),
    key('Lebensstil wächst automatisch mit. Vermögen nicht.', C.red)]));
  slides.push(root('DIE RECHNUNG', [
    T('300 € im Monat, 7 % p. a., 30 Jahre', 58, 800, C.text, { letterSpacing:'-1.5px' }),
    body(row(card('108.000 €', 'eingezahlt – Rate bleibt gleich', C.text)),
         row(card('350.836 €', 'Endvermögen ohne Anpassung', C.red)),
         row(card('481.438 €', 'Endvermögen mit +3 % pro Jahr', C.green))),
    key('Differenz: 130.602 € – bei 63.271 € mehr Einzahlung.', C.green)]));
  slides.push(root('DER HEBEL', [
    T('Je länger du wartest, desto mehr entgeht dir.', 56, 800, C.text, { letterSpacing:'-1.5px' }),
    body(h('div',{style:{display:'flex',flexDirection:'column',gap:'10px'}},
      T('Endvermögen nach 10 / 20 / 30 Jahren (links: konstant, rechts: +3 %)', 26, 600, C.soft),
      bars([{v:51316,c:C.red},{v:57869,c:C.green},{v:152261,c:C.red},{v:191607,c:C.green},{v:350836,c:C.red},{v:481438,c:C.green}], 481438),
      T('10 J.: +6.553 €  ·  20 J.: +39.346 €  ·  30 J.: +130.602 €', 28, 600, C.soft))),
    key('Der Zinseszins belohnt jede Erhöhung – und zwar früh.', C.green)]));
  slides.push(root('SO GEHT\'S', [
    T('3 Wege, deine Sparrate mitwachsen zu lassen', 58, 800, C.text, { letterSpacing:'-1.5px' }),
    body(row(card('Jährlich', 'Rate jeden Januar um 3 % erhöhen', C.green)),
         row(card('Bei Gehaltserhöhung', 'Die Hälfte der Erhöhung direkt sparen', C.green)),
         row(card('Dynamik-Option', 'Viele Sparpläne erhöhen automatisch', C.green))),
    key('Am besten einmal einrichten und dann vergessen.', C.green)]));
  slides.push(root('DER MINI-START', [
    T('Fang klein an – 9 € mehr reichen.', 62, 800, C.text, { letterSpacing:'-1.5px' }),
    body(row(card('300 €', 'Rate heute', C.text), card('309 €', 'Rate im 2. Jahr (+3 %)', C.green), card('318 €', 'Rate im 3. Jahr', C.green)),
         T('Du merkst es kaum. Dein Depot merkt es sehr.', 32, 600, C.soft, { lineHeight:'1.4' })),
    key('Kleine Schritte schlagen große Vorsätze.', C.green)]));
  slides.push(root('FAZIT', [
    T('Spare nicht nur mehr. Spare mitwachsend.', 66, 800, C.text, { letterSpacing:'-2px', lineHeight:'1.05' }),
    body(row(card('+3 %', 'Erhöhung pro Jahr', C.green), card('+130.602 €', 'nach 30 Jahren', C.green)),
         T('Hinweis: Modellrechnung mit 7 % p. a. – keine Garantie für künftige Renditen.', 26, 500, C.muted, { lineHeight:'1.4' })),
    key('Speichern & einrichten – @benarofinanzen', C.green)]));

  for (let i=0;i<slides.length;i++) {
    const svg = await satori(slides[i], { width:W, height:H, fonts });
    const png = new Resvg(svg, { fitTo:{ mode:'width', value:W } }).render().asPng();
    fs.writeFileSync(path.join(OUT, `slide-0${i+1}.png`), png);
    console.log('slide', i+1);
  }
})().catch(e => { console.error(e); process.exit(1); });

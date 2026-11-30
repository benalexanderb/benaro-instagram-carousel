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
    bg: '#001f60',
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

  function badge(text) {
    return h('div', { style: { display:'flex', marginBottom:'16px' } },
      h('span', { style: {
        display:'flex', fontSize:'22px', fontWeight:700, letterSpacing:'3px',
        color: C.text, backgroundColor: C.cardBg,
        padding:'10px 22px', borderRadius:'12px'
      } }, text)
    );
  }

  function headline(text, size=64) {
    return h('span', { style: {
      fontSize:`${size}px`, fontWeight:800,
      color: C.text, lineHeight:'1.08',
      letterSpacing:'-1.5px', marginBottom:'6px'
    } }, text);
  }

  function subline(text) {
    return h('span', { style: {
      fontSize:'28px', fontWeight:500,
      color: C.textMuted, lineHeight:'1.5', marginTop:'8px'
    } }, text);
  }

  function keyLearning(text, red=false) {
    return h('div', { style: {
      display:'flex', alignItems:'center', gap:'14px',
      backgroundColor: C.cardBg,
      borderRadius:'16px', padding:'22px 28px', marginTop:'auto'
    } },
      h('div', { style: {
        display:'flex', width:'6px', minHeight:'40px',
        backgroundColor: red ? C.red : C.text, borderRadius:'3px'
      } }),
      h('span', { style: {
        fontSize:'28px', fontWeight:600,
        color: C.text, lineHeight:'1.4'
      } }, text)
    );
  }

  function logoCorner() {
    return h('img', { src: logoB64, width:100, height:100, style: { borderRadius:'12px', objectFit:'cover' } });
  }

  function topRow(badgeText) {
    return h('div', { style: { display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0px' } },
      badge(badgeText),
      logoCorner()
    );
  }

  function igFooter() {
    return h('div', { style: { display:'flex', alignItems:'center', marginTop:'10px' } },
      h('span', { style: { fontSize:'24px', fontWeight:500, color: C.textMuted } }, '@benarofinanzen')
    );
  }

  function slideRoot(children) {
    return h('div', { style: {
      display:'flex', flexDirection:'column',
      width:W, height:H, padding:'70px',
      backgroundColor: C.bg, fontFamily:'Outfit'
    } }, ...children);
  }

  // ─── SLIDE 1: HOOK ─────────────────────────────────────────────────────────
  const slide1 = slideRoot([
    topRow('JETZT HANDELN'),
    headline('Dein ETF-Depot ohne Jahrescheck?', 68),
    subline('Wie du bis zum 31. Dezember noch echtes Geld rettest'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', alignItems:'center', gap:'20px' } },
      h('div', { style: { display:'flex', flexDirection:'column', alignItems:'center', gap:'8px' } },
        h('span', { style: { fontSize:'140px', fontWeight:800, color: C.green, lineHeight:'1', letterSpacing:'-4px' } }, '31.'),
        h('span', { style: { fontSize:'56px', fontWeight:800, color: C.text, letterSpacing:'4px' } }, 'DEZEMBER'),
        h('span', { style: { fontSize:'30px', fontWeight:500, color: C.textMuted, marginTop:'8px' } }, 'Deine letzte Chance in 2026'),
      ),
      h('div', { style: {
        display:'flex', gap:'16px', marginTop:'24px'
      } },
        ...[
          { icon: '✓', label: 'Steuern' },
          { icon: '✓', label: 'Rebalancing' },
          { icon: '✓', label: 'Performance' },
        ].map(item =>
          h('div', { style: {
            display:'flex', alignItems:'center', gap:'8px',
            backgroundColor: C.cardBg, borderRadius:'12px', padding:'12px 20px'
          } },
            h('span', { style: { fontSize:'24px', fontWeight:700, color: C.green } }, item.icon),
            h('span', { style: { fontSize:'24px', fontWeight:600, color: C.text } }, item.label)
          )
        )
      )
    ),
    keyLearning('Der Jahresend-Review rettet dir Steuern und Rendite'),
    igFooter(),
  ]);

  // ─── SLIDE 2: PROBLEM ──────────────────────────────────────────────────────
  const slide2 = slideRoot([
    topRow('DAS PROBLEM'),
    headline('Buy-and-Hold ohne Kontrolle', 64),
    subline('So sieht das Jahr der meisten ETF-Sparer aus'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'0px' } },
      // Timeline
      ...[
        { monat: 'Jan', aktion: 'Sparplan läuft', color: C.green, done: true },
        { monat: 'Apr', aktion: 'Sparplan läuft', color: C.green, done: true },
        { monat: 'Jul', aktion: 'Sparplan läuft', color: C.green, done: true },
        { monat: 'Okt', aktion: 'Sparplan läuft', color: C.green, done: true },
        { monat: 'Dez', aktion: 'Review? Fehlanzeige.', color: C.red, done: false },
      ].flatMap((item, i, arr) => {
        const isLast = i === arr.length - 1;
        const nodes = [
          h('div', { style: { display:'flex', alignItems:'center', gap:'20px' } },
            h('div', { style: {
              display:'flex', width:'52px', height:'52px', borderRadius:'26px',
              backgroundColor: item.done ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
              alignItems:'center', justifyContent:'center',
              border: `2px solid ${item.color}`
            } },
              h('span', { style: { fontSize:'20px', fontWeight:700, color: item.color } }, item.monat)
            ),
            h('div', { style: { display:'flex', flex:'1', flexDirection:'column' } },
              h('span', { style: { fontSize:'28px', fontWeight:600, color: C.text } }, item.aktion)
            )
          )
        ];
        if (!isLast) {
          nodes.push(
            h('div', { style: { display:'flex', marginLeft:'24px' } },
              h('div', { style: { width:'4px', height:'24px', backgroundColor: C.border } })
            )
          );
        }
        return nodes;
      })
    ),
    keyLearning('Buy-and-Hold ist gut — ein jährlicher Check ist besser', false),
    igFooter(),
  ]);

  // ─── SLIDE 3: KONSEQUENZEN ─────────────────────────────────────────────────
  const slide3 = slideRoot([
    topRow('DIE FOLGEN'),
    headline('Was du ohne Review verlierst', 64),
    subline('Drei Bereiche, die direkt dein Geld betreffen'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px' } },
      ...[
        { num:'01', title:'Steuerliche Verluste', desc:'Verlierer-ETFs nicht rechtzeitig verkauft = Steuerersparnis verpufft am 31. Dez.', red: true },
        { num:'02', title:'Schieflage im Depot', desc:'Ohne Rebalancing dominiert ein Segment — das erhöht dein Risiko unbemerkt', red: false },
        { num:'03', title:'Kein Jahresvergleich', desc:'Ohne Benchmark-Vergleich weißt du nicht, ob du gut oder schlecht performt hast', red: false },
      ].map(item =>
        h('div', { style: {
          display:'flex', alignItems:'flex-start', gap:'20px',
          backgroundColor: item.red ? 'rgba(239,68,68,0.08)' : C.cardBg,
          borderRadius:'18px', padding:'24px 28px',
          border: item.red ? `1px solid rgba(239,68,68,0.3)` : `1px solid ${C.border}`
        } },
          h('span', { style: { fontSize:'40px', fontWeight:800, color: item.red ? C.red : C.textMuted, minWidth:'52px' } }, item.num),
          h('div', { style: { display:'flex', flexDirection:'column', gap:'6px' } },
            h('span', { style: { fontSize:'28px', fontWeight:700, color: C.text } }, item.title),
            h('span', { style: { fontSize:'24px', fontWeight:400, color: C.textSoft, lineHeight:'1.4' } }, item.desc)
          )
        )
      )
    ),
    keyLearning('Jede dieser Lücken kostet dich echtes Geld', true),
    igFooter(),
  ]);

  // ─── SLIDE 4: ERWARTUNG VS. REALITÄT ────────────────────────────────────────
  const slide4 = slideRoot([
    topRow('DIE LÖSUNG'),
    headline('Was du denkst vs. was stimmt', 60),
    subline('Der Jahresend-Review ist einfacher als du glaubst'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px' } },
      h('div', { style: { display:'flex', gap:'16px' } },
        // Erwartung
        h('div', { style: {
          display:'flex', flex:'1', flexDirection:'column', gap:'12px',
          backgroundColor: 'rgba(239,68,68,0.08)', borderRadius:'20px', padding:'28px',
          border: '1px solid rgba(239,68,68,0.25)'
        } },
          h('span', { style: { fontSize:'22px', fontWeight:700, letterSpacing:'2px', color: C.red } }, 'DENKST DU'),
          h('div', { style: { display:'flex', width:'100%', height:'3px', backgroundColor:'rgba(239,68,68,0.3)', borderRadius:'2px' } }),
          h('span', { style: { fontSize:'28px', fontWeight:600, color: C.textSoft, lineHeight:'1.4' } }, '"Das dauert Stunden und braucht einen Steuerberater"'),
        ),
        // Realität
        h('div', { style: {
          display:'flex', flex:'1', flexDirection:'column', gap:'12px',
          backgroundColor: 'rgba(16,185,129,0.1)', borderRadius:'20px', padding:'28px',
          border: '1px solid rgba(16,185,129,0.3)'
        } },
          h('span', { style: { fontSize:'22px', fontWeight:700, letterSpacing:'2px', color: C.green } }, 'REALITÄT'),
          h('div', { style: { display:'flex', width:'100%', height:'3px', backgroundColor:'rgba(16,185,129,0.3)', borderRadius:'2px' } }),
          h('span', { style: { fontSize:'28px', fontWeight:600, color: C.text, lineHeight:'1.4' } }, '"5 klare Schritte, weniger als 60 Minuten, alleine schaffbar"'),
        ),
      ),
      h('div', { style: {
        display:'flex', alignItems:'center', justifyContent:'center', gap:'12px',
        backgroundColor: C.cardBg, borderRadius:'16px', padding:'20px 28px', marginTop:'8px'
      } },
        h('span', { style: { fontSize:'30px', fontWeight:700, color: C.text } }, 'Deadline: 31. Dezember 2026')
      )
    ),
    keyLearning('Ein strukturierter Review dauert weniger als eine Stunde'),
    igFooter(),
  ]);

  // ─── SLIDE 5: DIE 5 SCHRITTE ──────────────────────────────────────────────
  const slide5 = slideRoot([
    topRow('DIE METHODE'),
    headline('Dein 5-Schritte-Review-Plan', 60),
    subline('In dieser Reihenfolge — nichts auslassen'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'0px' } },
      ...[
        { num: '01', title: 'Performance messen', desc: 'Jahresrendite vs. MSCI World vergleichen' },
        { num: '02', title: 'Rebalancing prüfen', desc: 'Zielgewichtung wiederherstellen' },
        { num: '03', title: 'Verluste realisieren', desc: 'Tax-Loss-Harvesting bis 31. Dez.' },
        { num: '04', title: 'Freistellungsauftrag', desc: '1.000 € Freibetrag vollständig ausschöpfen' },
        { num: '05', title: 'Sparplan anpassen', desc: 'Rate für 2027 optimieren und planen' },
      ].flatMap((step, i, arr) => {
        const isLast = i === arr.length - 1;
        const nodes = [
          h('div', { style: {
            display:'flex', alignItems:'center', gap:'18px',
            backgroundColor: C.cardBg, borderRadius:'14px', padding:'16px 20px'
          } },
            h('span', { style: { fontSize:'34px', fontWeight:800, color: C.green, minWidth:'52px' } }, step.num),
            h('div', { style: { display:'flex', flexDirection:'column', gap:'2px' } },
              h('span', { style: { fontSize:'26px', fontWeight:700, color: C.text } }, step.title),
              h('span', { style: { fontSize:'22px', fontWeight:400, color: C.textMuted } }, step.desc)
            )
          )
        ];
        if (!isLast) {
          nodes.push(
            h('div', { style: { display:'flex', marginLeft:'28px' } },
              h('div', { style: { width:'3px', height:'10px', backgroundColor: C.border } })
            )
          );
        }
        return nodes;
      })
    ),
    keyLearning('Diese Reihenfolge maximiert Steuer- und Renditevorteil'),
    igFooter(),
  ]);

  // ─── SLIDE 6: TAX-LOSS-HARVESTING ─────────────────────────────────────────
  const slide6 = slideRoot([
    topRow('STEUERTRICK'),
    headline('Tax-Loss-Harvesting', 68),
    subline('Der unterschätzte Jahresend-Zug für ETF-Anleger'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'20px' } },
      // Flow diagram
      ...[
        { step:'1', text:'ETF mit Verlust identifizieren', icon:'Minus', bg:'rgba(239,68,68,0.1)', border:'rgba(239,68,68,0.3)', col: C.red },
        null,
        { step:'2', text:'Verkaufen und Verlust realisieren', icon:'Verkauf', bg:'rgba(255,255,255,0.08)', border: C.border, col: C.textMuted },
        null,
        { step:'3', text:'Verlust verrechnet mit Gewinnen', icon:'Steuer', bg:'rgba(16,185,129,0.1)', border:'rgba(16,185,129,0.3)', col: C.green },
        null,
        { step:'4', text:'Gleichen ETF nach 30 Tagen zurückkaufen', icon:'Kauf', bg:'rgba(16,185,129,0.1)', border:'rgba(16,185,129,0.3)', col: C.green },
      ].map((item, i) => {
        if (item === null) {
          return h('div', { style: { display:'flex', marginLeft:'26px' } },
            h('div', { style: { width:'3px', height:'14px', backgroundColor: C.border } })
          );
        }
        return h('div', { style: {
          display:'flex', alignItems:'center', gap:'18px',
          backgroundColor: item.bg, borderRadius:'14px', padding:'16px 24px',
          border: `1px solid ${item.border}`
        } },
          h('div', { style: {
            display:'flex', width:'40px', height:'40px', borderRadius:'10px',
            backgroundColor: item.bg, alignItems:'center', justifyContent:'center',
            border: `1px solid ${item.border}`
          } },
            h('span', { style: { fontSize:'22px', fontWeight:800, color: item.col } }, item.step)
          ),
          h('span', { style: { fontSize:'26px', fontWeight:600, color: C.text, lineHeight:'1.3' } }, item.text)
        );
      })
    ),
    keyLearning('Deadline: 31. Dezember — danach ist die Chance weg'),
    igFooter(),
  ]);

  // ─── SLIDE 7: CHECKLISTE / TAKEAWAYS ──────────────────────────────────────
  const slide7 = slideRoot([
    topRow('DEINE CHECKLISTE'),
    headline('4 Must-Dos bis 31. Dezember', 60),
    subline('Setze diese Punkte in dieser Woche um'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'14px' } },
      ...[
        { num:'01', text:'Jahresrendite mit MSCI World vergleichen', pct:25 },
        { num:'02', text:'Depot-Gewichtung auf Zielallokation prüfen', pct:50 },
        { num:'03', text:'Verlierer-ETFs noch vor Jahresende verkaufen', pct:75 },
        { num:'04', text:'Freistellungsauftrag auf 1.000 € gesetzt', pct:100 },
      ].map(l =>
        h('div', { style: { display:'flex', flexDirection:'column', gap:'10px', padding:'20px 24px', backgroundColor:C.cardBg, borderRadius:'18px' } },
          h('div', { style: { display:'flex', alignItems:'center', gap:'18px' } },
            h('span', { style: { fontSize:'36px', fontWeight:800, color: l.pct === 100 ? C.green : C.text, minWidth:'56px' } }, l.num),
            h('span', { style: { fontSize:'26px', fontWeight:600, color: C.text, lineHeight:'1.3' } }, l.text)
          ),
          h('div', { style: { display:'flex', height:'6px', backgroundColor: C.border, borderRadius:'3px', overflow:'hidden' } },
            h('div', { style: { display:'flex', width:`${l.pct}%`, height:'6px', backgroundColor: l.pct === 100 ? C.green : C.text, borderRadius:'3px' } })
          )
        )
      )
    ),
    keyLearning('Alle 4 Punkte erledigt = Jahresend-Review abgeschlossen'),
    igFooter(),
  ]);

  // ─── SLIDE 8: CTA ──────────────────────────────────────────────────────────
  const slide8 = slideRoot([
    topRow('JETZT DU'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', alignItems:'center', gap:'32px' } },
      h('span', { style: {
        fontSize:'60px', fontWeight:800, color: C.text,
        lineHeight:'1.1', letterSpacing:'-1px', textAlign:'center'
      } }, 'Hast du deinen Jahresend-Review schon gemacht?'),
      h('span', { style: {
        fontSize:'30px', fontWeight:500, color: C.textMuted,
        lineHeight:'1.5', textAlign:'center'
      } }, 'Schreib "JA" oder "NEIN" in die Kommentare — wir helfen dir beim nächsten Schritt'),
      h('div', { style: {
        display:'flex', flexDirection:'column', alignItems:'center', gap:'12px', marginTop:'8px'
      } },
        h('img', { src: logoB64, width:120, height:120, style: { borderRadius:'16px', objectFit:'cover' } }),
        h('span', { style: { fontSize:'30px', fontWeight:700, color: C.text } }, '@benarofinanzen'),
        h('span', { style: { fontSize:'24px', fontWeight:400, color: C.textMuted } }, 'Folge für wöchentliche Finanztipps'),
      )
    ),
    keyLearning('Speichern nicht vergessen — diese Checkliste brauchst du noch'),
    igFooter(),
  ]);

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];
  const TODAY = new Date().toISOString().slice(0, 10);
  const outDir = path.join(__dirname, 'output', `carousel_${TODAY}`, 'slides');

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width:W, height:H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(outDir, `slide-${String(i+1).padStart(2,'0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i+1}/${slides.length} done: ${pngPath}`);
  }
  console.log('Alle Slides erfolgreich generiert!');
}

main().catch(e => { console.error(e); process.exit(1); });

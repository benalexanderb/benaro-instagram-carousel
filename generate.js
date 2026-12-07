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

  function topRow(badgeText) {
    return h('div', { style: { display:'flex', flexDirection:'row', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'16px' } },
      h('div', { style: { display:'flex' } },
        h('span', { style: { display:'flex', fontSize:'22px', fontWeight:700, letterSpacing:'3px', color:C.text, backgroundColor:C.cardBg, padding:'10px 22px', borderRadius:'12px' } }, badgeText)
      ),
      h('img', { src:logoB64, width:120, height:120, style:{ borderRadius:'12px', objectFit:'cover' } })
    );
  }

  function headline(text, size) {
    return h('span', { style: { fontSize:`${size || 64}px`, fontWeight:800, color:C.text, lineHeight:'1.08', letterSpacing:'-1.5px', marginBottom:'6px' } }, text);
  }

  function subline(text) {
    return h('span', { style: { fontSize:'28px', fontWeight:500, color:C.textMuted, lineHeight:'1.5', marginTop:'8px' } }, text);
  }

  function keyLearning(text, accent) {
    const acc = accent || C.text;
    return h('div', { style: { display:'flex', alignItems:'center', gap:'14px', backgroundColor:C.cardBg, borderRadius:'16px', padding:'22px 28px', marginTop:'auto' } },
      h('div', { style: { display:'flex', width:'6px', minHeight:'40px', backgroundColor:acc, borderRadius:'3px' } }),
      h('span', { style: { fontSize:'28px', fontWeight:600, color:C.text, lineHeight:'1.4' } }, text)
    );
  }

  function igFooter() {
    return h('div', { style: { display:'flex', alignItems:'center', marginTop:'12px' } },
      h('span', { style: { fontSize:'24px', fontWeight:500, color:C.textMuted } }, '@benarofinanzen')
    );
  }

  // =========================================
  // SLIDE 1 — Hook
  // =========================================
  const slide1 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H, padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    topRow('DEZEMBER-TIPP'),
    headline('Mit falscher Steuerklasse verschenkst du jedes Jahr', 48),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', alignItems:'center', gap:'20px' } },
      h('div', { style: { display:'flex', flexDirection:'column', alignItems:'center', gap:'8px' } },
        h('span', { style: { fontSize:'160px', fontWeight:800, color:C.green, lineHeight:'1.0', letterSpacing:'-4px' } }, '3.600'),
        h('span', { style: { fontSize:'60px', fontWeight:800, color:C.green, lineHeight:'1.0' } }, 'Euro'),
        h('span', { style: { fontSize:'30px', fontWeight:500, color:C.textSoft, marginTop:'16px' } }, 'pro Jahr — einfach verschenkt')
      ),
      h('div', { style: { display:'flex', flexDirection:'row', gap:'16px', marginTop:'12px' } },
        h('div', { style: { display:'flex', width:'52px', height:'52px', borderRadius:'26px', backgroundColor:'rgba(16,185,129,0.15)', alignItems:'center', justifyContent:'center' } },
          h('span', { style: { fontSize:'26px', fontWeight:700, color:C.green } }, 'EUR')
        ),
        h('div', { style: { display:'flex', width:'52px', height:'52px', borderRadius:'26px', backgroundColor:'rgba(16,185,129,0.15)', alignItems:'center', justifyContent:'center' } },
          h('span', { style: { fontSize:'26px', fontWeight:700, color:C.green } }, 'EUR')
        ),
        h('div', { style: { display:'flex', width:'52px', height:'52px', borderRadius:'26px', backgroundColor:'rgba(16,185,129,0.15)', alignItems:'center', justifyContent:'center' } },
          h('span', { style: { fontSize:'26px', fontWeight:700, color:C.green } }, 'EUR')
        ),
        h('div', { style: { display:'flex', width:'52px', height:'52px', borderRadius:'26px', backgroundColor:'rgba(16,185,129,0.15)', alignItems:'center', justifyContent:'center' } },
          h('span', { style: { fontSize:'26px', fontWeight:700, color:C.green } }, 'EUR')
        ),
        h('div', { style: { display:'flex', width:'52px', height:'52px', borderRadius:'26px', backgroundColor:'rgba(16,185,129,0.15)', alignItems:'center', justifyContent:'center' } },
          h('span', { style: { fontSize:'26px', fontWeight:700, color:C.green } }, 'EUR')
        )
      ),
      h('div', { style: { display:'flex', backgroundColor:'rgba(16,185,129,0.1)', borderRadius:'16px', padding:'18px 32px', marginTop:'8px' } },
        h('span', { style: { fontSize:'28px', fontWeight:600, color:C.green } }, 'Jetzt noch für Januar 2027 wechseln')
      )
    ),
    keyLearning('Heiraten reicht nicht — die Wahl der Steuerklasse entscheidet', C.green),
    igFooter()
  );

  // =========================================
  // SLIDE 2 — Kontext: Steuerklassen-Übersicht
  // =========================================
  const steuerklassen = [
    { kl:'1', farbe:C.textSoft, beschreibung:'Ledig oder getrennt lebend', abzug:'Standard' },
    { kl:'3', farbe:C.green, beschreibung:'Höheres Einkommen — verheiratet', abzug:'Niedriger Abzug' },
    { kl:'4', farbe:'#60A5FA', beschreibung:'Ähnliches Einkommen — verheiratet', abzug:'Fairer Abzug' },
    { kl:'5', farbe:C.red, beschreibung:'Niedrigeres Einkommen — verheiratet', abzug:'Hoher Abzug' },
  ];

  const slide2 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H, padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    topRow('DIE STEUERKLASSEN'),
    headline('Für Paare entscheiden nur 3 Klassen', 54),
    subline('3, 4 und 5 bestimmen euer monatliches Netto'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px', marginTop:'16px' } },
      ...steuerklassen.map(sk =>
        h('div', { style: { display:'flex', flexDirection:'row', alignItems:'center', gap:'20px', backgroundColor:C.cardBg, borderRadius:'18px', padding:'24px 28px' } },
          h('div', { style: { display:'flex', width:'64px', height:'64px', borderRadius:'14px', backgroundColor:'rgba(255,255,255,0.08)', alignItems:'center', justifyContent:'center' } },
            h('span', { style: { fontSize:'36px', fontWeight:800, color:sk.farbe } }, sk.kl)
          ),
          h('div', { style: { display:'flex', flexDirection:'column', flex:'1', gap:'4px' } },
            h('span', { style: { fontSize:'28px', fontWeight:700, color:C.text } }, sk.beschreibung),
            h('span', { style: { fontSize:'24px', fontWeight:500, color:C.textMuted } }, sk.abzug)
          )
        )
      )
    ),
    keyLearning('Die richtige Kombination spart bis zu 300 EUR im Monat'),
    igFooter()
  );

  // =========================================
  // SLIDE 3 — Problem: Falsche Wahl
  // =========================================
  const slide3 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H, padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    topRow('DAS PROBLEM'),
    headline('Millionen Paare zahlen zu viel Steuer', 54),
    subline('Und merken es erst bei der Steuererklärung'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'20px', marginTop:'16px' } },
      h('div', { style: { display:'flex', flexDirection:'column', alignItems:'center', gap:'10px' } },
        h('div', { style: { display:'flex', width:'90%', padding:'22px', backgroundColor:'rgba(255,255,255,0.1)', borderRadius:'14px', alignItems:'center', justifyContent:'center' } },
          h('span', { style: { fontSize:'26px', fontWeight:600, color:C.textSoft, textAlign:'center' } }, 'Ca. 20 Mio. verheiratete Paare in Deutschland')
        ),
        h('div', { style: { display:'flex', flexDirection:'column', alignItems:'center', gap:'4px' } },
          h('div', { style: { display:'flex', width:'4px', height:'24px', backgroundColor:'rgba(255,255,255,0.3)' } }),
          h('div', { style: { display:'flex', width:'0', height:'0', borderLeft:'12px solid transparent', borderRight:'12px solid transparent', borderTop:'10px solid rgba(255,255,255,0.3)' } })
        ),
        h('div', { style: { display:'flex', width:'72%', padding:'22px', backgroundColor:'rgba(239,68,68,0.15)', borderRadius:'14px', alignItems:'center', justifyContent:'center' } },
          h('span', { style: { fontSize:'26px', fontWeight:600, color:C.red, textAlign:'center' } }, 'Ca. 15 Mio. in falscher Steuerklasse')
        ),
        h('div', { style: { display:'flex', flexDirection:'column', alignItems:'center', gap:'4px' } },
          h('div', { style: { display:'flex', width:'4px', height:'24px', backgroundColor:'rgba(239,68,68,0.3)' } }),
          h('div', { style: { display:'flex', width:'0', height:'0', borderLeft:'12px solid transparent', borderRight:'12px solid transparent', borderTop:'10px solid rgba(239,68,68,0.3)' } })
        ),
        h('div', { style: { display:'flex', width:'50%', padding:'22px', backgroundColor:'rgba(239,68,68,0.25)', borderRadius:'14px', alignItems:'center', justifyContent:'center' } },
          h('span', { style: { fontSize:'26px', fontWeight:700, color:C.red, textAlign:'center' } }, 'Nachzahlung im Frühjahr')
        )
      ),
      h('div', { style: { display:'flex', flexDirection:'row', gap:'14px', marginTop:'8px' } },
        h('div', { style: { display:'flex', flex:'1', backgroundColor:C.cardBg, borderRadius:'14px', padding:'20px', flexDirection:'column', gap:'8px' } },
          h('span', { style: { fontSize:'21px', fontWeight:700, color:C.textMuted, letterSpacing:'2px' } }, 'HÄUFIGSTER FEHLER'),
          h('span', { style: { fontSize:'24px', fontWeight:600, color:C.text, lineHeight:'1.4' } }, 'Klasse 3/5 bei gleichen Einkommen')
        ),
        h('div', { style: { display:'flex', flex:'1', backgroundColor:C.cardBg, borderRadius:'14px', padding:'20px', flexDirection:'column', gap:'8px' } },
          h('span', { style: { fontSize:'21px', fontWeight:700, color:C.textMuted, letterSpacing:'2px' } }, 'FOLGE'),
          h('span', { style: { fontSize:'24px', fontWeight:600, color:C.red, lineHeight:'1.4' } }, 'Nachzahlung bis zu 2.000 EUR im Frühjahr')
        )
      )
    ),
    keyLearning('Falsche Wahl kostet Nerven und Geld — beides unnötig', C.red),
    igFooter()
  );

  // =========================================
  // SLIDE 4 — Wendepunkt: Welche ist richtig?
  // =========================================
  const slide4 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H, padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    topRow('DIE ENTSCHEIDUNG'),
    headline('Eine Frage entscheidet alles', 56),
    subline('Wie groß ist der Einkommensunterschied?'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'20px', marginTop:'16px' } },
      h('div', { style: { display:'flex', backgroundColor:'rgba(255,255,255,0.08)', borderRadius:'20px', padding:'28px', flexDirection:'column', gap:'16px' } },
        h('span', { style: { fontSize:'28px', fontWeight:700, color:C.textSoft } }, 'Verdient einer deutlich mehr (mind. 60/40)?'),
        h('div', { style: { display:'flex', height:'2px', backgroundColor:C.border, borderRadius:'1px' } }),
        h('div', { style: { display:'flex', flexDirection:'row', gap:'14px' } },
          h('div', { style: { display:'flex', flex:'1', backgroundColor:'rgba(16,185,129,0.1)', borderRadius:'14px', padding:'24px', flexDirection:'column', gap:'8px' } },
            h('span', { style: { fontSize:'22px', fontWeight:700, color:C.green, letterSpacing:'2px' } }, 'JA'),
            h('span', { style: { fontSize:'34px', fontWeight:800, color:C.text } }, 'Klasse 3/5'),
            h('span', { style: { fontSize:'24px', fontWeight:500, color:C.textMuted, lineHeight:'1.4' } }, 'Höherer Verdiener = 3, Niedrigerer = 5')
          ),
          h('div', { style: { display:'flex', flex:'1', backgroundColor:'rgba(96,165,250,0.1)', borderRadius:'14px', padding:'24px', flexDirection:'column', gap:'8px' } },
            h('span', { style: { fontSize:'22px', fontWeight:700, color:'#60A5FA', letterSpacing:'2px' } }, 'NEIN'),
            h('span', { style: { fontSize:'34px', fontWeight:800, color:C.text } }, 'Klasse 4/4'),
            h('span', { style: { fontSize:'24px', fontWeight:500, color:C.textMuted, lineHeight:'1.4' } }, 'Ähnliche Einkommen = Faktor-Methode')
          )
        )
      ),
      h('div', { style: { display:'flex', backgroundColor:'rgba(16,185,129,0.08)', borderRadius:'16px', padding:'22px 28px', flexDirection:'row', gap:'16px', alignItems:'center' } },
        h('div', { style: { display:'flex', width:'12px', height:'12px', borderRadius:'6px', backgroundColor:C.green } }),
        h('span', { style: { fontSize:'26px', fontWeight:600, color:C.textSoft, lineHeight:'1.4' } }, 'Profi-Tipp: Klasse 4 mit Faktor ist am genauesten — minimale Nachzahlung garantiert')
      )
    ),
    keyLearning('Einkommensunterschied ist der Schlüssel zur richtigen Wahl'),
    igFooter()
  );

  // =========================================
  // SLIDE 5 — Beweis: Rechenbeispiel
  // =========================================
  const slide5 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H, padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    topRow('RECHENBEISPIEL'),
    headline('Paar: 4.500 und 2.800 EUR Brutto', 50),
    subline('Was bleibt monatlich übrig — je nach Klasse?'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px', marginTop:'16px' } },
      h('div', { style: { display:'flex', flexDirection:'row', gap:'16px' } },
        h('div', { style: { display:'flex', flex:'1', flexDirection:'column', backgroundColor:'rgba(96,165,250,0.08)', borderRadius:'20px', padding:'28px', gap:'10px' } },
          h('span', { style: { fontSize:'20px', fontWeight:700, letterSpacing:'2px', color:'#60A5FA' } }, 'KLASSE 4/4'),
          h('div', { style: { display:'flex', height:'2px', backgroundColor:'rgba(96,165,250,0.3)', borderRadius:'1px' } }),
          h('span', { style: { fontSize:'24px', fontWeight:600, color:C.textSoft } }, '4.500 EUR Verdiener'),
          h('span', { style: { fontSize:'40px', fontWeight:800, color:'#60A5FA' } }, '3.082 EUR'),
          h('div', { style: { display:'flex', height:'1px', backgroundColor:C.border } }),
          h('span', { style: { fontSize:'24px', fontWeight:600, color:C.textSoft } }, '2.800 EUR Verdiener'),
          h('span', { style: { fontSize:'40px', fontWeight:800, color:'#60A5FA' } }, '1.998 EUR'),
          h('div', { style: { display:'flex', height:'2px', backgroundColor:'rgba(96,165,250,0.3)', borderRadius:'1px' } }),
          h('span', { style: { fontSize:'30px', fontWeight:700, color:'#60A5FA' } }, 'Gesamt: 5.080 EUR')
        ),
        h('div', { style: { display:'flex', flex:'1', flexDirection:'column', backgroundColor:'rgba(16,185,129,0.08)', borderRadius:'20px', padding:'28px', gap:'10px' } },
          h('span', { style: { fontSize:'20px', fontWeight:700, letterSpacing:'2px', color:C.green } }, 'KLASSE 3/5'),
          h('div', { style: { display:'flex', height:'2px', backgroundColor:'rgba(16,185,129,0.3)', borderRadius:'1px' } }),
          h('span', { style: { fontSize:'24px', fontWeight:600, color:C.textSoft } }, '4.500 EUR Verdiener'),
          h('span', { style: { fontSize:'40px', fontWeight:800, color:C.green } }, '3.265 EUR'),
          h('div', { style: { display:'flex', height:'1px', backgroundColor:C.border } }),
          h('span', { style: { fontSize:'24px', fontWeight:600, color:C.textSoft } }, '2.800 EUR Verdiener'),
          h('span', { style: { fontSize:'40px', fontWeight:800, color:C.green } }, '1.815 EUR'),
          h('div', { style: { display:'flex', height:'2px', backgroundColor:'rgba(16,185,129,0.3)', borderRadius:'1px' } }),
          h('span', { style: { fontSize:'30px', fontWeight:700, color:C.green } }, 'Gesamt: 5.080 EUR')
        )
      ),
      h('div', { style: { display:'flex', backgroundColor:'rgba(255,255,255,0.08)', borderRadius:'14px', padding:'20px 28px', alignItems:'center', gap:'16px' } },
        h('div', { style: { display:'flex', width:'12px', height:'12px', borderRadius:'6px', backgroundColor:C.green } }),
        h('span', { style: { fontSize:'24px', fontWeight:600, color:C.textSoft, lineHeight:'1.4' } }, 'Gesamtnetto gleich — aber 3/5 optimiert den Cashflow des Hauptverdieners um 183 EUR/Monat')
      )
    ),
    keyLearning('Klasse 3/5 bei Einkommensunterschied = mehr Netto monatlich für den Hauptverdiener'),
    igFooter()
  );

  // =========================================
  // SLIDE 6 — Methode: So wechselst du
  // =========================================
  const schritte = [
    { n:'01', text:'Steuerliche Identifikationsnummern beider Partner bereitlegen' },
    { n:'02', text:'Formular "Steuerklassenwechsel" auf Elster.de aufrufen' },
    { n:'03', text:'Neue Klassen eintragen — beide Partner bestätigen digital' },
    { n:'04', text:'Einreichen: Wechsel gilt ab dem Folgemonat' },
  ];

  const slide6 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H, padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    topRow('SO WECHSELST DU'),
    headline('In 4 Schritten zur optimalen Steuerklasse', 50),
    subline('Dauert nur 10 Minuten über Elster.de'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'16px', marginTop:'16px' } },
      ...schritte.map((s, i) =>
        h('div', { style: { display:'flex', flexDirection:'row', alignItems:'center', gap:'20px', backgroundColor:C.cardBg, borderRadius:'16px', padding:'22px 28px' } },
          h('div', { style: { display:'flex', width:'56px', height:'56px', borderRadius:'14px', backgroundColor: i === 3 ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.08)', alignItems:'center', justifyContent:'center' } },
            h('span', { style: { fontSize:'28px', fontWeight:800, color: i === 3 ? C.green : C.text } }, s.n)
          ),
          h('span', { style: { fontSize:'26px', fontWeight:600, color:C.text, lineHeight:'1.4' } }, s.text)
        )
      )
    ),
    keyLearning('Jetzt noch für Januar 2027 einreichen — Frist Ende Dezember 2026'),
    igFooter()
  );

  // =========================================
  // SLIDE 7 — Takeaways
  // =========================================
  const learnings = [
    { num:'01', text:'Klasse 3/5: Für Paare mit mind. 60/40 Einkommensaufteilung', pct:25 },
    { num:'02', text:'Klasse 4/4: Für ähnliche Einkommen — weniger Nachzahlung', pct:50 },
    { num:'03', text:'Klasse 4 mit Faktor: Präziseste Methode für genaues Netto', pct:75 },
    { num:'04', text:'Jetzt wechseln über Elster — gilt ab Januar 2027', pct:100 },
  ];

  const slide7 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H, padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    topRow('ZUSAMMENFASSUNG'),
    headline('4 Dinge die du jetzt wissen musst', 56),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', gap:'14px', marginTop:'16px' } },
      ...learnings.map(l =>
        h('div', { style: { display:'flex', flexDirection:'column', gap:'10px', padding:'22px 28px', backgroundColor:C.cardBg, borderRadius:'18px' } },
          h('div', { style: { display:'flex', alignItems:'center', gap:'18px' } },
            h('span', { style: { fontSize:'36px', fontWeight:800, color: l.pct === 100 ? C.green : C.text, minWidth:'60px' } }, l.num),
            h('span', { style: { fontSize:'26px', fontWeight:600, color:C.text, lineHeight:'1.3' } }, l.text)
          ),
          h('div', { style: { display:'flex', height:'6px', backgroundColor:C.border, borderRadius:'3px', overflow:'hidden' } },
            h('div', { style: { display:'flex', width:`${l.pct}%`, height:'6px', backgroundColor: l.pct === 100 ? C.green : C.text, borderRadius:'3px' } })
          )
        )
      )
    ),
    keyLearning('Steuerklasse ändern = mehr Netto ohne mehr zu arbeiten'),
    igFooter()
  );

  // =========================================
  // SLIDE 8 — CTA
  // =========================================
  const slide8 = h('div', { style: { display:'flex', flexDirection:'column', width:W, height:H, padding:'70px', backgroundColor:C.bg, fontFamily:'Outfit' } },
    topRow('BENARO FINANZEN'),
    h('div', { style: { display:'flex', flex:'1', flexDirection:'column', justifyContent:'center', alignItems:'center', gap:'32px' } },
      h('span', { style: { fontSize:'50px', fontWeight:800, color:C.text, textAlign:'center', lineHeight:'1.2' } },
        'Hast du deine Steuerklasse schon für 2027 geprüft?'
      ),
      h('div', { style: { display:'flex', height:'4px', width:'120px', backgroundColor:C.green, borderRadius:'2px' } }),
      h('span', { style: { fontSize:'30px', fontWeight:500, color:C.textMuted, textAlign:'center', lineHeight:'1.5' } },
        'Schreib in die Kommentare — wir helfen dir bei der Entscheidung!'
      ),
      h('div', { style: { display:'flex', marginTop:'16px', backgroundColor:C.cardBg, borderRadius:'16px', padding:'20px 36px' } },
        h('span', { style: { fontSize:'30px', fontWeight:700, color:C.textSoft } }, 'Speichern nicht vergessen!')
      )
    ),
    h('div', { style: { display:'flex', alignItems:'center', marginTop:'12px' } },
      h('span', { style: { fontSize:'24px', fontWeight:500, color:C.textMuted } }, '@benarofinanzen')
    )
  );

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];

  const outDir = path.join(__dirname, 'output/carousel_2026-12-07/slides');
  fs.mkdirSync(outDir, { recursive: true });

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width:W, height:H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode:'width', value:W } });
    const pngData = resvg.render();
    const pngPath = path.join(outDir, `slide-${String(i+1).padStart(2,'0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i+1}/${slides.length} done`);
  }
  console.log('All slides generated!');
}

main().catch(e => { console.error(e); process.exit(1); });

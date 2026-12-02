const fs = require('fs');
const path = require('path');

async function main() {
  const satoriFn = await import('satori');
  const satori = satoriFn.default || satoriFn;
  const { Resvg } = require('@resvg/resvg-js');

  const fontDir = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400, 500, 600, 700, 800].flatMap(w => [
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-${w}-normal.woff`)) },
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-ext-${w}-normal.woff`)) },
  ]);

  const logoB64 = 'data:image/jpeg;base64,' + fs.readFileSync(
    path.join(__dirname, 'skills/instagram-carousel-skill/templates/benaro-logo.jpg')
  ).toString('base64');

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

  const h = (type, props, ...ch) => ({
    type,
    props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch },
  });

  function logo() {
    return h('img', {
      src: logoB64,
      width: 120,
      height: 120,
      style: { borderRadius: '12px', objectFit: 'cover', flexShrink: '0' },
    });
  }

  function header(badgeText) {
    return h('div', {
      style: {
        display: 'flex', flexDirection: 'row',
        justifyContent: 'space-between', alignItems: 'flex-start',
        marginBottom: '20px',
      },
    },
      h('span', {
        style: {
          display: 'flex', fontSize: '22px', fontWeight: 700, letterSpacing: '3px',
          color: C.text, backgroundColor: C.cardBg,
          padding: '10px 22px', borderRadius: '12px',
        },
      }, badgeText),
      logo(),
    );
  }

  function headline(text, size = 64) {
    return h('span', {
      style: {
        fontSize: `${size}px`, fontWeight: 800, color: C.text,
        lineHeight: '1.08', letterSpacing: '-1.5px', marginBottom: '6px',
      },
    }, text);
  }

  function subline(text) {
    return h('span', {
      style: {
        fontSize: '28px', fontWeight: 500, color: C.textMuted,
        lineHeight: '1.5', marginTop: '8px',
      },
    }, text);
  }

  function keyLearning(text, accent) {
    return h('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: '14px',
        backgroundColor: C.cardBg, borderRadius: '16px',
        padding: '22px 28px', marginTop: 'auto',
      },
    },
      h('div', {
        style: {
          display: 'flex', width: '6px', minHeight: '40px',
          backgroundColor: accent || C.text, borderRadius: '3px', flexShrink: '0',
        },
      }),
      h('span', {
        style: { fontSize: '28px', fontWeight: 600, color: C.text, lineHeight: '1.4' },
      }, text),
    );
  }

  function igHandle() {
    return h('div', { style: { display: 'flex', alignItems: 'center', marginTop: '16px' } },
      h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted } }, '@benarofinanzen'),
    );
  }

  function slideRoot(...children) {
    return h('div', {
      style: {
        display: 'flex', flexDirection: 'column',
        width: W, height: H,
        padding: '70px',
        backgroundColor: C.bg,
        fontFamily: 'Outfit',
      },
    }, ...children);
  }

  // ===========================================================
  // SLIDE 1 — HOOK: 29 Tage bis 2027
  // ===========================================================
  const slide1 = slideRoot(
    header('JAHRESRÜCKBLICK 2026'),
    headline('Dein Depot 2026 — was hast du wirklich gelernt?', 58),
    subline('5 Lektionen die 2027 den Unterschied machen'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', gap: '40px',
      },
    },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        },
      },
        h('div', { style: { display: 'flex', alignItems: 'baseline', gap: '14px' } },
          h('span', {
            style: {
              fontSize: '148px', fontWeight: 800, color: C.text,
              lineHeight: '1', letterSpacing: '-6px',
            },
          }, '29'),
          h('span', { style: { fontSize: '50px', fontWeight: 600, color: C.textMuted } }, 'Tage'),
        ),
        h('span', {
          style: { fontSize: '30px', fontWeight: 700, color: C.textMuted, letterSpacing: '5px' },
        }, 'BIS 2027'),
      ),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '32px' } },
        h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' } },
          h('span', { style: { fontSize: '38px', fontWeight: 700, color: 'rgba(255,255,255,0.4)' } }, '2026'),
          h('div', { style: { display: 'flex', width: '110px', height: '4px', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: '2px' } }),
        ),
        h('div', {
          style: {
            display: 'flex', width: '0', height: '0',
            borderTop: '18px solid transparent',
            borderBottom: '18px solid transparent',
            borderLeft: `30px solid ${C.green}`,
          },
        }),
        h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' } },
          h('span', { style: { fontSize: '38px', fontWeight: 700, color: C.green } }, '2027'),
          h('div', { style: { display: 'flex', width: '110px', height: '4px', backgroundColor: C.green, borderRadius: '2px' } }),
        ),
      ),
    ),
    keyLearning('5 Lektionen die jetzt zählen'),
    igHandle(),
  );

  // ===========================================================
  // SLIDE 2 — DIE ZAHLEN: ETF schlägt Sparbuch
  // ===========================================================
  const barData = [
    { label: 'Sparbuch', value: '+0,5 %', pct: 5, color: C.red },
    { label: 'Inflation 2026', value: '+2,8 %', pct: 20, color: C.red },
    { label: 'Tagesgeld', value: '+4,25 %', pct: 38, color: 'rgba(255,255,255,0.45)' },
    { label: 'MSCI World*', value: '+7 % p.a.', pct: 65, color: C.green },
    { label: 'S&P 500*', value: '+10 % p.a.', pct: 85, color: C.green },
  ];

  const slide2 = slideRoot(
    header('DIE ZAHLEN 2026'),
    headline('ETF schlägt Sparbuch erneut', 60),
    subline('Jahresvergleich der wichtigsten Anlagen'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '22px',
      },
    },
      ...barData.map(item =>
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px' } },
          h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
            h('span', { style: { fontSize: '28px', fontWeight: 600, color: C.textSoft } }, item.label),
            h('span', { style: { fontSize: '28px', fontWeight: 700, color: item.color } }, item.value),
          ),
          h('div', {
            style: {
              display: 'flex', height: '14px',
              backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '7px', overflow: 'hidden',
            },
          },
            h('div', {
              style: {
                display: 'flex', width: `${item.pct}%`, height: '14px',
                backgroundColor: item.color, borderRadius: '7px',
              },
            }),
          ),
        )
      ),
      h('span', {
        style: { fontSize: '20px', fontWeight: 400, color: C.textMuted, marginTop: '6px' },
      }, '* historischer Langzeit-Durchschnitt p.a.'),
    ),
    keyLearning('Wer investiert war, profitierte — wer wartete, verlor Kaufkraft'),
    igHandle(),
  );

  // ===========================================================
  // SLIDE 3 — DIE 3 FEHLER
  // ===========================================================
  const fehler = [
    {
      num: '01',
      titel: 'Auf den richtigen Zeitpunkt warten',
      text: 'Den perfekten Einstieg gibt es nicht — wer wartet, verpasst.',
    },
    {
      num: '02',
      titel: 'Bei Kursrückgang verkaufen',
      text: 'Panik kostet Rendite. Rückgänge sind Kaufgelegenheiten.',
    },
    {
      num: '03',
      titel: 'Alles auf eine Karte setzen',
      text: 'Klumpenrisiko vernichtet Jahrzehnte an Aufbauarbeit.',
    },
  ];

  const slide3 = slideRoot(
    header('DIE 3 FEHLER'),
    headline('So verschenkt man Rendite', 64),
    subline('Die häufigsten Fehler im Börsenjahr'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '22px',
      },
    },
      ...fehler.map(f =>
        h('div', {
          style: {
            display: 'flex', gap: '20px',
            backgroundColor: 'rgba(239,68,68,0.08)', borderRadius: '20px',
            padding: '28px', alignItems: 'flex-start',
            borderLeft: `5px solid ${C.red}`,
          },
        },
          h('span', {
            style: { fontSize: '36px', fontWeight: 800, color: C.red, minWidth: '58px' },
          }, f.num),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px', flex: '1' } },
            h('span', {
              style: { fontSize: '28px', fontWeight: 700, color: C.text, lineHeight: '1.3' },
            }, f.titel),
            h('span', {
              style: { fontSize: '24px', fontWeight: 400, color: C.textMuted, lineHeight: '1.4' },
            }, f.text),
          ),
        )
      ),
    ),
    keyLearning('Diese Fehler kosten langfristig mehr als jede Gebühr', C.red),
    igHandle(),
  );

  // ===========================================================
  // SLIDE 4 — LEKTION 01 + 02: DCA vs. Timing
  // ===========================================================
  const slide4 = slideRoot(
    header('LEKTION 01 + 02'),
    headline('Regelmäßig sparen schlägt perfektes Timing', 54),
    subline('Der Vergleich, der alles erklärt'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '20px',
      },
    },
      h('div', { style: { display: 'flex', gap: '16px', flex: '1' } },
        h('div', {
          style: {
            display: 'flex', flex: '1', flexDirection: 'column',
            backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: '20px',
            padding: '28px', gap: '16px',
            border: `2px solid rgba(239,68,68,0.4)`,
          },
        },
          h('span', {
            style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.red },
          }, 'DER TIMING-TRADER'),
          h('div', {
            style: { display: 'flex', width: '100%', height: '3px', backgroundColor: 'rgba(239,68,68,0.3)', borderRadius: '2px' },
          }),
          h('span', {
            style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4' },
          }, 'Wartet auf den "richtigen Zeitpunkt"'),
          h('span', {
            style: { fontSize: '23px', fontWeight: 400, color: C.textMuted, lineHeight: '1.5', flex: '1' },
          }, 'Kauft zu hoch, verkauft zu niedrig, verpasst die 10 besten Tage des Jahres'),
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.red } }, 'Ergebnis: -38 %'),
          h('span', {
            style: { fontSize: '20px', fontWeight: 400, color: C.textMuted },
          }, 'vs. Buy-and-Hold (S&P 500, 20 J.)'),
        ),
        h('div', {
          style: {
            display: 'flex', flex: '1', flexDirection: 'column',
            backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: '20px',
            padding: '28px', gap: '16px',
            border: `2px solid rgba(16,185,129,0.4)`,
          },
        },
          h('span', {
            style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.green },
          }, 'DER SPARPLAN-SPARER'),
          h('div', {
            style: { display: 'flex', width: '100%', height: '3px', backgroundColor: 'rgba(16,185,129,0.3)', borderRadius: '2px' },
          }),
          h('span', {
            style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4' },
          }, 'Investiert automatisch jeden Monat'),
          h('span', {
            style: { fontSize: '23px', fontWeight: 400, color: C.textMuted, lineHeight: '1.5', flex: '1' },
          }, 'Kauft günstig nach Rückgängen, profitiert von Kursanstiegen automatisch'),
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.green } }, 'Ergebnis: +6,8 % p.a.'),
          h('span', {
            style: { fontSize: '20px', fontWeight: 400, color: C.textMuted },
          }, 'historischer Langzeit-Durchschnitt'),
        ),
      ),
    ),
    keyLearning('Automatisierung ist die Superpower der besten Anleger'),
    igHandle(),
  );

  // ===========================================================
  // SLIDE 5 — LEKTION 03 + 04 + 05
  // ===========================================================
  const lektionen = [
    {
      num: '03',
      titel: 'Breit diversifizieren',
      text: 'MSCI World: 1.500+ Aktien aus 23 Ländern — kein Einzelrisiko',
      pct: 33,
    },
    {
      num: '04',
      titel: 'Dividenden reinvestieren',
      text: 'Thesaurierende ETFs nutzen den Zinseszins vollautomatisch',
      pct: 66,
    },
    {
      num: '05',
      titel: 'Langfristig denken',
      text: '10+ Jahre halten — kein negativer MSCI-World-Zeitraum bekannt',
      pct: 100,
    },
  ];

  const slide5 = slideRoot(
    header('LEKTION 03 + 04 + 05'),
    headline('3 Prinzipien aller erfolgreichen Anleger', 54),
    subline('Was die besten Investoren verbindet'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '20px',
      },
    },
      ...lektionen.map((l, i) =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', gap: '12px',
            padding: '24px 28px', backgroundColor: C.cardBg, borderRadius: '18px',
          },
        },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '18px' } },
            h('span', {
              style: {
                fontSize: '40px', fontWeight: 800,
                color: i === 2 ? C.green : C.text, minWidth: '62px',
              },
            }, l.num),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: '5px', flex: '1' } },
              h('span', {
                style: { fontSize: '28px', fontWeight: 700, color: C.text, lineHeight: '1.3' },
              }, l.titel),
              h('span', {
                style: { fontSize: '23px', fontWeight: 400, color: C.textMuted, lineHeight: '1.4' },
              }, l.text),
            ),
          ),
          h('div', {
            style: {
              display: 'flex', height: '7px',
              backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden',
            },
          },
            h('div', {
              style: {
                display: 'flex', width: `${l.pct}%`, height: '7px',
                backgroundColor: i === 2 ? C.green : C.text, borderRadius: '4px',
              },
            }),
          ),
        )
      ),
    ),
    keyLearning('Diversifikation, Geduld, Reinvestition — die Dreifach-Formel'),
    igHandle(),
  );

  // ===========================================================
  // SLIDE 6 — DEIN PLAN 2027
  // ===========================================================
  const aktionen = [
    { num: '01', text: 'Altersvorsorge-Depot ab 1. Jan. 2027 eröffnen', pct: 25 },
    { num: '02', text: 'ETF-Sparplan automatisieren (ab 25 EUR pro Monat)', pct: 50 },
    { num: '03', text: 'Depot einmal im Quartal prüfen — nicht täglich', pct: 75 },
    { num: '04', text: 'Freistellungsauftrag aktualisieren (1.000 EUR p.P.)', pct: 100 },
  ];

  const slide6 = slideRoot(
    header('DEIN PLAN 2027'),
    headline('Was du jetzt sofort umsetzen kannst', 56),
    subline('4 Maßnahmen für einen starken Start'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '18px',
      },
    },
      ...aktionen.map(a =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', gap: '10px',
            padding: '22px 28px', backgroundColor: C.cardBg, borderRadius: '18px',
          },
        },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '18px' } },
            h('span', {
              style: {
                fontSize: '36px', fontWeight: 800,
                color: a.pct === 100 ? C.green : C.text, minWidth: '58px',
              },
            }, a.num),
            h('span', {
              style: { fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.3', flex: '1' },
            }, a.text),
          ),
          h('div', {
            style: {
              display: 'flex', height: '7px',
              backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden',
            },
          },
            h('div', {
              style: {
                display: 'flex', width: `${a.pct}%`, height: '7px',
                backgroundColor: a.pct === 100 ? C.green : C.text, borderRadius: '4px',
              },
            }),
          ),
        )
      ),
    ),
    keyLearning('Starte heute — nicht erst am 1. Januar'),
    igHandle(),
  );

  // ===========================================================
  // SLIDE 7 — CTA
  // ===========================================================
  const slide7 = slideRoot(
    h('div', {
      style: {
        display: 'flex', flexDirection: 'row',
        justifyContent: 'flex-end', alignItems: 'flex-start',
        marginBottom: '0px',
      },
    },
      logo(),
    ),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', gap: '28px',
      },
    },
      h('div', { style: { display: 'flex', marginBottom: '8px' } },
        h('span', {
          style: {
            display: 'flex', fontSize: '22px', fontWeight: 700, letterSpacing: '3px',
            color: C.text, backgroundColor: C.cardBg,
            padding: '10px 22px', borderRadius: '12px',
          },
        }, 'DEINE MEINUNG'),
      ),
      h('span', {
        style: {
          fontSize: '52px', fontWeight: 800, color: C.text,
          textAlign: 'center', lineHeight: '1.15', letterSpacing: '-1.5px',
        },
      }, 'Welche Lektion trifft dich am meisten?'),
      h('span', {
        style: {
          fontSize: '30px', fontWeight: 500, color: C.textMuted,
          textAlign: 'center', lineHeight: '1.5',
        },
      }, 'Schreib es in die Kommentare — wir lesen alles'),
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: '10px', marginTop: '24px',
        },
      },
        h('span', {
          style: { fontSize: '28px', fontWeight: 600, color: C.textSoft, textAlign: 'center' },
        }, 'Folge @benarofinanzen für'),
        h('span', {
          style: { fontSize: '30px', fontWeight: 700, color: C.green, textAlign: 'center' },
        }, 'tägliche Finanzbildung'),
        h('span', {
          style: { fontSize: '26px', fontWeight: 500, color: C.textMuted, textAlign: 'center' },
        }, 'Speichern nicht vergessen'),
      ),
    ),
    h('div', { style: { display: 'flex', justifyContent: 'center', marginTop: '16px' } },
      h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted } }, '@benarofinanzen'),
    ),
  );

  // ===========================================================
  // RENDER
  // ===========================================================
  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7];
  const outDir = path.join(__dirname, 'output', 'carousel_2026-12-02', 'slides');

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(outDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i + 1}/${slides.length} erledigt: ${pngPath}`);
  }

  console.log('Alle Slides erfolgreich generiert!');
}

main().catch(e => { console.error(e); process.exit(1); });

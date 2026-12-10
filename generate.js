const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');

  const fontDir = path.join(__dirname, 'node_modules/@fontsource/outfit/files');
  const fonts = [400, 500, 600, 700, 800].flatMap(w => [
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-${w}-normal.woff`)) },
    { name: 'Outfit', weight: w, style: 'normal', data: fs.readFileSync(path.join(fontDir, `outfit-latin-ext-${w}-normal.woff`)) },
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
    type,
    props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch }
  });

  function logo() {
    return h('img', {
      src: logoB64,
      width: 120,
      height: 120,
      style: { borderRadius: '12px', objectFit: 'cover' }
    });
  }

  function badge(text) {
    return h('div', { style: { display: 'flex', marginBottom: '16px' } },
      h('span', {
        style: {
          display: 'flex', fontSize: '22px', fontWeight: 700, letterSpacing: '3px',
          color: C.text, backgroundColor: C.cardBg, padding: '10px 22px', borderRadius: '12px'
        }
      }, text)
    );
  }

  function headline(text, size = 64) {
    return h('span', {
      style: {
        fontSize: `${size}px`, fontWeight: 800, color: C.text,
        lineHeight: '1.08', letterSpacing: '-1.5px', marginBottom: '6px'
      }
    }, text);
  }

  function subline(text) {
    return h('span', {
      style: {
        fontSize: '28px', fontWeight: 500, color: C.textMuted,
        lineHeight: '1.5', marginTop: '8px'
      }
    }, text);
  }

  function keyLearning(text, red = false) {
    return h('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: '14px',
        backgroundColor: C.cardBg, borderRadius: '16px', padding: '22px 28px', marginTop: 'auto'
      }
    },
      h('div', {
        style: {
          display: 'flex', width: '6px', minHeight: '40px',
          backgroundColor: red ? C.red : C.text, borderRadius: '3px'
        }
      }),
      h('span', {
        style: { fontSize: '28px', fontWeight: 600, color: C.text, lineHeight: '1.4' }
      }, text)
    );
  }

  function footer(handle = '@benarofinanzen') {
    return h('div', {
      style: { display: 'flex', alignItems: 'center', marginTop: '14px' }
    },
      h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted } }, handle)
    );
  }

  function slideRoot(children) {
    return h('div', {
      style: {
        display: 'flex', flexDirection: 'column',
        width: W, height: H, padding: '70px',
        backgroundColor: C.bg, fontFamily: 'Outfit'
      }
    }, ...children);
  }

  // ─── SLIDE 1: HOOK ───────────────────────────────────────────────
  const slide1 = slideRoot([
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px' } },
      badge('ACHTUNG ETF-ANLEGER'),
      logo()
    ),
    headline('Dein ETF kostet dich 19.000 EUR —\nohne dass du es merkst', 60),
    subline('Thesaurierend vs. ausschüttend: ein Unterschied, der alles ändert'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '24px', marginTop: '32px'
      }
    },
      h('div', {
        style: { display: 'flex', gap: '20px', justifyContent: 'center', alignItems: 'stretch' }
      },
        h('div', {
          style: {
            display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center',
            backgroundColor: C.cardBg, borderRadius: '20px', padding: '36px 24px', gap: '16px'
          }
        },
          h('div', {
            style: {
              display: 'flex', width: '72px', height: '72px', borderRadius: '50%',
              backgroundColor: C.green, alignItems: 'center', justifyContent: 'center'
            }
          },
            h('span', { style: { fontSize: '36px', fontWeight: 800, color: '#FFFFFF' } }, 'T')
          ),
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.text, textAlign: 'center' } }, 'Thesaurierend'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, textAlign: 'center', lineHeight: '1.4' } }, 'Reinvestiert automatisch')
        ),
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            alignItems: 'center', padding: '0 8px'
          }
        },
          h('span', { style: { fontSize: '48px', fontWeight: 800, color: C.textMuted } }, 'vs.')
        ),
        h('div', {
          style: {
            display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center',
            backgroundColor: C.cardBg, borderRadius: '20px', padding: '36px 24px', gap: '16px'
          }
        },
          h('div', {
            style: {
              display: 'flex', width: '72px', height: '72px', borderRadius: '50%',
              backgroundColor: 'rgba(239,68,68,0.3)', alignItems: 'center', justifyContent: 'center'
            }
          },
            h('span', { style: { fontSize: '36px', fontWeight: 800, color: C.red } }, 'A')
          ),
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.text, textAlign: 'center' } }, 'Ausschüttend'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, textAlign: 'center', lineHeight: '1.4' } }, 'Zahlt Dividenden aus')
        )
      ),
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          backgroundColor: 'rgba(239,68,68,0.08)', borderRadius: '16px', padding: '24px 32px'
        }
      },
        h('span', { style: { fontSize: '72px', fontWeight: 800, color: C.red, lineHeight: '1' } }, '19.000 €'),
        h('span', { style: { fontSize: '26px', fontWeight: 500, color: C.textMuted, textAlign: 'center' } }, 'Unterschied nach 30 Jahren bei 100 €/Monat')
      )
    ),
    keyLearning('Der Typ deines ETFs entscheidet darüber, wie viel Steuern du bezahlst — und wie viel Zinseszins du verlierst.'),
    footer()
  ]);

  // ─── SLIDE 2: GRUNDLAGEN ──────────────────────────────────────────
  const slide2 = slideRoot([
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' } },
      badge('GRUNDLAGEN'),
      logo()
    ),
    headline('Was ist der Unterschied?', 64),
    subline('Zwei ETF-Typen — eine entscheidende Frage'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '20px'
      }
    },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', gap: '0px',
          backgroundColor: C.cardBg, borderRadius: '20px', padding: '32px 36px'
        }
      },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' } },
          h('div', {
            style: {
              display: 'flex', width: '52px', height: '52px', borderRadius: '14px',
              backgroundColor: C.green, alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }
          },
            h('span', { style: { fontSize: '26px', fontWeight: 800, color: '#fff' } }, 'T')
          ),
          h('span', { style: { fontSize: '32px', fontWeight: 800, color: C.text } }, 'Thesaurierend')
        ),
        h('div', { style: { display: 'flex', height: '2px', backgroundColor: C.border, marginBottom: '12px' } }),
        h('span', { style: { fontSize: '28px', fontWeight: 500, color: C.textSoft, lineHeight: '1.5' } },
          'Erträge und Dividenden werden\nautomatisch reinvestiert.\nDein Kapital wächst ohne Unterbrechung.'),
      ),
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', gap: '0px',
          backgroundColor: C.cardBg, borderRadius: '20px', padding: '32px 36px'
        }
      },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' } },
          h('div', {
            style: {
              display: 'flex', width: '52px', height: '52px', borderRadius: '14px',
              backgroundColor: 'rgba(239,68,68,0.3)', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }
          },
            h('span', { style: { fontSize: '26px', fontWeight: 800, color: C.red } }, 'A')
          ),
          h('span', { style: { fontSize: '32px', fontWeight: 800, color: C.text } }, 'Ausschüttend')
        ),
        h('div', { style: { display: 'flex', height: '2px', backgroundColor: C.border, marginBottom: '12px' } }),
        h('span', { style: { fontSize: '28px', fontWeight: 500, color: C.textSoft, lineHeight: '1.5' } },
          'Dividenden werden regelmäßig\nan dich ausgezahlt.\nDu erhältst Geld, musst es aber selbst reinvestieren.'),
      )
    ),
    keyLearning('Thesaurierend arbeitet still im Hintergrund. Ausschüttend klingt besser — kostet dich aber mehr.'),
    footer()
  ]);

  // ─── SLIDE 3: DAS PROBLEM ─────────────────────────────────────────
  const slide3 = slideRoot([
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' } },
      badge('DAS PROBLEM'),
      logo()
    ),
    headline('Jede Ausschüttung\nkostet dich Zinseszins', 62),
    subline('Das Steuerproblem, das viele unterschätzen'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '16px'
      }
    },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px'
        }
      },
        h('div', {
          style: {
            display: 'flex', width: '580px', flexDirection: 'column',
            backgroundColor: C.green, borderRadius: '16px 16px 0 0', padding: '20px 32px', alignItems: 'center'
          }
        },
          h('span', { style: { fontSize: '26px', fontWeight: 700, color: '#fff', letterSpacing: '2px' } }, 'ETF-RENDITE'),
          h('span', { style: { fontSize: '36px', fontWeight: 800, color: '#fff' } }, '7,0 % p.a.')
        ),
        h('div', {
          style: {
            display: 'flex', width: '0', height: '0',
            borderLeft: '20px solid transparent', borderRight: '20px solid transparent',
            borderTop: `20px solid ${C.green}`
          }
        }),
        h('div', {
          style: {
            display: 'flex', width: '480px', flexDirection: 'column',
            backgroundColor: 'rgba(239,68,68,0.15)', border: '2px solid rgba(239,68,68,0.5)',
            borderRadius: '16px', padding: '20px 32px', alignItems: 'center', gap: '8px'
          }
        },
          h('span', { style: { fontSize: '26px', fontWeight: 700, color: C.red, letterSpacing: '2px' } }, 'ABGELTUNGSTEUER'),
          h('span', { style: { fontSize: '36px', fontWeight: 800, color: C.red } }, '26,375 %'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, textAlign: 'center' } }, 'auf jede Ausschüttung fällig')
        ),
        h('div', {
          style: {
            display: 'flex', width: '0', height: '0',
            borderLeft: '20px solid transparent', borderRight: '20px solid transparent',
            borderTop: '20px solid rgba(239,68,68,0.5)'
          }
        }),
        h('div', {
          style: {
            display: 'flex', width: '380px', flexDirection: 'column',
            backgroundColor: 'rgba(239,68,68,0.2)', border: '2px solid rgba(239,68,68,0.6)',
            borderRadius: '16px', padding: '20px 32px', alignItems: 'center', gap: '4px'
          }
        },
          h('span', { style: { fontSize: '26px', fontWeight: 700, color: C.red, letterSpacing: '2px' } }, 'WENIGER ZINSESZINS'),
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.red } }, 'Renditeverlust')
        )
      )
    ),
    keyLearning('Das Finanzamt kassiert bei jeder Ausschüttung sofort. Weniger Kapital arbeitet für dich.', true),
    footer()
  ]);

  // ─── SLIDE 4: ERWARTUNG VS. REALITÄT ──────────────────────────────
  const slide4 = slideRoot([
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' } },
      badge('ERWARTUNG VS. REALITAET'),
      logo()
    ),
    headline('Was viele denken — und was stimmt', 58),
    subline('Der Irrtum hinter dem Dividenden-Mythos'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '20px'
      }
    },
      h('div', { style: { display: 'flex', gap: '16px' } },
        h('div', {
          style: {
            display: 'flex', flex: '1', flexDirection: 'column',
            backgroundColor: C.cardBg, borderRadius: '20px', padding: '28px', gap: '12px'
          }
        },
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.textMuted } }, 'ERWARTUNG'),
          h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: C.border, borderRadius: '2px' } }),
          h('span', { style: { fontSize: '30px', fontWeight: 700, color: C.text, lineHeight: '1.4' } }, 'Ausschüttend = passives Einkommen sofort'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, lineHeight: '1.4' } }, 'Ich bekomme regelmäßig Geld — das ist gut!')
        ),
        h('div', {
          style: {
            display: 'flex', flex: '1', flexDirection: 'column',
            backgroundColor: '#FFFFFF', borderRadius: '20px', padding: '28px', gap: '12px'
          }
        },
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: 'rgba(0,31,97,0.5)' } }, 'REALITAET'),
          h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: 'rgba(0,31,97,0.15)', borderRadius: '2px' } }),
          h('span', { style: { fontSize: '30px', fontWeight: 700, color: '#001F61', lineHeight: '1.4' } }, 'Steuern zerstören deinen Zinseszins'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: 'rgba(0,31,97,0.6)', lineHeight: '1.4' } }, 'Das Finanzamt kassiert sofort. Dein Depot wächst langsamer.')
        )
      ),
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
          backgroundColor: C.cardBg, borderRadius: '20px', padding: '28px 32px'
        }
      },
        h('span', { style: { fontSize: '26px', fontWeight: 700, color: C.textMuted, letterSpacing: '2px' } }, 'DAS PROBLEM'),
        h('span', { style: { fontSize: '30px', fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: '1.4' } }, 'Du musst Ausschüttungen selbst reinvestieren — und zahlst dabei Steuern, die dein Kapital dauerhaft schmälern.')
      )
    ),
    keyLearning('Ausschüttungen klingen wie ein Vorteil. Aber in der Ansparphase kosten sie dich bares Geld.'),
    footer()
  ]);

  // ─── SLIDE 5: DIE ZAHLEN ──────────────────────────────────────────
  const slide5 = slideRoot([
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' } },
      badge('DIE ZAHLEN'),
      logo()
    ),
    headline('100 €/Monat über 30 Jahre', 60),
    subline('7 % p.a. — der einzige Unterschied ist die Steuer'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '20px'
      }
    },
      h('div', { style: { display: 'flex', gap: '16px' } },
        h('div', {
          style: {
            display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center',
            backgroundColor: 'rgba(16,185,129,0.1)', border: '2px solid rgba(16,185,129,0.4)',
            borderRadius: '20px', padding: '28px 20px', gap: '8px'
          }
        },
          h('span', { style: { fontSize: '22px', fontWeight: 700, color: C.green, letterSpacing: '2px' } }, 'THESAURIEREND'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted } }, 'Steuer erst beim Verkauf'),
          h('div', { style: { display: 'flex', height: '2px', width: '100%', backgroundColor: 'rgba(16,185,129,0.3)', margin: '8px 0' } }),
          h('span', { style: { fontSize: '64px', fontWeight: 800, color: C.green, lineHeight: '1' } }, '122.000'),
          h('span', { style: { fontSize: '26px', fontWeight: 700, color: C.green } }, 'EUR')
        ),
        h('div', {
          style: {
            display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center',
            backgroundColor: 'rgba(239,68,68,0.08)', border: '2px solid rgba(239,68,68,0.3)',
            borderRadius: '20px', padding: '28px 20px', gap: '8px'
          }
        },
          h('span', { style: { fontSize: '22px', fontWeight: 700, color: C.red, letterSpacing: '2px' } }, 'AUSSCHUETTEND'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted } }, 'Steuer jährlich auf Erträge'),
          h('div', { style: { display: 'flex', height: '2px', width: '100%', backgroundColor: 'rgba(239,68,68,0.3)', margin: '8px 0' } }),
          h('span', { style: { fontSize: '64px', fontWeight: 800, color: C.red, lineHeight: '1' } }, '103.000'),
          h('span', { style: { fontSize: '26px', fontWeight: 700, color: C.red } }, 'EUR')
        )
      ),
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          backgroundColor: C.cardBg, borderRadius: '16px', padding: '24px 32px'
        }
      },
        h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textMuted } }, 'DER UNTERSCHIED'),
        h('span', { style: { fontSize: '56px', fontWeight: 800, color: C.text, lineHeight: '1' } }, '19.000 EUR'),
        h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, textAlign: 'center' } }, 'mehr im thesaurierenden ETF — nur durch Steuerstundung')
      )
    ),
    keyLearning('19.000 EUR Unterschied bei identischer Sparrate. Der einzige Grund: wann das Finanzamt kassiert.'),
    footer()
  ]);

  // ─── SLIDE 6: DIE STRATEGIE ───────────────────────────────────────
  const slide6 = slideRoot([
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' } },
      badge('DIE STRATEGIE'),
      logo()
    ),
    headline('Wann du welchen Typ wählst', 60),
    subline('Es gibt keine universell richtige Antwort — nur die richtige für deine Phase'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '20px'
      }
    },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', gap: '0px',
          border: '2px solid rgba(16,185,129,0.5)', borderRadius: '20px', padding: '28px 32px'
        }
      },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' } },
          h('div', {
            style: {
              display: 'flex', width: '56px', height: '56px', borderRadius: '14px',
              backgroundColor: C.green, alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }
          },
            h('span', { style: { fontSize: '30px', fontWeight: 800, color: '#fff' } }, '1')
          ),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
            h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.green } }, 'Thesaurierend'),
            h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted } }, 'Ansparphase — solange du arbeitest')
          )
        ),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
          h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.5' } }, 'Maximaler Zinseszins durch Steuerstundung.'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted } }, 'Optimal für Altersvorsorge und langfristigen Vermögensaufbau.')
        )
      ),
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', gap: '0px',
          border: '2px solid rgba(239,68,68,0.3)', borderRadius: '20px', padding: '28px 32px'
        }
      },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' } },
          h('div', {
            style: {
              display: 'flex', width: '56px', height: '56px', borderRadius: '14px',
              backgroundColor: 'rgba(239,68,68,0.2)', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }
          },
            h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.red } }, '2')
          ),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
            h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.red } }, 'Ausschüttend'),
            h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted } }, 'Rentenphase — wenn du vom Depot lebst')
          )
        ),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
          h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.5' } }, 'Regelmäßige Einnahmen ohne Verkäufe.'),
          h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted } }, 'Sinnvoll wenn du auf Cashflow angewiesen bist.')
        )
      )
    ),
    keyLearning('Faustregel: Unter 55 Jahren thesaurierend. Im Rentenalter ausschüttend — wenn du monatlichen Cashflow brauchst.'),
    footer()
  ]);

  // ─── SLIDE 7: TAKEAWAYS ───────────────────────────────────────────
  const learnings = [
    { num: '01', text: 'Thesaurierend reinvestiert automatisch — mehr Zinseszins ohne Steuerverlust', pct: 25 },
    { num: '02', text: 'Jede Ausschüttung wird sofort mit 26,375 % besteuert — dein Kapital wächst langsamer', pct: 50 },
    { num: '03', text: 'Unterschied nach 30 Jahren: bis zu 19.000 EUR mehr im thesaurierenden ETF', pct: 75 },
    { num: '04', text: 'Strategie: Ansparphase thesaurierend — Rentenphase ausschüttend für Cashflow', pct: 100 },
  ];

  const slide7 = slideRoot([
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' } },
      badge('DEIN TAKEAWAY'),
      logo()
    ),
    headline('Deine 4 Erkenntnisse', 60),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '16px', marginTop: '20px'
      }
    },
      ...learnings.map(l =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', gap: '10px',
            padding: '20px 24px', backgroundColor: C.cardBg, borderRadius: '18px'
          }
        },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px' } },
            h('span', { style: { fontSize: '36px', fontWeight: 800, color: l.pct === 100 ? C.green : C.text, minWidth: '56px' } }, l.num),
            h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.text, lineHeight: '1.3', flex: '1' } }, l.text)
          ),
          h('div', { style: { display: 'flex', height: '6px', backgroundColor: C.border, borderRadius: '3px', overflow: 'hidden' } },
            h('div', { style: { display: 'flex', width: `${l.pct}%`, height: '6px', backgroundColor: l.pct === 100 ? C.green : C.text, borderRadius: '3px' } })
          )
        )
      )
    ),
    footer()
  ]);

  // ─── SLIDE 8: CTA ──────────────────────────────────────────────────
  const slide8 = slideRoot([
    h('div', { style: { display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' } },
      logo()
    ),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', gap: '32px'
      }
    },
      badge('JETZT DU'),
      h('span', {
        style: {
          fontSize: '52px', fontWeight: 800, color: C.text,
          textAlign: 'center', lineHeight: '1.15', letterSpacing: '-1px'
        }
      }, 'Welchen ETF-Typ nutzt du — und weißt du warum?'),
      h('span', {
        style: {
          fontSize: '28px', fontWeight: 500, color: C.textMuted,
          textAlign: 'center', lineHeight: '1.5'
        }
      }, 'Schreib es in die Kommentare!\nWir helfen dir beim richtigen Typ für deine Situation.'),
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          backgroundColor: C.cardBg, borderRadius: '16px', padding: '20px 40px'
        }
      },
        h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textMuted } }, 'Speichern nicht vergessen'),
        h('span', { style: { fontSize: '26px', fontWeight: 700, color: C.text } }, 'damit du es findest wenn du es brauchst!')
      )
    ),
    h('div', { style: { display: 'flex', justifyContent: 'center', marginTop: '20px' } },
      h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted } }, '@benarofinanzen')
    )
  ]);

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];
  const outputDir = path.join(__dirname, 'output', 'carousel_2026-12-10', 'slides');

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(outputDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i + 1}/${slides.length} generiert`);
  }
  console.log('Alle Slides erfolgreich generiert!');
}

main().catch(e => { console.error(e); process.exit(1); });

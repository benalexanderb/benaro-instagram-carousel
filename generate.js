'use strict';
const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');

  const W = 1080, H = 1350;
  const TODAY = '2026-12-11';
  const OUTPUT_DIR = path.join(__dirname, 'output', `carousel_${TODAY}`, 'slides');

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
    bgDark: '#001542',
    text: '#FFFFFF',
    textSoft: '#E5E7EB',
    textMuted: '#9CA3AF',
    cardBg: 'rgba(255,255,255,0.1)',
    border: 'rgba(255,255,255,0.2)',
    green: '#10B981',
    red: '#EF4444',
  };

  const h = (type, props, ...ch) => ({
    type,
    props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch }
  });

  function logo() {
    return h('img', {
      src: logoB64,
      width: 100,
      height: 100,
      style: { borderRadius: '12px', objectFit: 'cover' }
    });
  }

  function topBar() {
    return h('div', {
      style: { display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', marginBottom: '16px' }
    }, logo());
  }

  function badge(text) {
    return h('div', { style: { display: 'flex', marginBottom: '14px' } },
      h('span', {
        style: {
          display: 'flex', fontSize: '20px', fontWeight: 700, letterSpacing: '3px',
          color: C.text, backgroundColor: C.cardBg, padding: '10px 22px', borderRadius: '12px',
          fontFamily: 'Outfit'
        }
      }, text)
    );
  }

  function headline(text, size = 64) {
    return h('span', {
      style: {
        fontSize: `${size}px`, fontWeight: 800, color: C.text,
        lineHeight: '1.08', letterSpacing: '-1.5px', marginBottom: '8px',
        fontFamily: 'Outfit'
      }
    }, text);
  }

  function subline(text) {
    return h('span', {
      style: {
        fontSize: '28px', fontWeight: 500, color: C.textMuted,
        lineHeight: '1.5', marginTop: '8px', fontFamily: 'Outfit'
      }
    }, text);
  }

  function keyLearning(text, accent = C.text) {
    return h('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: '14px',
        backgroundColor: C.cardBg, borderRadius: '16px',
        padding: '22px 28px', marginTop: '24px'
      }
    },
      h('div', {
        style: {
          display: 'flex', width: '6px', minHeight: '40px',
          backgroundColor: accent, borderRadius: '3px', flexShrink: '0'
        }
      }),
      h('span', {
        style: {
          fontSize: '28px', fontWeight: 600, color: C.text,
          lineHeight: '1.4', fontFamily: 'Outfit'
        }
      }, text)
    );
  }

  function igHandle() {
    return h('div', {
      style: { display: 'flex', alignItems: 'center', marginTop: '14px' }
    },
      h('span', {
        style: {
          fontSize: '24px', fontWeight: 500, color: C.textMuted,
          fontFamily: 'Outfit'
        }
      }, '@benarofinanzen')
    );
  }

  function slide(bg, children) {
    return h('div', {
      style: {
        display: 'flex', flexDirection: 'column',
        width: W, height: H, padding: '70px',
        backgroundColor: bg, fontFamily: 'Outfit'
      }
    }, ...children);
  }

  // ─── SLIDE 1 — HOOK ───────────────────────────────────────────────────────
  const slide1 = slide(C.bg, [
    topBar(),
    badge('ACHTUNG PAARE'),
    headline('Diese Zahl auf deinem Gehaltszettel kostet euch bares Geld', 56),
    subline('Falsche Steuerklasse-Kombination = bis zu 300 € weniger Netto pro Monat'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', gap: '16px'
      }
    },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          backgroundColor: C.cardBg, borderRadius: '28px',
          padding: '48px 64px', gap: '12px'
        }
      },
        h('span', {
          style: {
            fontSize: '140px', fontWeight: 800, color: C.green,
            lineHeight: '1.0', letterSpacing: '-4px', fontFamily: 'Outfit'
          }
        }, '3.600'),
        h('span', {
          style: {
            fontSize: '44px', fontWeight: 700, color: C.text,
            letterSpacing: '-1px', fontFamily: 'Outfit'
          }
        }, 'Euro im Jahr'),
        h('div', {
          style: {
            display: 'flex', width: '100%', height: '2px',
            backgroundColor: C.border, borderRadius: '1px', marginTop: '8px'
          }
        }),
        h('span', {
          style: {
            fontSize: '26px', fontWeight: 500, color: C.textMuted,
            textAlign: 'center', lineHeight: '1.5', fontFamily: 'Outfit'
          }
        }, 'die viele Paare durch die falsche Steuerklasse verschenken')
      )
    ),
    keyLearning('Die falsche Kombination bleibt, bis ihr sie aktiv ändert — das Finanzamt korrigiert nicht.'),
    igHandle(),
  ]);

  // ─── SLIDE 2 — PROBLEM / MISSVERSTÄNDNIS ──────────────────────────────────
  const slide2 = slide(C.bgDark, [
    topBar(),
    badge('DAS MISSVERSTÄNDNIS'),
    headline('Was die meisten Paare denken...', 60),
    subline('...und was wirklich stimmt'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '16px'
      }
    },
      // Erwartung Card
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column',
          backgroundColor: 'rgba(239,68,68,0.12)', borderRadius: '20px',
          padding: '28px 32px', gap: '10px',
          borderLeft: `5px solid ${C.red}`
        }
      },
        h('span', {
          style: {
            fontSize: '20px', fontWeight: 700, letterSpacing: '2px',
            color: C.red, fontFamily: 'Outfit'
          }
        }, 'IRRTUM'),
        h('span', {
          style: {
            fontSize: '30px', fontWeight: 600, color: C.textSoft,
            lineHeight: '1.4', fontFamily: 'Outfit'
          }
        }, '"Das Finanzamt passt unsere Steuerklasse automatisch an, wenn es sich lohnt."')
      ),
      // Spacer arrow
      h('div', {
        style: { display: 'flex', justifyContent: 'center', padding: '4px 0' }
      },
        h('span', {
          style: { fontSize: '36px', fontWeight: 800, color: C.textMuted, fontFamily: 'Outfit' }
        }, 'vs.')
      ),
      // Realität Card
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column',
          backgroundColor: 'rgba(16,185,129,0.12)', borderRadius: '20px',
          padding: '28px 32px', gap: '10px',
          borderLeft: `5px solid ${C.green}`
        }
      },
        h('span', {
          style: {
            fontSize: '20px', fontWeight: 700, letterSpacing: '2px',
            color: C.green, fontFamily: 'Outfit'
          }
        }, 'REALITÄT'),
        h('span', {
          style: {
            fontSize: '30px', fontWeight: 600, color: C.textSoft,
            lineHeight: '1.4', fontFamily: 'Outfit'
          }
        }, 'Ihr müsst selbst aktiv werden. Kein Wechsel ohne euren Antrag. Jedes Jahr.')
      )
    ),
    keyLearning('Ohne aktive Prüfung bleibt ihr auf der Standard-Steuerklasse — egal ob sie passt.', C.red),
    igHandle(),
  ]);

  // ─── SLIDE 3 — DIE ZWEI OPTIONEN ──────────────────────────────────────────
  const slide3 = slide(C.bg, [
    topBar(),
    badge('DIE OPTIONEN'),
    headline('Kombination III/V oder IV/IV?', 62),
    subline('Das sind eure beiden Möglichkeiten als Paar'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '18px'
      }
    },
      // Klasse III/V Card
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column',
          backgroundColor: C.cardBg, borderRadius: '22px',
          padding: '28px 32px', gap: '12px'
        }
      },
        h('div', {
          style: { display: 'flex', alignItems: 'center', gap: '16px' }
        },
          h('div', {
            style: {
              display: 'flex', backgroundColor: C.green,
              borderRadius: '14px', padding: '10px 20px'
            }
          },
            h('span', {
              style: {
                fontSize: '28px', fontWeight: 800, color: '#FFFFFF',
                fontFamily: 'Outfit'
              }
            }, 'III / V')
          ),
          h('span', {
            style: {
              fontSize: '28px', fontWeight: 700, color: C.text,
              fontFamily: 'Outfit'
            }
          }, 'Einkommensunterschied')
        ),
        h('span', {
          style: {
            fontSize: '26px', fontWeight: 500, color: C.textSoft,
            lineHeight: '1.5', fontFamily: 'Outfit'
          }
        }, 'Besserverdienender: Klasse III (niedriger Steuerabzug). Geringverdienender: Klasse V (höherer Abzug). Gemeinsam im Vorteil.')
      ),
      // Klasse IV/IV Card
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column',
          backgroundColor: C.cardBg, borderRadius: '22px',
          padding: '28px 32px', gap: '12px'
        }
      },
        h('div', {
          style: { display: 'flex', alignItems: 'center', gap: '16px' }
        },
          h('div', {
            style: {
              display: 'flex', backgroundColor: 'rgba(255,255,255,0.2)',
              borderRadius: '14px', padding: '10px 20px'
            }
          },
            h('span', {
              style: {
                fontSize: '28px', fontWeight: 800, color: '#FFFFFF',
                fontFamily: 'Outfit'
              }
            }, 'IV / IV')
          ),
          h('span', {
            style: {
              fontSize: '28px', fontWeight: 700, color: C.text,
              fontFamily: 'Outfit'
            }
          }, 'Ähnliches Einkommen')
        ),
        h('span', {
          style: {
            fontSize: '26px', fontWeight: 500, color: C.textSoft,
            lineHeight: '1.5', fontFamily: 'Outfit'
          }
        }, 'Beide Partner in Klasse IV. Gleiche Steuerbelastung, keine Verschiebung. Fairer, aber oft nicht optimal.')
      )
    ),
    keyLearning('Die Standard-Einstellung ist IV/IV — für viele Paare aber nicht die beste Wahl.'),
    igHandle(),
  ]);

  // ─── SLIDE 4 — WANN LOHNT SICH WELCHE KOMBINATION? ───────────────────────
  const slide4 = slide(C.bgDark, [
    topBar(),
    badge('DIE FAUSTREGEL'),
    headline('Wann lohnt sich III/V statt IV/IV?', 58),
    subline('Der Einkommensunterschied entscheidet alles'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '16px'
      }
    },
      // Einkommensverteilung Visualisierung als Balken
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column',
          backgroundColor: C.cardBg, borderRadius: '22px',
          padding: '28px', gap: '20px'
        }
      },
        // 60/40 Split — III/V besser
        h('div', {
          style: { display: 'flex', flexDirection: 'column', gap: '10px' }
        },
          h('div', {
            style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' }
          },
            h('span', {
              style: { fontSize: '26px', fontWeight: 700, color: C.green, fontFamily: 'Outfit' }
            }, 'III/V empfohlen'),
            h('span', {
              style: { fontSize: '24px', fontWeight: 600, color: C.textMuted, fontFamily: 'Outfit' }
            }, 'Einkommensunterschied > 50 %')
          ),
          h('div', {
            style: {
              display: 'flex', height: '36px', borderRadius: '10px', overflow: 'hidden'
            }
          },
            h('div', {
              style: {
                display: 'flex', width: '65%', height: '36px',
                backgroundColor: C.green, alignItems: 'center', justifyContent: 'center'
              }
            },
              h('span', {
                style: { fontSize: '20px', fontWeight: 700, color: '#fff', fontFamily: 'Outfit' }
              }, '65 %')
            ),
            h('div', {
              style: {
                display: 'flex', width: '35%', height: '36px',
                backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center'
              }
            },
              h('span', {
                style: { fontSize: '20px', fontWeight: 700, color: C.textSoft, fontFamily: 'Outfit' }
              }, '35 %')
            )
          ),
          h('span', {
            style: { fontSize: '22px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' }
          }, 'z.B. 4.500 € + 2.000 € brutto pro Monat')
        ),
        // Divider
        h('div', {
          style: { display: 'flex', height: '1px', backgroundColor: C.border }
        }),
        // 50/50 Split — IV/IV gleichwertig
        h('div', {
          style: { display: 'flex', flexDirection: 'column', gap: '10px' }
        },
          h('div', {
            style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' }
          },
            h('span', {
              style: { fontSize: '26px', fontWeight: 700, color: C.textSoft, fontFamily: 'Outfit' }
            }, 'IV/IV gleichwertig'),
            h('span', {
              style: { fontSize: '24px', fontWeight: 600, color: C.textMuted, fontFamily: 'Outfit' }
            }, 'Ähnliches Einkommen')
          ),
          h('div', {
            style: {
              display: 'flex', height: '36px', borderRadius: '10px', overflow: 'hidden'
            }
          },
            h('div', {
              style: {
                display: 'flex', width: '50%', height: '36px',
                backgroundColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center'
              }
            },
              h('span', {
                style: { fontSize: '20px', fontWeight: 700, color: '#fff', fontFamily: 'Outfit' }
              }, '50 %')
            ),
            h('div', {
              style: {
                display: 'flex', width: '50%', height: '36px',
                backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center'
              }
            },
              h('span', {
                style: { fontSize: '20px', fontWeight: 700, color: C.textSoft, fontFamily: 'Outfit' }
              }, '50 %')
            )
          ),
          h('span', {
            style: { fontSize: '22px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' }
          }, 'z.B. 3.500 € + 3.000 € brutto pro Monat')
        )
      )
    ),
    keyLearning('Je größer der Einkommensunterschied, desto stärker lohnt sich III/V.'),
    igHandle(),
  ]);

  // ─── SLIDE 5 — KONKRETES BEISPIEL ─────────────────────────────────────────
  const slide5 = slide(C.bg, [
    topBar(),
    badge('KONKRETES BEISPIEL'),
    headline('So viel mehr Netto mit III/V', 66),
    subline('Paar A: 4.500 € + 2.000 € brutto im Monat'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '16px'
      }
    },
      // Vergleichstabelle IV/IV vs III/V
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column',
          backgroundColor: C.cardBg, borderRadius: '22px', overflow: 'hidden'
        }
      },
        // Header Row
        h('div', {
          style: {
            display: 'flex', backgroundColor: 'rgba(255,255,255,0.08)',
            padding: '18px 28px'
          }
        },
          h('span', {
            style: { flex: '1', fontSize: '22px', fontWeight: 700, color: C.textMuted, fontFamily: 'Outfit' }
          }, 'SITUATION'),
          h('span', {
            style: { width: '160px', fontSize: '22px', fontWeight: 700, color: C.textMuted, textAlign: 'center', fontFamily: 'Outfit' }
          }, 'IV/IV'),
          h('span', {
            style: { width: '160px', fontSize: '22px', fontWeight: 700, color: C.green, textAlign: 'center', fontFamily: 'Outfit' }
          }, 'III/V')
        ),
        // Row 1 — Partner A netto
        h('div', {
          style: {
            display: 'flex', padding: '20px 28px',
            borderTop: `1px solid ${C.border}`, alignItems: 'center'
          }
        },
          h('span', {
            style: { flex: '1', fontSize: '26px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' }
          }, 'Partner A Netto'),
          h('span', {
            style: { width: '160px', fontSize: '28px', fontWeight: 700, color: C.textSoft, textAlign: 'center', fontFamily: 'Outfit' }
          }, '3.080 €'),
          h('span', {
            style: { width: '160px', fontSize: '28px', fontWeight: 700, color: C.green, textAlign: 'center', fontFamily: 'Outfit' }
          }, '3.370 €')
        ),
        // Row 2 — Partner B netto
        h('div', {
          style: {
            display: 'flex', padding: '20px 28px',
            borderTop: `1px solid ${C.border}`, alignItems: 'center'
          }
        },
          h('span', {
            style: { flex: '1', fontSize: '26px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' }
          }, 'Partner B Netto'),
          h('span', {
            style: { width: '160px', fontSize: '28px', fontWeight: 700, color: C.textSoft, textAlign: 'center', fontFamily: 'Outfit' }
          }, '1.360 €'),
          h('span', {
            style: { width: '160px', fontSize: '28px', fontWeight: 700, color: C.textMuted, textAlign: 'center', fontFamily: 'Outfit' }
          }, '1.070 €')
        ),
        // Row 3 — Gemeinsam
        h('div', {
          style: {
            display: 'flex', padding: '22px 28px',
            borderTop: `2px solid ${C.border}`, backgroundColor: 'rgba(16,185,129,0.1)', alignItems: 'center'
          }
        },
          h('span', {
            style: { flex: '1', fontSize: '28px', fontWeight: 700, color: C.text, fontFamily: 'Outfit' }
          }, 'Gemeinsam Netto'),
          h('span', {
            style: { width: '160px', fontSize: '30px', fontWeight: 800, color: C.textSoft, textAlign: 'center', fontFamily: 'Outfit' }
          }, '4.440 €'),
          h('span', {
            style: { width: '160px', fontSize: '30px', fontWeight: 800, color: C.green, textAlign: 'center', fontFamily: 'Outfit' }
          }, '4.440 €')
        )
      ),
      h('div', {
        style: {
          display: 'flex', backgroundColor: 'rgba(16,185,129,0.1)',
          borderRadius: '16px', padding: '18px 28px', gap: '12px',
          alignItems: 'center'
        }
      },
        h('div', {
          style: {
            display: 'flex', width: '12px', height: '12px',
            borderRadius: '6px', backgroundColor: C.green, flexShrink: '0'
          }
        }),
        h('span', {
          style: {
            fontSize: '26px', fontWeight: 600, color: C.textSoft,
            lineHeight: '1.4', fontFamily: 'Outfit'
          }
        }, 'Jahresausgleich ist identisch — aber monatlich verteilt III/V das Netto günstiger für den Besserverdienenden.')
      )
    ),
    keyLearning('III/V verschiebt das monatliche Netto zugunsten des Partners mit dem höheren Gehalt.'),
    igHandle(),
  ]);

  // ─── SLIDE 6 — SO GEHT'S ──────────────────────────────────────────────────
  const slide6 = slide(C.bgDark, [
    topBar(),
    badge('SO GEHT\'S'),
    headline('Steuerklasse ändern — 3 Schritte', 64),
    subline('Frist: 31. Dezember 2026 für Wirkung ab Januar 2027'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '16px'
      }
    },
      // Step 1
      h('div', {
        style: {
          display: 'flex', alignItems: 'center', gap: '24px',
          backgroundColor: C.cardBg, borderRadius: '20px', padding: '24px 28px'
        }
      },
        h('div', {
          style: {
            display: 'flex', width: '64px', height: '64px', borderRadius: '18px',
            backgroundColor: C.green, alignItems: 'center', justifyContent: 'center',
            flexShrink: '0'
          }
        },
          h('span', {
            style: { fontSize: '32px', fontWeight: 800, color: '#fff', fontFamily: 'Outfit' }
          }, '01')
        ),
        h('div', {
          style: { display: 'flex', flexDirection: 'column', gap: '4px' }
        },
          h('span', {
            style: { fontSize: '28px', fontWeight: 700, color: C.text, fontFamily: 'Outfit' }
          }, 'ELSTER oder Finanzamt'),
          h('span', {
            style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' }
          }, 'elster.de aufrufen oder Formular abholen')
        )
      ),
      // Connector
      h('div', {
        style: { display: 'flex', justifyContent: 'flex-start', paddingLeft: '44px' }
      },
        h('div', {
          style: { width: '4px', height: '20px', backgroundColor: C.border, borderRadius: '2px' }
        })
      ),
      // Step 2
      h('div', {
        style: {
          display: 'flex', alignItems: 'center', gap: '24px',
          backgroundColor: C.cardBg, borderRadius: '20px', padding: '24px 28px'
        }
      },
        h('div', {
          style: {
            display: 'flex', width: '64px', height: '64px', borderRadius: '18px',
            backgroundColor: C.green, alignItems: 'center', justifyContent: 'center',
            flexShrink: '0'
          }
        },
          h('span', {
            style: { fontSize: '32px', fontWeight: 800, color: '#fff', fontFamily: 'Outfit' }
          }, '02')
        ),
        h('div', {
          style: { display: 'flex', flexDirection: 'column', gap: '4px' }
        },
          h('span', {
            style: { fontSize: '28px', fontWeight: 700, color: C.text, fontFamily: 'Outfit' }
          }, 'Formular ausfüllen'),
          h('span', {
            style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' }
          }, '"Antrag auf Steuerklassenwechsel" — beide Partner müssen unterschreiben')
        )
      ),
      // Connector
      h('div', {
        style: { display: 'flex', justifyContent: 'flex-start', paddingLeft: '44px' }
      },
        h('div', {
          style: { width: '4px', height: '20px', backgroundColor: C.border, borderRadius: '2px' }
        })
      ),
      // Step 3
      h('div', {
        style: {
          display: 'flex', alignItems: 'center', gap: '24px',
          backgroundColor: 'rgba(16,185,129,0.15)', borderRadius: '20px', padding: '24px 28px',
          borderLeft: `4px solid ${C.green}`
        }
      },
        h('div', {
          style: {
            display: 'flex', width: '64px', height: '64px', borderRadius: '18px',
            backgroundColor: C.green, alignItems: 'center', justifyContent: 'center',
            flexShrink: '0'
          }
        },
          h('span', {
            style: { fontSize: '32px', fontWeight: 800, color: '#fff', fontFamily: 'Outfit' }
          }, '03')
        ),
        h('div', {
          style: { display: 'flex', flexDirection: 'column', gap: '4px' }
        },
          h('span', {
            style: { fontSize: '28px', fontWeight: 700, color: C.green, fontFamily: 'Outfit' }
          }, 'Bis 31.12.2026 einreichen'),
          h('span', {
            style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' }
          }, 'Dann gilt die neue Steuerklasse ab 1. Januar 2027')
        )
      )
    ),
    keyLearning('Seit 2024 ist der Wechsel mehrmals im Jahr möglich — aber für den vollen Jahresvorteil jetzt handeln.'),
    igHandle(),
  ]);

  // ─── SLIDE 7 — KEY LEARNINGS ──────────────────────────────────────────────
  const slide7 = slide(C.bg, [
    topBar(),
    badge('DEINE TAKEAWAYS'),
    headline('4 Dinge die du jetzt weißt', 66),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', gap: '14px'
      }
    },
      ...[
        { num: '01', text: 'Kein Automatismus — der Wechsel muss aktiv beantragt werden', pct: 25 },
        { num: '02', text: 'III/V optimal bei großem Einkommensunterschied (über 50 %)', pct: 50 },
        { num: '03', text: 'IV/IV fairer bei ähnlichem Gehalt — kein Risiko bei Jahresausgleich', pct: 75 },
        { num: '04', text: 'Frist 31.12.2026 einhalten — für volles Jahr 2027 sparen', pct: 100 },
      ].map(l =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', gap: '10px',
            padding: '20px 24px', backgroundColor: C.cardBg, borderRadius: '18px'
          }
        },
          h('div', {
            style: { display: 'flex', alignItems: 'center', gap: '18px' }
          },
            h('span', {
              style: {
                fontSize: '36px', fontWeight: 800,
                color: l.pct === 100 ? C.green : C.text,
                minWidth: '54px', fontFamily: 'Outfit'
              }
            }, l.num),
            h('span', {
              style: {
                fontSize: '26px', fontWeight: 600, color: C.text,
                lineHeight: '1.3', fontFamily: 'Outfit'
              }
            }, l.text)
          ),
          h('div', {
            style: {
              display: 'flex', height: '5px', backgroundColor: C.border,
              borderRadius: '3px', overflow: 'hidden'
            }
          },
            h('div', {
              style: {
                display: 'flex', width: `${l.pct}%`, height: '5px',
                backgroundColor: l.pct === 100 ? C.green : C.text, borderRadius: '3px'
              }
            })
          )
        )
      )
    ),
    keyLearning('Einmal geprüft, 12 Monate profitieren — es dauert weniger als 15 Minuten.'),
    igHandle(),
  ]);

  // ─── SLIDE 8 — CTA ────────────────────────────────────────────────────────
  const slide8 = slide(C.bgDark, [
    topBar(),
    badge('DEINE NÄCHSTE AKTION'),
    h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', gap: '32px'
      }
    },
      h('span', {
        style: {
          fontSize: '58px', fontWeight: 800, color: C.text,
          lineHeight: '1.1', letterSpacing: '-1.5px', textAlign: 'center',
          fontFamily: 'Outfit'
        }
      }, 'Welche Steuerklasse habt ihr gerade?'),
      h('div', {
        style: {
          display: 'flex', width: '80px', height: '4px',
          backgroundColor: C.green, borderRadius: '2px'
        }
      }),
      h('span', {
        style: {
          fontSize: '30px', fontWeight: 500, color: C.textMuted,
          textAlign: 'center', lineHeight: '1.5', fontFamily: 'Outfit'
        }
      }, 'Schreibt in die Kommentare — III/V oder IV/IV? Wir helfen euch beim Wechsel.'),
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
          backgroundColor: C.cardBg, borderRadius: '20px', padding: '28px 40px'
        }
      },
        h('span', {
          style: {
            fontSize: '28px', fontWeight: 700, color: C.text,
            textAlign: 'center', fontFamily: 'Outfit'
          }
        }, 'Folge @benarofinanzen für mehr Tipps, die deinen Geldbeutel schonen'),
        h('span', {
          style: {
            fontSize: '24px', fontWeight: 500, color: C.textMuted,
            textAlign: 'center', fontFamily: 'Outfit'
          }
        }, 'Speichern nicht vergessen — damit du es noch vor dem 31.12. erledigst.')
      )
    ),
    h('div', {
      style: {
        display: 'flex', flexDirection: 'row', justifyContent: 'center',
        marginTop: '20px'
      }
    },
      h('img', {
        src: logoB64,
        width: 120,
        height: 120,
        style: { borderRadius: '16px', objectFit: 'cover' }
      })
    ),
    igHandle(),
  ]);

  // ─── GENERATE ALL SLIDES ──────────────────────────────────────────────────
  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(OUTPUT_DIR, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i + 1}/${slides.length} generiert: ${pngPath}`);
  }
  console.log('Alle Slides erfolgreich erstellt!');
}

main().catch(e => { console.error(e); process.exit(1); });

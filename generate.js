'use strict';
const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');

  const W = 1080, H = 1350;
  const TODAY = '2026-12-01';
  const OUTPUT_DIR = path.join(__dirname, 'output', `carousel_${TODAY}`, 'slides');

  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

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
        lineHeight: '1.4', marginBottom: '12px', fontFamily: 'Outfit'
      }
    }, text);
  }

  function keyLearning(text, accent) {
    const accentColor = accent || C.text;
    return h('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: '14px',
        backgroundColor: C.cardBg, borderRadius: '16px',
        padding: '22px 28px', marginTop: 'auto'
      }
    },
      h('div', { style: { display: 'flex', width: '6px', minHeight: '40px', backgroundColor: accentColor, borderRadius: '3px' } }),
      h('span', {
        style: {
          fontSize: '26px', fontWeight: 600, color: C.text,
          lineHeight: '1.4', fontFamily: 'Outfit'
        }
      }, text)
    );
  }

  function igHandle() {
    return h('div', { style: { display: 'flex', alignItems: 'center', marginTop: '14px' } },
      h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, '@benarofinanzen')
    );
  }

  function slideRoot(bg, children) {
    return h('div', {
      style: {
        display: 'flex', flexDirection: 'column',
        width: W, height: H, padding: '70px',
        backgroundColor: bg, fontFamily: 'Outfit'
      }
    }, ...children);
  }

  // ==================== SLIDE 1: HOOK ====================
  // "In 14 Tagen verlierst du Geld — ohne es zu wissen"

  const slide1 = slideRoot(C.bg, [
    topBar(),
    badge('ACHTUNG — DEZEMBER-FRIST'),
    headline('In 14 Tagen\nverfällt dein\nSteuervorteil', 70),
    subline('Anleger mit 2+ Depots schenken dem\nFinanzamt jedes Jahr bares Geld'),
    h('div', {
      style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '20px' }
    },
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '14px' } },
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            backgroundColor: 'rgba(239,68,68,0.15)', borderRadius: '20px', padding: '28px 0',
            border: '1px solid rgba(239,68,68,0.35)', flex: '1'
          }
        },
          h('span', { style: { fontSize: '90px', fontWeight: 800, color: C.red, lineHeight: '1.0', fontFamily: 'Outfit' } }, '15'),
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '3px', color: C.textMuted, fontFamily: 'Outfit' } }, 'DEZEMBER')
        ),
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            backgroundColor: C.cardBg, borderRadius: '20px', padding: '28px 0',
            border: '1px solid rgba(255,255,255,0.15)', flex: '1'
          }
        },
          h('span', { style: { fontSize: '90px', fontWeight: 800, color: C.text, lineHeight: '1.0', fontFamily: 'Outfit' } }, '14'),
          h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '3px', color: C.textMuted, fontFamily: 'Outfit' } }, 'TAGE NOCH')
        )
      ),
      h('div', {
        style: {
          display: 'flex', alignItems: 'center', gap: '16px',
          backgroundColor: 'rgba(239,68,68,0.10)', borderRadius: '16px',
          padding: '20px 28px', border: '1px solid rgba(239,68,68,0.3)'
        }
      },
        h('div', { style: { display: 'flex', width: '14px', height: '14px', borderRadius: '7px', backgroundColor: C.red, flexShrink: '0' } }),
        h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } },
          'Verlustbescheinigung bis 15. Dezember beantragen'
        )
      )
    ),
    keyLearning('Dieser eine Schritt kann dir mehrere Hundert Euro sparen.', C.red),
    igHandle(),
  ]);

  // ==================== SLIDE 2: STAT HERO ====================
  // Kapitalertragsteuer 26,375 %

  const slide2 = slideRoot(C.bgDark, [
    topBar(),
    badge('VERLUSTVERRECHNUNG'),
    headline('Was du dem\nFinanzamt\nschenkt', 60),
    subline('Kapitalertragsteuer in Deutschland'),
    h('div', {
      style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '24px' }
    },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          backgroundColor: C.cardBg, borderRadius: '28px', padding: '44px 60px', width: '100%'
        }
      },
        h('span', { style: { fontSize: '120px', fontWeight: 800, color: C.red, lineHeight: '1.0', fontFamily: 'Outfit' } }, '26,4%'),
        h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textMuted, letterSpacing: '1px', marginTop: '8px', fontFamily: 'Outfit' } }, 'KAPITALERTRAGSTEUER + SOLI')
      ),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '12px', width: '100%' } },
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', alignItems: 'center', flex: '1',
            backgroundColor: C.cardBg, borderRadius: '16px', padding: '20px 16px', gap: '6px'
          }
        },
          h('span', { style: { fontSize: '36px', fontWeight: 800, color: C.text, lineHeight: '1.0', fontFamily: 'Outfit' } }, '25,0%'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, textAlign: 'center', fontFamily: 'Outfit' } }, 'Kapitalertragsteuer')
        ),
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' } },
          h('span', { style: { fontSize: '36px', fontWeight: 800, color: C.textMuted, fontFamily: 'Outfit' } }, '+')
        ),
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', alignItems: 'center', flex: '1',
            backgroundColor: C.cardBg, borderRadius: '16px', padding: '20px 16px', gap: '6px'
          }
        },
          h('span', { style: { fontSize: '36px', fontWeight: 800, color: C.text, lineHeight: '1.0', fontFamily: 'Outfit' } }, '1,375%'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, textAlign: 'center', fontFamily: 'Outfit' } }, 'Solidaritätszuschlag')
        )
      )
    ),
    keyLearning('Jeder verrechenbare Verlusteuro spart dir 0,26 Euro an Steuern.'),
    igHandle(),
  ]);

  // ==================== SLIDE 3: PROBLEM — 2 Depots ====================
  // Kontrast: Ohne vs. Mit Verlustbescheinigung

  const slide3 = slideRoot(C.bg, [
    topBar(),
    badge('DAS PROBLEM'),
    headline('Du hast 2\nDepots? Dann\nverlierst du', 56),
    subline('Was passiert ohne Verlustbescheinigung'),
    h('div', {
      style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' }
    },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', gap: '10px',
          backgroundColor: 'rgba(239,68,68,0.10)', borderRadius: '20px',
          padding: '28px', border: '1px solid rgba(239,68,68,0.25)'
        }
      },
        h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.red, fontFamily: 'Outfit' } }, 'OHNE BESCHEINIGUNG'),
        h('div', { style: { display: 'flex', width: '100%', height: '2px', backgroundColor: 'rgba(239,68,68,0.3)' } }),
        h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } },
          'Depot A: 2.000 EUR Verluste\nDepot B: 3.000 EUR Gewinne'
        ),
        h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, lineHeight: '1.4', fontFamily: 'Outfit' } },
          'Ergebnis: Du zahlst 791 EUR Steuern\nauf die vollen 3.000 EUR Gewinn'
        ),
        h('span', { style: { fontSize: '26px', fontWeight: 700, color: C.red, fontFamily: 'Outfit' } }, 'Verluste werden ignoriert.')
      ),
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', gap: '10px',
          backgroundColor: 'rgba(16,185,129,0.10)', borderRadius: '20px',
          padding: '28px', border: '1px solid rgba(16,185,129,0.25)'
        }
      },
        h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.green, fontFamily: 'Outfit' } }, 'MIT VERLUSTBESCHEINIGUNG'),
        h('div', { style: { display: 'flex', width: '100%', height: '2px', backgroundColor: 'rgba(16,185,129,0.3)' } }),
        h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } },
          'Depot A: 2.000 EUR Verluste\nDepot B: 3.000 EUR Gewinne'
        ),
        h('span', { style: { fontSize: '24px', fontWeight: 500, color: C.textMuted, lineHeight: '1.4', fontFamily: 'Outfit' } },
          'Ergebnis: Steuern nur auf 1.000 EUR\nNettogewinn — 264 statt 791 EUR'
        ),
        h('span', { style: { fontSize: '26px', fontWeight: 700, color: C.green, fontFamily: 'Outfit' } }, '527 EUR gespart.')
      )
    ),
    keyLearning('Ohne Antrag bis 15. Dezember verfallen deine Verluste steuerlich.', C.red),
    igHandle(),
  ]);

  // ==================== SLIDE 4: ERKLÄRUNG ====================
  // Was ist die Verlustbescheinigung? 3 Fakten

  const slide4 = slideRoot(C.bgDark, [
    topBar(),
    badge('VERLUSTBESCHEINIGUNG'),
    headline('Was ist das\neigentlich?', 68),
    subline('3 Fakten die du kennen musst'),
    h('div', {
      style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' }
    },
      ...[
        { num: '01', text: 'Ein offizielles Dokument deiner Bank, das deine realisierten Verluste für das Steuerjahr bescheinigt', isLast: false },
        { num: '02', text: 'Du musst sie aktiv beantragen — sie kommt NICHT automatisch von deiner Bank', isLast: false },
        { num: '03', text: 'Die Frist ist jedes Jahr am 15. Dezember — danach ist kein Antrag mehr möglich', isLast: true },
      ].map(item =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'row', alignItems: 'flex-start',
            gap: '20px', backgroundColor: C.cardBg, borderRadius: '18px', padding: '24px 28px'
          }
        },
          h('span', { style: { fontSize: '44px', fontWeight: 800, color: item.isLast ? C.red : C.green, minWidth: '62px', lineHeight: '1.0', fontFamily: 'Outfit' } }, item.num),
          h('span', { style: { fontSize: '26px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4', fontFamily: 'Outfit' } }, item.text)
        )
      )
    ),
    keyLearning('Ohne Antrag verfallen Verluste im brokerübergreifenden Jahresvergleich.', C.red),
    igHandle(),
  ]);

  // ==================== SLIDE 5: WIE ES FUNKTIONIERT ====================
  // Flow: Verluste -> Bescheinigung -> Steuererklärung -> Erstattung

  const steps5 = [
    { step: '1', label: 'Verluste realisiert bei Depot A', sub: 'ETF-Verkauf mit Verlust im Jahr 2026', isLast: false },
    { step: '2', label: 'Verlustbescheinigung beantragen', sub: 'Bei Depot A bis 15. Dezember schriftlich anfragen', isLast: false },
    { step: '3', label: 'Steuererklärung einreichen', sub: 'Anlage KAP mit der Bescheinigung beilegen', isLast: false },
    { step: '4', label: 'Steuererstattung erhalten', sub: 'Finanzamt verrechnet Verluste mit Gewinnen bei Depot B', isLast: true },
  ];

  const slide5 = slideRoot(C.bg, [
    topBar(),
    badge('SO FUNKTIONIERTS'),
    headline('Dein Weg zur\nSteuererstattung', 60),
    h('div', {
      style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '8px' }
    },
      ...steps5.map((item) =>
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '0' } },
          h('div', {
            style: {
              display: 'flex', flexDirection: 'row', alignItems: 'center',
              gap: '20px',
              backgroundColor: item.isLast ? 'rgba(16,185,129,0.12)' : C.cardBg,
              borderRadius: '16px', padding: '18px 24px',
              border: item.isLast ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(255,255,255,0.08)'
            }
          },
            h('div', {
              style: {
                display: 'flex', width: '44px', height: '44px', borderRadius: '12px',
                backgroundColor: item.isLast ? C.green : 'rgba(255,255,255,0.15)',
                alignItems: 'center', justifyContent: 'center', flexShrink: '0'
              }
            },
              h('span', { style: { fontSize: '22px', fontWeight: 800, color: '#FFFFFF', fontFamily: 'Outfit' } }, item.step)
            ),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: '2px' } },
              h('span', { style: { fontSize: '26px', fontWeight: 700, color: item.isLast ? C.green : C.text, lineHeight: '1.2', fontFamily: 'Outfit' } }, item.label),
              h('span', { style: { fontSize: '21px', fontWeight: 500, color: C.textMuted, lineHeight: '1.3', fontFamily: 'Outfit' } }, item.sub)
            )
          ),
          !item.isLast
            ? h('div', { style: { display: 'flex', paddingLeft: '32px', paddingTop: '2px', paddingBottom: '2px' } },
                h('div', { style: { display: 'flex', width: '3px', height: '14px', backgroundColor: C.border, borderRadius: '2px' } })
              )
            : undefined
        )
      )
    ),
    keyLearning('Schritt 1 und 2 müssen bis 15. Dezember erledigt sein.', C.red),
    igHandle(),
  ]);

  // ==================== SLIDE 6: RECHENBEISPIEL ====================

  const slide6 = slideRoot(C.bgDark, [
    topBar(),
    badge('RECHENBEISPIEL'),
    headline('So viel holst\ndu dir zurück', 66),
    subline('Anleger mit 2 Depots — Jahr 2026'),
    h('div', {
      style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' }
    },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', gap: '12px',
          backgroundColor: C.cardBg, borderRadius: '20px', padding: '24px 28px'
        }
      },
        h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.textMuted, fontFamily: 'Outfit' } }, 'AUSGANGSSITUATION'),
        h('div', { style: { display: 'flex', flexDirection: 'row', gap: '12px' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', flex: '1', gap: '4px', backgroundColor: 'rgba(239,68,68,0.08)', borderRadius: '12px', padding: '14px' } },
            h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' } }, 'Depot A'),
            h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.red, fontFamily: 'Outfit' } }, '-2.000 EUR'),
            h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'Verluste')
          ),
          h('div', { style: { display: 'flex', alignItems: 'center', padding: '0 4px' } },
            h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.textMuted, fontFamily: 'Outfit' } }, '+')
          ),
          h('div', { style: { display: 'flex', flexDirection: 'column', flex: '1', gap: '4px', backgroundColor: 'rgba(16,185,129,0.08)', borderRadius: '12px', padding: '14px' } },
            h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.textSoft, fontFamily: 'Outfit' } }, 'Depot B'),
            h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, '+3.000 EUR'),
            h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, fontFamily: 'Outfit' } }, 'Gewinne')
          )
        )
      ),
      h('div', { style: { display: 'flex', flexDirection: 'row', gap: '12px' } },
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', flex: '1', gap: '8px',
            backgroundColor: 'rgba(239,68,68,0.10)', borderRadius: '18px', padding: '20px',
            border: '1px solid rgba(239,68,68,0.2)'
          }
        },
          h('span', { style: { fontSize: '18px', fontWeight: 700, letterSpacing: '2px', color: C.red, fontFamily: 'Outfit' } }, 'OHNE ANTRAG'),
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.text, fontFamily: 'Outfit' } }, '791 EUR'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, lineHeight: '1.3', fontFamily: 'Outfit' } }, 'Steuern auf 3.000 EUR Gewinn')
        ),
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', flex: '1', gap: '8px',
            backgroundColor: 'rgba(16,185,129,0.10)', borderRadius: '18px', padding: '20px',
            border: '1px solid rgba(16,185,129,0.2)'
          }
        },
          h('span', { style: { fontSize: '18px', fontWeight: 700, letterSpacing: '2px', color: C.green, fontFamily: 'Outfit' } }, 'MIT ANTRAG'),
          h('span', { style: { fontSize: '30px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, '264 EUR'),
          h('span', { style: { fontSize: '20px', fontWeight: 500, color: C.textMuted, lineHeight: '1.3', fontFamily: 'Outfit' } }, 'Steuern nur auf 1.000 EUR')
        )
      ),
      h('div', {
        style: {
          display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
          gap: '16px', backgroundColor: 'rgba(16,185,129,0.12)', borderRadius: '16px',
          padding: '20px 28px', border: '1px solid rgba(16,185,129,0.25)'
        }
      },
        h('span', { style: { fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.green, fontFamily: 'Outfit' } }, 'ERSPARNIS:'),
        h('span', { style: { fontSize: '44px', fontWeight: 800, color: C.green, fontFamily: 'Outfit' } }, '527 EUR')
      )
    ),
    keyLearning('Eine kurze E-Mail an deinen Broker reicht — in 2 Minuten erledigt.'),
    igHandle(),
  ]);

  // ==================== SLIDE 7: 3 SCHRITTE ====================

  const slide7 = slideRoot(C.bg, [
    topBar(),
    badge('JETZT HANDELN'),
    headline('3 Schritte bis\nzum 15. Dez.', 68),
    subline('Dein Aktionsplan für heute'),
    h('div', {
      style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' }
    },
      ...[
        { num: '01', text: 'Prüfen: Habe ich in 2026 Verluste bei einem Depot und Gewinne bei einem anderen?', pct: 33, isDone: false },
        { num: '02', text: 'Beantragen: E-Mail oder Formular an Broker bis 15. Dezember — Verlustbescheinigung anfordern', pct: 66, isDone: false },
        { num: '03', text: 'Einreichen: Bescheinigung zur Steuererklärung beilegen (Anlage KAP)', pct: 100, isDone: true },
      ].map(item =>
        h('div', {
          style: {
            display: 'flex', flexDirection: 'column', gap: '10px',
            padding: '22px 28px', backgroundColor: C.cardBg, borderRadius: '18px'
          }
        },
          h('div', { style: { display: 'flex', alignItems: 'flex-start', gap: '18px' } },
            h('span', { style: { fontSize: '44px', fontWeight: 800, color: item.isDone ? C.green : C.text, minWidth: '62px', lineHeight: '1.0', fontFamily: 'Outfit' } }, item.num),
            h('span', { style: { fontSize: '24px', fontWeight: 600, color: C.text, lineHeight: '1.3', fontFamily: 'Outfit' } }, item.text)
          ),
          h('div', { style: { display: 'flex', height: '6px', backgroundColor: C.border, borderRadius: '3px', overflow: 'hidden' } },
            h('div', { style: { display: 'flex', width: `${item.pct}%`, height: '6px', backgroundColor: item.isDone ? C.green : C.text, borderRadius: '3px' } })
          )
        )
      )
    ),
    keyLearning('Frist: 15. Dezember 2026 — nach diesem Tag ist kein Antrag mehr möglich.', C.red),
    igHandle(),
  ]);

  // ==================== SLIDE 8: CTA ====================

  const slide8 = slideRoot(C.bgDark, [
    topBar(),
    badge('DEINE FRAGE'),
    h('div', {
      style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '32px' }
    },
      h('span', {
        style: {
          fontSize: '56px', fontWeight: 800, color: C.text,
          lineHeight: '1.1', letterSpacing: '-1px', textAlign: 'center',
          fontFamily: 'Outfit'
        }
      }, 'Hast du mehrere\nDepots bei\nverschiedenen\nBrokern?'),
      h('div', {
        style: { display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center', width: '100%' }
      },
        h('span', { style: { fontSize: '30px', fontWeight: 600, color: C.textSoft, textAlign: 'center', lineHeight: '1.4', fontFamily: 'Outfit' } },
          'Schreib uns — wir helfen dir,\nden Antrag rechtzeitig zu stellen.'
        ),
        h('div', {
          style: {
            display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px',
            backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '14px', padding: '16px 28px'
          }
        },
          h('span', { style: { fontSize: '28px', fontWeight: 500, color: C.textMuted, textAlign: 'center', fontFamily: 'Outfit' } }, 'Speichern nicht vergessen!')
        )
      )
    ),
    keyLearning('Frist: 15. Dezember 2026 — in wenigen Klicks erledigt.', C.red),
    igHandle(),
  ]);

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(OUTPUT_DIR, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i + 1}/${slides.length} done`);
  }
  console.log('All slides generated!');
}

main().catch(e => { console.error(e); process.exit(1); });

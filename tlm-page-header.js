(() => {
  const pages = {
    'Magic Fraction Bakery.html': {
      grade: '4–6',
      subject: 'math',
      pageHeader: 'body > header',
      stage: {
        className: 'bakery',
        root: 'main',
        top: ['body > header'],
        belowChildren: [{ parent: '#workbenchSection', index: 1 }]
      },
      guide: {
        hi: 'ऑर्डर के अनुसार सही भिन्न के टुकड़े चुनें और केक तैयार करें।',
        en: 'Choose the fraction pieces that match the order and prepare the cake.'
      }
    },
    'optics_lab.html': {
      grade: '6–8',
      subject: 'science',
      stage: {
        className: 'optics',
        root: '.scene-card',
        top: ['body > header'],
        below: ['.below', '.footer']
      },
      guide: {
        hi: 'प्रकाश स्रोत, दर्पण या लेंस बदलें और किरणों का रास्ता देखें।',
        en: 'Change the light source, mirror or lens and observe the ray path.'
      }
    },
    'pachan-tantra-3.html': {
      grade: '5–8',
      subject: 'science',
      stage: {
        className: 'digestion',
        root: 'main',
        top: ['body > header']
      },
      guide: {
        hi: 'खेल शुरू करें, हर अंग का काम करें और आगे बढ़ने के लिए सवालों के जवाब दें।',
        en: 'Start the journey, complete each organ activity and answer questions to continue.'
      }
    },
    'जादुई_गिनतारा_प्राथमिक_स्थानीय_मान_डिजिटल_टीएलएम.html': {
      grade: '1–5',
      subject: 'math',
      pageHeader: 'body > header',
      stage: {
        className: 'abacus',
        root: 'main',
        top: ['body > header'],
        below: ['main > details'],
        belowChildren: [{ parent: 'main', index: 2 }]
      },
      guide: {
        hi: 'मोती खिसकाकर संख्या बनाएँ और स्थान-मूल्य का अभ्यास करें।',
        en: 'Move the beads to make numbers and practise place value.'
      }
    },
    'ORBITA_Solar_System_FINAL-1.html': {
      grade: '3–8',
      subject: 'science',
      pageHeader: 'header.topbar',
      stage: {
        className: 'orbita',
        root: 'body',
        fullBody: true,
        top: ['header.topbar'],
        fullscreenTop: ['header.topbar'],
        fullscreenPlacement: '.topbar .actions'
      },
      guide: {
        hi: 'ग्रह चुनें, उसकी कक्षा देखें और मिशन या गति नियंत्रण आज़माएँ।',
        en: 'Select a planet, explore its orbit and try the mission or speed controls.'
      }
    },
    'circuit_lab.html': {
      grade: '5–8',
      subject: 'science',
      stage: {
        className: 'circuit',
        root: '.wrap',
        below: ['.wrap > main > aside', '.quiz-section']
      },
      guide: {
        hi: 'बैटरी, तार और बल्ब के टर्मिनल जोड़ें; फिर स्विच चलाकर परिपथ जाँचें।',
        en: 'Connect the battery, wires and bulb terminals, then use the switch to test the circuit.'
      }
    },
    'water_cycle.html': {
      grade: '4–6',
      subject: 'science',
      pageHeader: 'body > header',
      stage: {
        className: 'water',
        root: 'main',
        top: ['body > header'],
        below: [
          '#sceneHint',
          'main > section.mt-5',
          '#quizSection',
          'main > footer',
          'main aside > section:nth-child(2)',
          'main aside > section:nth-child(3)'
        ]
      },
      guide: {
        hi: 'जल चक्र के चरण चुनें, एनिमेशन देखें और अंत में क्विज़ हल करें।',
        en: 'Explore the water-cycle stages, watch the animation and finish the quiz.'
      }
    },
    'cylinder-tlm.html': {
      grade: '8',
      subject: 'math',
      pageHeader: '.container > header',
      stage: {
        className: 'cylinder',
        root: '.container',
        top: ['.container > header'],
        below: [
          '.quiz-card',
          '.creator-footer',
          '.main-grid > .card:first-child .legend',
          '.main-grid > .card:first-child .concept-note',
          '.main-grid > .card:nth-child(2) > .formula-box'
        ]
      },
      guide: {
        hi: 'बेलन के माप बदलें, जाल खोलें और सूत्रों को क्विज़ में आज़माएँ।',
        en: 'Adjust the cylinder, unfold its net and try the formulas in the quiz.'
      }
    },
    'Mind_reading.html': {
      grade: '4–8',
      subject: 'math',
      stage: {
        className: 'mind',
        root: '.container',
        top: ['body > header'],
        below: ['body > footer']
      },
      guide: {
        hi: 'मन में 1 से 63 तक की संख्या सोचें और हर कार्ड पर हाँ या नहीं चुनें।',
        en: 'Think of a number from 1 to 63 and answer yes or no for each card.'
      }
    },
    'square_and_cube_tlm.html': {
      grade: '4–8',
      subject: 'math',
      stage: {
        className: 'square',
        root: '.workspace',
        top: ['body > header', '.controls-panel'],
        below: ['.quiz-card', 'body > footer']
      },
      guide: {
        hi: 'वर्ग और घन के मॉडल देखें, उनके हिस्से बदलें और क्विज़ आज़माएँ।',
        en: 'Explore the square and cube models, manipulate their parts and try the quiz.'
      }
    },
    'Photosynthesis_lab.html': {
      grade: '4–8',
      subject: 'science',
      pageHeader: 'body > header',
      stage: {
        className: 'photosynthesis',
        root: 'main',
        top: ['body > header'],
        below: ['body > footer'],
        belowAnchors: ['#kitchenCardTitle'],
        belowChildren: [{ parent: 'main > div:first-child', index: 1 }]
      },
      guide: {
        hi: 'धूप, पानी और CO₂ के नियंत्रण बदलें और पौधे में होने वाले बदलाव देखें।',
        en: 'Adjust sunlight, water and CO₂ controls and observe what changes in the plant.'
      }
    },
    'indian_judiciary.html': {
      grade: '6–10',
      subject: 'social',
      pageHeader: 'body > header',
      stage: {
        className: 'judiciary',
        root: 'main',
        top: ['body > header'],
        belowAfter: 2,
        belowChildren: [{ parent: 'main > div:nth-child(2)', index: 1 }]
      },
      guide: {
        hi: 'अदालतों के स्तर देखें, केस की अपील यात्रा चलाएँ और जज क्विज़ हल करें।',
        en: 'Explore court levels, follow a case appeal and try the judge quiz.'
      }
    },
    'plant_cell.html': {
      grade: '6–9',
      subject: 'science',
      pageHeader: 'body > header',
      stage: {
        className: 'plant-cell',
        root: 'main',
        top: ['body > header'],
        below: ['main > section', '#organelle-card', '#micro-structure-panel']
      },
      guide: {
        hi: 'कोशिका के किसी अंग को चुनें, उसका काम जानें या पहचान वाला खेल खेलें।',
        en: 'Select a cell organelle to learn its role, or play the identification game.'
      }
    }
  };

  const fileName = decodeURIComponent(location.pathname.split('/').pop() || '');
  const page = pages[fileName];
  if (!page || document.getElementById('tlm-global-header')) return;

  const nativeLanguageControls = Array.from(document.querySelectorAll(
    '#languageToggle, #langBtn, #lang-btn, #lg, #langHiBtn, #langEnBtn'
  ));
  if (!nativeLanguageControls.length) {
    console.error(`Missing page language control on ${fileName}`);
    return;
  }

  const pageHeader = page.pageHeader ? document.querySelector(page.pageHeader) : null;
  if (page.pageHeader && !pageHeader) {
    console.error(`Missing branded page header on ${fileName}`);
    return;
  }

  const style = document.createElement('style');
  style.textContent = `
    #tlm-page-controls {
      box-sizing: border-box;
      width: 100%;
      padding: 8px clamp(12px, 3vw, 28px);
      color: inherit !important;
      font: 500 14px/1.4 system-ui, sans-serif;
    }
    #tlm-page-controls *,
    #tlm-page-controls *::before,
    #tlm-page-controls *::after { box-sizing: border-box; }
    #tlm-page-controls .tlm-header-row {
      display: flex;
      align-items: center;
      gap: 8px;
      max-width: 1280px;
      margin: 0 auto;
      flex-wrap: wrap;
    }
    #tlm-page-controls .tlm-header-home,
    #tlm-page-controls .tlm-header-language,
    #tlm-page-controls .tlm-header-guide {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 36px;
      padding: 7px 11px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      color: inherit;
      background: transparent;
      font: 700 13px/1.2 system-ui, sans-serif;
      text-decoration: none;
      white-space: nowrap;
    }
    #tlm-page-controls .tlm-header-home,
    #tlm-page-controls .tlm-header-language,
    #tlm-page-controls .tlm-header-guide { border-radius: 8px; }
    #tlm-page-controls .tlm-header-language,
    #tlm-page-controls .tlm-header-guide { cursor: pointer; }
    #tlm-page-controls .tlm-header-home:hover,
    #tlm-page-controls .tlm-header-language:hover,
    #tlm-page-controls .tlm-header-guide:hover { background: rgba(127, 127, 127, .12); }
    #tlm-page-controls .tlm-header-home:focus-visible,
    #tlm-page-controls .tlm-header-language:focus-visible,
    #tlm-page-controls .tlm-header-guide:focus-visible { outline: 3px solid #38bdf8; outline-offset: 2px; }
    #tlm-page-controls .tlm-header-meta {
      display: flex;
      align-items: center;
      gap: 7px;
      flex: 1 1 180px;
      flex-wrap: wrap;
    }
    #tlm-page-controls .tlm-header-badge {
      color: inherit;
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
    }
    #tlm-page-controls .tlm-header-actions { display: flex; gap: 8px; flex-wrap: wrap; }
    #tlm-page-controls .tlm-header-guide-text {
      max-width: 1280px;
      margin: 8px auto 0;
      padding: 8px 0;
      color: inherit;
    }
    #tlm-page-controls .tlm-header-guide-text[hidden] { display: none !important; }
    .tlm-activity-stage {
      display: grid;
      grid-template-rows: auto minmax(0, 1fr) auto;
      gap: clamp(4px, .8dvh, 10px);
      width: 100%;
      height: 100vh;
      height: 100dvh;
      max-height: 100vh;
      max-height: 100dvh;
      min-height: 0;
      padding: clamp(4px, .8vw, 10px);
      box-sizing: border-box;
      overflow: hidden;
    }
    .tlm-activity-stage *,
    .tlm-activity-stage *::before,
    .tlm-activity-stage *::after { box-sizing: border-box; }
    .tlm-activity-stage.tlm-stage-fullscreen-mode:not(.tlm-stage-fullscreen-keep-top) {
      grid-template-rows: minmax(0, 1fr) auto;
    }
    .tlm-activity-stage.tlm-stage-fullscreen-mode:not(.tlm-stage-fullscreen-keep-top) .activity-stage-top {
      display: none;
    }
    .tlm-activity-stage.tlm-stage-fullscreen-mode.tlm-stage-fullscreen-keep-top {
      grid-template-rows: auto minmax(0, 1fr) auto;
    }
    .tlm-activity-stage.tlm-stage-fullscreen-fallback {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: inherit;
    }
    .tlm-activity-stage.tlm-stage-fullscreen-mode.tlm-stage-fullscreen-keep-top .activity-stage-top > :not(.activity-stage-essential-top) {
      display: none;
    }
    .activity-stage-top {
      min-width: 0;
      min-height: 0;
      max-height: 34dvh;
      overflow-y: auto;
      overscroll-behavior: contain;
    }
    .activity-stage-top .tlm-plain-page-header > div {
      display: flex !important;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: clamp(4px, .7vw, 10px);
    }
    .activity-stage-board {
      display: grid;
      grid-template-rows: minmax(0, 1fr);
      min-width: 0;
      min-height: 0;
    }
    .activity-stage-content {
      width: 100% !important;
      max-width: none !important;
      height: 100% !important;
      max-height: 100% !important;
      min-height: 0 !important;
      margin: 0 auto !important;
      box-sizing: border-box !important;
    }
    .activity-stage-bottom {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      min-height: 44px;
    }
    .activity-stage-fullscreen {
      min-width: 44px;
      min-height: 44px;
      padding: 8px 14px;
      border: 1px solid #94a3b8;
      border-radius: 10px;
      color: #0f172a;
      background: #fff;
      font: 700 14px/1.2 system-ui, sans-serif;
      cursor: pointer;
      touch-action: manipulation;
    }
    .activity-stage-fullscreen:focus-visible { outline: 3px solid #38bdf8; outline-offset: 2px; }
    .activity-below { width: min(calc(100% - 24px), 1280px); margin: 0 auto; }
    .activity-below > * { box-sizing: border-box; }
    .tlm-stage-bakery .activity-stage-content { display: grid !important; grid-template-rows: auto minmax(0, 1fr); align-items: stretch !important; gap: clamp(4px, .7dvh, 10px); padding: clamp(4px, .7vw, 12px) !important; }
    .tlm-stage-bakery .activity-stage-top .tlm-plain-page-header .leading-tight,
    .tlm-stage-bakery .activity-stage-top .tlm-plain-page-header .animate-wiggle { display: none !important; }
    .tlm-stage-bakery #customerCounterSection { min-height: 0; flex-direction: row !important; align-items: center !important; gap: 6px !important; padding: clamp(5px, .8vw, 14px) !important; }
    .tlm-stage-bakery #customerCounterSection > div:first-child { min-width: 0; gap: 6px; }
    .tlm-stage-bakery #customerAvatar { width: clamp(36px, 7dvh, 52px); height: clamp(36px, 7dvh, 52px); font-size: clamp(1.3rem, 3dvh, 2rem); }
    .tlm-stage-bakery #customerTag,
    .tlm-stage-bakery #customerHint { display: none !important; }
    .tlm-stage-bakery #customerSpeech { font-size: clamp(.65rem, 1.5vw, .9rem); }
    .tlm-stage-bakery #workbenchSection { min-height: 0; grid-template-columns: minmax(0, 1fr) !important; gap: 0; }
    .tlm-stage-bakery #workbenchSection > div:first-child { min-height: 0; display: grid; grid-template-rows: auto auto minmax(0, 1fr) auto auto; align-content: stretch; padding: clamp(5px, .8vw, 14px) !important; }
    .tlm-stage-bakery #workbenchSection > div:first-child > .relative.w-full.aspect-square { width: min(100%, 21dvh) !important; max-width: 21dvh !important; max-height: 21dvh; min-height: 0; margin: 0 auto !important; }
    .tlm-stage-bakery #workbenchSection > div:first-child > #cutterContainer { padding: clamp(4px, .7vw, 12px) !important; margin-top: 4px; }
    .tlm-stage-bakery #cutterButtonsRow { grid-template-columns: repeat(7, minmax(0, 1fr)) !important; gap: 2px !important; }
    .tlm-stage-bakery #cutterButtonsRow button { padding: 2px !important; font-size: clamp(.48rem, 1vw, .66rem); }
    .tlm-stage-optics .activity-stage-content { display: grid !important; grid-template-rows: auto minmax(0, 1fr) auto auto; }
    .tlm-stage-optics .scene-wrap { min-height: 0; display: grid; place-items: center; }
    .tlm-stage-optics .scene-wrap svg { width: 100%; height: 100%; max-height: 100%; min-height: 0; }
    .tlm-stage-optics .controls { grid-template-columns: repeat(4, minmax(0, 1fr)); padding: clamp(6px, 1vw, 12px); }
    .tlm-stage-optics .range-row { padding: 0 clamp(6px, 1vw, 12px) clamp(6px, 1vw, 12px); }
    .tlm-stage-digestion .activity-stage-content { display: grid !important; grid-template-columns: minmax(120px, .8fr) minmax(0, 1.2fr); gap: clamp(6px, 1vw, 14px); }
    .tlm-stage-digestion .fig { min-height: 0; display: grid; place-items: center; }
    .tlm-stage-digestion .fig svg { width: 100%; max-height: 100%; }
    .tlm-stage-digestion .panel { min-height: 0; max-height: 100%; overflow: auto; padding: clamp(8px, 1vw, 18px); }
    .tlm-stage-digestion .fig { position: static; top: auto; z-index: auto; max-width: 100%; margin: 0; padding: 4px; }
    .tlm-stage-digestion .panel { padding: clamp(6px, 1vw, 12px); border-radius: 14px; font-size: clamp(.65rem, 1.3vw, .9rem); }
    .tlm-stage-digestion .panel h2 { font-size: clamp(.85rem, 2vw, 1.2rem); line-height: 1.15; }
    .tlm-stage-digestion .panel p { margin: 4px 0 7px; line-height: 1.3; }
    .tlm-stage-digestion .panel .b { min-height: 44px; padding: 6px 10px; font-size: clamp(.65rem, 1.2vw, .9rem); }
    .tlm-stage-abacus .activity-stage-content { display: grid !important; grid-template-rows: auto minmax(0, 1fr) auto; gap: clamp(4px, .8dvh, 10px); }
    .tlm-stage-abacus .activity-stage-content > section:first-of-type { grid-row: 2; }
    .tlm-stage-abacus .activity-stage-content > section:nth-of-type(2) { grid-row: 3; }
    .tlm-stage-abacus .activity-stage-content > section:first-of-type { min-height: 0; padding: clamp(6px, 1vw, 16px) !important; }
    .tlm-stage-abacus .h-64 { height: clamp(112px, 21dvh, 230px) !important; }
    .tlm-stage-abacus .h-72 { height: clamp(112px, 21dvh, 230px) !important; }
    .tlm-stage-abacus .activity-stage-content > section:nth-of-type(2) { min-height: 0; padding: clamp(6px, 1vw, 12px) !important; }
    .tlm-stage-orbita { padding: 0; gap: 0; }
    .tlm-stage-orbita .activity-stage-board { min-height: 0; }
    .tlm-stage-orbita .activity-stage-bottom { display: none; }
    .tlm-stage-orbita .topbar { position: static; }
    .tlm-stage-orbita .activity-stage-fullscreen { background: rgba(255,255,255,.1); color: var(--text); border-color: var(--line); }
    .tlm-stage-circuit .wrap { height: 100%; display: grid; grid-template-rows: auto auto minmax(0, 1fr); gap: 4px; }
    .tlm-stage-circuit #tlm-page-controls { color: #f1f5f9 !important; }
    .tlm-stage-circuit #tlm-page-controls .tlm-header-home,
    .tlm-stage-circuit #tlm-page-controls .tlm-header-language,
    .tlm-stage-circuit #tlm-page-controls .tlm-header-guide { color: #f1f5f9; border-color: #64748b; background: #1e293b; }
    .tlm-stage-circuit .wrap > main { min-height: 0; display: grid; grid-template-columns: 1fr; padding: 0 !important; }
    .tlm-stage-circuit .wrap > main > section { min-width: 0; min-height: 0; display: grid; grid-template-rows: auto minmax(0, 1fr); }
    .tlm-stage-circuit #circuit { width: 100%; height: 100%; max-height: 100%; min-height: 0; }
    .tlm-stage-water .activity-stage-content { display: grid !important; grid-template-rows: minmax(0, 1fr); padding: 0 !important; }
    .tlm-stage-water .activity-stage-content > .grid:first-child { height: 100%; min-height: 0; grid-template-columns: minmax(0, 1.65fr) minmax(120px, 1fr) !important; gap: clamp(4px, .8vw, 12px) !important; }
    .tlm-stage-water .activity-stage-top > header > p { display: none; }
    .tlm-stage-water .scene { min-height: 0; height: clamp(170px, 34dvh, 360px); }
    .tlm-stage-water #steps button { min-height: 44px; padding: clamp(4px, .6vw, 8px) !important; font-size: clamp(.62rem, 1.1vw, .78rem); line-height: 1.1; }
    .tlm-stage-water .activity-stage-content > .grid:first-child aside > section > h2 { font-size: clamp(.8rem, 1.5vw, 1rem); line-height: 1.1; }
    .tlm-stage-cylinder .activity-stage-content { display: grid !important; grid-template-rows: auto minmax(0, 1fr); gap: clamp(4px, .8dvh, 12px); padding: 0 !important; }
    .tlm-stage-cylinder .type-selector { min-height: 0; margin-bottom: 0; gap: 5px; }
    .tlm-stage-cylinder .type-btn { min-width: 0; padding: clamp(4px, .7vw, 10px); font-size: clamp(.62rem, 1vw, .92rem); }
    .tlm-stage-cylinder .activity-stage-top .tlm-plain-page-header { padding: 4px 8px !important; margin: 0 !important; }
    .tlm-stage-cylinder .activity-stage-top .tlm-plain-page-header h1 { font-size: clamp(.85rem, 2.5vw, 1.15rem) !important; line-height: 1.15; }
    .tlm-stage-cylinder .activity-stage-top .tlm-plain-page-header p { display: none; }
    .tlm-stage-cylinder .main-grid { height: 100%; min-height: 0; align-items: stretch !important; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) !important; gap: clamp(4px, .8vw, 12px); }
    .tlm-stage-cylinder .main-grid > .card { min-height: 0; padding: clamp(5px, .8vw, 14px); }
    .tlm-stage-cylinder .canvas-wrapper { min-height: 0; height: min(30dvh, 220px); }
    .tlm-stage-cylinder #tlmCanvas { width: 100%; height: 100%; }
    .tlm-stage-cylinder .btn-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; margin-bottom: 5px; }
    .tlm-stage-cylinder .action-btn { padding: 4px; font-size: clamp(.52rem, 1vw, .72rem); line-height: 1.1; }
    .tlm-stage-cylinder .control-group { padding: 6px; margin-bottom: 5px; }
    .tlm-stage-cylinder .control-header { font-size: clamp(.56rem, 1vw, .74rem); line-height: 1.15; }
    .tlm-stage-cylinder .main-grid > .card:nth-child(2) { overflow: visible; }
    .tlm-stage-mind .container { min-height: 0; height: 100%; display: flex; flex-direction: column; justify-content: center; }
    .tlm-stage-mind .screen.active { min-height: 0; max-height: 100%; }
    .tlm-stage-mind .number-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); }
    .tlm-stage-square .workspace { min-height: 0; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(4px, .8vw, 14px); }
    .tlm-stage-square .workspace > .card { min-height: 0; padding: clamp(5px, .8vw, 14px); }
    .tlm-stage-square .viewport-2d, .tlm-stage-square .viewport-3d { min-height: 0; height: min(38dvh, 100%); }
    .tlm-stage-photosynthesis .activity-stage-content { display: grid !important; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); align-items: stretch !important; gap: clamp(4px, .8vw, 14px); }
    .tlm-stage-photosynthesis .activity-stage-content > div { min-width: 0; min-height: 0; }
    .tlm-stage-photosynthesis .activity-stage-content > div { grid-column: auto / span 1 !important; }
    .tlm-stage-photosynthesis #appSubtitle { display: none; }
    .tlm-stage-photosynthesis #appTitle { font-size: clamp(.85rem, 2.4vw, 1.2rem); }
    .tlm-stage-photosynthesis #skyBackground { height: clamp(160px, 32dvh, 250px) !important; }
    .tlm-stage-photosynthesis .activity-stage-content > div:first-child {
      display: grid;
      grid-template-rows: minmax(0, 1fr) auto;
      padding: clamp(4px, .6vw, 10px) !important;
    }
    .tlm-stage-photosynthesis .activity-stage-content > div:nth-child(2) > div:first-child {
      min-height: 0;
      padding: clamp(4px, .6vw, 10px) !important;
    }
    .tlm-stage-photosynthesis #labControlsTitle { margin-bottom: 4px !important; font-size: clamp(.8rem, 1.8vw, 1.1rem); line-height: 1.15; }
    .tlm-stage-photosynthesis .activity-stage-content > div:nth-child(2) .space-y-4 {
      display: grid;
      gap: 4px !important;
    }
    .tlm-stage-photosynthesis .activity-stage-content > div:nth-child(2) .space-y-4 > * {
      margin-top: 0 !important;
      margin-bottom: 0 !important;
      padding: clamp(4px, .6vw, 9px) !important;
    }
    .tlm-stage-photosynthesis #waterStatusSub,
    .tlm-stage-photosynthesis #co2StatusSub,
    .tlm-stage-photosynthesis #chloroDesc,
    .tlm-stage-photosynthesis #sunLevelDark,
    .tlm-stage-photosynthesis #sunLevelMed { display: none; }
    .tlm-stage-photosynthesis .activity-stage-content > div:nth-child(2) label,
    .tlm-stage-photosynthesis .activity-stage-content > div:nth-child(2) .text-sm { font-size: clamp(.62rem, 1.2vw, .82rem); }
    .tlm-stage-photosynthesis .activity-stage-content { padding: clamp(4px, .8vw, 12px) !important; }
    .tlm-stage-judiciary .activity-stage-content { display: grid !important; grid-template-rows: auto minmax(0, 1fr); gap: clamp(4px, .8dvh, 12px); padding: clamp(4px, .8vw, 12px) !important; }
    .tlm-stage-judiciary .activity-stage-content > * { margin-top: 0 !important; margin-bottom: 0 !important; }
    .tlm-stage-judiciary .activity-stage-content > div:nth-child(2) { min-height: 0; grid-template-columns: 1fr !important; }
    .tlm-stage-judiciary .pyramid-tier { min-height: clamp(48px, 8dvh, 70px) !important; padding: clamp(4px, .7vw, 12px) !important; }
    .tlm-stage-plant-cell .activity-stage-content { display: grid !important; grid-template-rows: auto auto minmax(0, 1fr); gap: clamp(4px, .8dvh, 12px); padding: clamp(4px, .8vw, 12px) !important; }
    .tlm-stage-plant-cell .activity-stage-content > * { margin-top: 0 !important; margin-bottom: 0 !important; }
    .tlm-stage-plant-cell .activity-stage-content > div:nth-child(1) { grid-row: 1; }
    .tlm-stage-plant-cell .activity-stage-content > div:nth-child(2) { grid-row: 2; }
    .tlm-stage-plant-cell .activity-stage-content > div:nth-child(3) { grid-row: 3; min-height: 0; height: 100%; align-items: stretch !important; grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr) !important; }
    .tlm-stage-plant-cell .activity-stage-content > div:nth-child(3) > div { grid-column: auto / span 1 !important; }
    .tlm-stage-plant-cell .activity-stage-content > div:nth-child(3) > div:first-child {
      display: grid;
      grid-template-rows: auto minmax(0, 1fr) auto;
      align-items: stretch !important;
      min-height: 0;
      height: 100%;
      padding: clamp(4px, .7vw, 12px) !important;
    }
    .tlm-stage-plant-cell .activity-stage-content > div:nth-child(3) > div:first-child > div:nth-child(2) {
      display: grid;
      place-items: center;
      min-height: 0;
      padding: 0 !important;
    }
    .tlm-stage-plant-cell svg { height: 100% !important; width: auto; max-height: 100%; max-width: 100%; }
    .tlm-stage-plant-cell #organelle-buttons-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; }
    @media (max-width: 700px) {
      .tlm-stage-optics .controls { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .tlm-stage-water .activity-stage-content > .grid:first-child { grid-template-columns: minmax(0, 1.5fr) minmax(106px, 1fr) !important; }
      .tlm-stage-water .scene { height: clamp(160px, 31.5dvh, 280px); }
      .tlm-stage-cylinder .main-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) !important; }
      .tlm-stage-photosynthesis .activity-stage-content { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); }
      .tlm-stage-photosynthesis #appTitle { font-size: clamp(.8rem, 3vw, 1.15rem); }
      .tlm-stage-judiciary .tier-supreme-box,
      .tlm-stage-judiciary .tier-high-box,
      .tlm-stage-judiciary .tier-district-box { max-width: 100% !important; }
      .tlm-stage-plant-cell .activity-stage-content > div:first-child { padding: 6px !important; }
      .tlm-stage-plant-cell .activity-stage-content > div:first-child > div:first-child { display: none !important; }
    }
    @media (max-width: 400px) {
      .tlm-stage-bakery #customerSpeech { display: none !important; }
      .tlm-stage-bakery #customerCounterSection > div:first-child { flex: 0 0 auto !important; }
      .tlm-stage-water .activity-stage-content > .grid:first-child > section > div:first-child #sceneHint { display: none; }
      .tlm-stage-water .scene { height: clamp(160px, 31.5dvh, 202px); }
      .tlm-stage-water .activity-stage-content > .grid:first-child > section > div:nth-child(3) {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 4px;
        margin-top: 8px !important;
      }
      .tlm-stage-water .activity-stage-content > .grid:first-child > section > div:nth-child(3) button {
        min-width: 0;
        padding: 4px !important;
        font-size: .62rem;
        line-height: 1.1;
      }
      .tlm-stage-photosynthesis .activity-stage-content { grid-template-columns: minmax(0, .6fr) minmax(0, 1.4fr); }
      .tlm-stage-photosynthesis .activity-stage-content > div:nth-child(2) > div:first-child { padding: 2px !important; }
      .tlm-stage-photosynthesis #labControlsTitle { margin-bottom: 0 !important; }
      .tlm-stage-photosynthesis .activity-stage-content > div:nth-child(2) .space-y-4 > *:last-child .grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 2px !important;
      }
      .tlm-stage-photosynthesis .activity-stage-content > div:nth-child(2) .space-y-4 > *:last-child button {
        min-width: 0;
        min-height: 44px;
        padding: 2px !important;
        font-size: .5rem;
        line-height: 1.05;
      }
      .tlm-stage-photosynthesis #scenariosHeading { font-size: .58rem; line-height: 1.05; }
    }
    @media (hover: none), (pointer: coarse) {
      .tlm-activity-stage button,
      .tlm-activity-stage a { min-height: 44px; }
    }
    .tlm-native-language-control { display: none !important; }
    .tlm-plain-page-header {
      position: static !important;
      inset: auto !important;
      z-index: auto !important;
      display: block !important;
      width: 100% !important;
      margin: 0 auto 8px !important;
      padding: 8px 16px !important;
      color: inherit;
      background: transparent !important;
      background-image: none !important;
      border: 0 !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
    .tlm-plain-page-header > div {
      display: block !important;
      width: 100%;
    }
    .tlm-plain-page-header .text-amber-100 { color: #92400e !important; }
    @media (max-width: 560px) {
      #tlm-page-controls { padding: 8px 10px; }
      #tlm-page-controls .tlm-header-row { gap: 7px; }
      #tlm-page-controls .tlm-header-home { margin-right: auto; }
      #tlm-page-controls .tlm-header-meta { flex-basis: 100%; order: 3; }
      #tlm-page-controls .tlm-header-badge { font-size: 11px; }
      #tlm-page-controls .tlm-header-language,
      #tlm-page-controls .tlm-header-guide,
      #tlm-page-controls .tlm-header-home { min-height: 36px; padding: 7px 10px; }
    }
  `;
  document.head.appendChild(style);

  const controls = document.createElement('div');
  controls.id = 'tlm-page-controls';

  const row = document.createElement('div');
  row.className = 'tlm-header-row';

  const homeLink = document.querySelector('a[href="index.html"]') || document.createElement('a');
  const originalNav = homeLink.closest('nav');
  homeLink.href = 'index.html';
  homeLink.className = 'tlm-header-home';
  homeLink.removeAttribute('style');

  const meta = document.createElement('div');
  meta.className = 'tlm-header-meta';
  const gradeBadge = document.createElement('span');
  gradeBadge.className = 'tlm-header-badge';
  const subjectBadge = document.createElement('span');
  subjectBadge.className = 'tlm-header-badge';
  meta.append(gradeBadge, subjectBadge);

  const actions = document.createElement('div');
  actions.className = 'tlm-header-actions';
  const languageButton = document.createElement('button');
  languageButton.type = 'button';
  languageButton.className = 'tlm-header-language';
  const guideButton = document.createElement('button');
  guideButton.type = 'button';
  guideButton.className = 'tlm-header-guide';
  const guideText = document.createElement('p');
  guideText.className = 'tlm-header-guide-text';
  guideText.hidden = true;
  guideText.id = 'tlm-how-to-play';
  guideButton.setAttribute('aria-expanded', 'false');
  guideButton.setAttribute('aria-controls', guideText.id);
  const fullscreenButton = document.createElement('button');
  fullscreenButton.type = 'button';
  fullscreenButton.className = 'activity-stage-fullscreen';
  fullscreenButton.setAttribute('aria-pressed', 'false');

  nativeLanguageControls.forEach(button => {
    button.hidden = true;
    button.style.setProperty('display', 'none', 'important');
    button.classList.add('tlm-native-language-control');
  });
  if (pageHeader) {
    pageHeader.classList.add('tlm-plain-page-header');
    if (fileName === 'Magic Fraction Bakery.html') {
      pageHeader.classList.remove('bg-amber-600', 'text-white', 'shadow-lg', 'border-b-4', 'border-amber-800', 'sticky', 'top-0', 'z-40');
    }
  }
  if (originalNav) {
    const remaining = Array.from(originalNav.children).filter(child =>
      child !== homeLink && !child.hidden
    );
    if (!remaining.length) {
      originalNav.hidden = true;
      originalNav.style.setProperty('display', 'none', 'important');
    }
  }

  row.append(homeLink, meta, actions);
  actions.append(languageButton, guideButton);
  controls.append(row, guideText);
  document.body.prepend(controls);

  let activityStage = null;
  if (page.stage) {
    const config = page.stage;
    const root = document.querySelector(config.root);
    if (!root) {
      console.error(`Missing activity stage root on ${fileName}: ${config.root}`);
    } else {
      const top = document.createElement('div');
      top.className = 'activity-stage-top';
      const board = document.createElement('div');
      board.className = 'activity-stage-board';
      const bottom = document.createElement('div');
      bottom.className = 'activity-stage-bottom';
      activityStage = document.createElement('section');
      activityStage.className = `tlm-activity-stage tlm-stage-${config.className}`;
      activityStage.setAttribute('aria-label', 'Activity stage');
      activityStage.append(top, board, bottom);

      const below = document.createElement('div');
      below.className = 'activity-below';
      const belowNodes = new Set();
      (config.below || []).forEach(selector => {
        document.querySelectorAll(selector).forEach(node => {
          if (node !== root) belowNodes.add(node);
        });
      });
      (config.belowAnchors || []).forEach(selector => {
        const anchor = document.querySelector(selector);
        if (anchor && root.contains(anchor) && anchor.parentElement) belowNodes.add(anchor.parentElement);
      });
      (config.belowChildren || []).forEach(({ parent, index }) => {
        const parentNode = document.querySelector(parent);
        if (parentNode && parentNode.children[index]) belowNodes.add(parentNode.children[index]);
      });
      if (Number.isInteger(config.belowAfter)) {
        Array.from(root.children).slice(config.belowAfter).forEach(node => belowNodes.add(node));
      }

      const belowNodeList = Array.from(belowNodes).filter(node =>
        node !== root &&
        !node.contains(root) &&
        !Array.from(belowNodes).some(parent => parent !== node && parent.contains(node))
      );
      belowNodeList.sort((left, right) =>
        left.compareDocumentPosition(right) & 4 ? -1 : 1
      );
      belowNodeList.forEach(node => below.appendChild(node));

      const topNodes = new Set([controls]);
      (config.top || []).forEach(selector => {
        const node = document.querySelector(selector);
        if (node && node !== root && !node.contains(root)) topNodes.add(node);
      });
      (config.fullscreenTop || []).forEach(selector => {
        const node = document.querySelector(selector);
        if (node && topNodes.has(node)) {
          node.classList.add('activity-stage-essential-top');
          top.classList.add('activity-stage-top-essential');
          activityStage.classList.add('tlm-stage-fullscreen-keep-top');
        }
      });
      topNodes.forEach(node => {
        if (node.parentNode) top.appendChild(node);
      });

      if (config.fullBody) {
        document.documentElement.style.height = 'auto';
        document.documentElement.style.overflow = 'visible';
        document.body.style.height = 'auto';
        document.body.style.overflow = 'visible';
        document.body.classList.add('tlm-stage-orbita-page');
        Array.from(root.children).forEach(node => {
          if (node !== activityStage && node.tagName !== 'SCRIPT' && !top.contains(node)) board.appendChild(node);
        });
      } else {
        root.classList.add('activity-stage-content');
        board.appendChild(root);
      }

      if (config.fullscreenPlacement) {
        const placement = document.querySelector(config.fullscreenPlacement);
        if (placement) placement.appendChild(fullscreenButton);
        else bottom.appendChild(fullscreenButton);
      } else {
        bottom.appendChild(fullscreenButton);
      }

      document.body.prepend(activityStage);
      if (below.childElementCount) activityStage.after(below);
      requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    }
  }

  function getLanguage() {
    const saved = localStorage.getItem('tlm-language');
    if (saved === 'en' || saved === 'hi') return saved;
    return document.documentElement.lang === 'en' ? 'en' : 'hi';
  }

  function renderHeader() {
    const language = getLanguage();
    const isHindi = language === 'hi';
    const subjects = {
      math: isHindi ? 'गणित' : 'Math',
      science: isHindi ? 'विज्ञान' : 'Science',
      social: isHindi ? 'सामाजिक विज्ञान' : 'Social Studies'
    };
    homeLink.textContent = isHindi ? '← होम पर वापस' : '← Back to Home';
    gradeBadge.textContent = isHindi ? `कक्षा ${page.grade}` : `Class ${page.grade}`;
    subjectBadge.textContent = subjects[page.subject];
    languageButton.textContent = isHindi ? 'English' : 'हिंदी';
    languageButton.setAttribute('aria-label', isHindi ? 'Switch to English' : 'हिंदी में बदलें');
    guideButton.textContent = isHindi ? 'कैसे खेलें' : 'How to play';
    guideText.textContent = page.guide[language];
    fullscreenButton.textContent = activityStage && (
      document.fullscreenElement === activityStage ||
      activityStage.classList.contains('tlm-stage-fullscreen-fallback')
    )
      ? (isHindi ? '⛶ बाहर निकलें' : '⛶ Exit fullscreen')
      : (isHindi ? '⛶ पूर्ण स्क्रीन' : '⛶ Fullscreen');
  }

  function applyLanguage(language) {
    if (document.documentElement.lang === language) {
      renderHeader();
      return;
    }

    const explicitControl = document.getElementById(language === 'en' ? 'langEnBtn' : 'langHiBtn');
    if (explicitControl) {
      explicitControl.click();
    } else {
      const toggleControl = nativeLanguageControls.find(button =>
        button.id !== 'langEnBtn' && button.id !== 'langHiBtn'
      );
      if (!toggleControl) {
        console.error(`Unable to switch language on ${fileName}`);
        return;
      }
      toggleControl.click();
    }
    renderHeader();
  }

  languageButton.addEventListener('click', () => {
    const target = getLanguage() === 'hi' ? 'en' : 'hi';
    applyLanguage(target);
  });
  guideButton.addEventListener('click', () => {
    const isOpen = guideText.hidden;
    guideText.hidden = !isOpen;
    guideButton.setAttribute('aria-expanded', String(isOpen));
  });
  fullscreenButton.addEventListener('click', async () => {
    if (!activityStage) return;
    if (activityStage.classList.contains('tlm-stage-fullscreen-fallback')) {
      activityStage.classList.remove('tlm-stage-fullscreen-fallback', 'tlm-stage-fullscreen-mode');
      fullscreenButton.setAttribute('aria-pressed', 'false');
      renderHeader();
      window.dispatchEvent(new Event('resize'));
      return;
    }
    if (document.fullscreenElement === activityStage) {
      try {
        await document.exitFullscreen();
      } catch (error) {
        console.error(`Unable to exit fullscreen on ${fileName}`, error);
      }
      return;
    }
    try {
      await activityStage.requestFullscreen();
    } catch (error) {
      console.warn(`Native fullscreen unavailable on ${fileName}; using the stage overlay.`, error);
      activityStage.classList.add('tlm-stage-fullscreen-fallback', 'tlm-stage-fullscreen-mode');
      fullscreenButton.setAttribute('aria-pressed', 'true');
      renderHeader();
      window.dispatchEvent(new Event('resize'));
    }
  });
  document.addEventListener('fullscreenchange', () => {
    const isFullscreen = Boolean(activityStage && document.fullscreenElement === activityStage);
    if (activityStage) {
      activityStage.classList.toggle('tlm-stage-fullscreen-mode', isFullscreen);
    }
    fullscreenButton.setAttribute('aria-pressed', String(isFullscreen));
    renderHeader();
  });
  window.addEventListener('storage', event => {
    if (event.key === 'tlm-language' && (event.newValue === 'en' || event.newValue === 'hi')) {
      applyLanguage(event.newValue);
    }
  });

  renderHeader();
})();

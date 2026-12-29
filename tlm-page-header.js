(() => {
  const pages = {
    'Magic Fraction Bakery.html': {
      grade: '4–6',
      subject: 'math',
      pageHeader: 'body > header',
      guide: {
        hi: 'ऑर्डर के अनुसार सही भिन्न के टुकड़े चुनें और केक तैयार करें।',
        en: 'Choose the fraction pieces that match the order and prepare the cake.'
      }
    },
    'optics_lab.html': {
      grade: '6–8',
      subject: 'science',
      guide: {
        hi: 'प्रकाश स्रोत, दर्पण या लेंस बदलें और किरणों का रास्ता देखें।',
        en: 'Change the light source, mirror or lens and observe the ray path.'
      }
    },
    'pachan-tantra-3.html': {
      grade: '5–8',
      subject: 'science',
      guide: {
        hi: 'खेल शुरू करें, हर अंग का काम करें और आगे बढ़ने के लिए सवालों के जवाब दें।',
        en: 'Start the journey, complete each organ activity and answer questions to continue.'
      }
    },
    'जादुई_गिनतारा_प्राथमिक_स्थानीय_मान_डिजिटल_टीएलएम.html': {
      grade: '1–5',
      subject: 'math',
      pageHeader: 'body > header',
      guide: {
        hi: 'मोती खिसकाकर संख्या बनाएँ और स्थान-मूल्य का अभ्यास करें।',
        en: 'Move the beads to make numbers and practise place value.'
      }
    },
    'ORBITA_Solar_System_FINAL-1.html': {
      grade: '3–8',
      subject: 'science',
      pageHeader: 'header.topbar',
      guide: {
        hi: 'ग्रह चुनें, उसकी कक्षा देखें और मिशन या गति नियंत्रण आज़माएँ।',
        en: 'Select a planet, explore its orbit and try the mission or speed controls.'
      }
    },
    'circuit_lab.html': {
      grade: '5–8',
      subject: 'science',
      guide: {
        hi: 'बैटरी, तार और बल्ब के टर्मिनल जोड़ें; फिर स्विच चलाकर परिपथ जाँचें।',
        en: 'Connect the battery, wires and bulb terminals, then use the switch to test the circuit.'
      }
    },
    'water_cycle.html': {
      grade: '4–6',
      subject: 'science',
      guide: {
        hi: 'जल चक्र के चरण चुनें, एनिमेशन देखें और अंत में क्विज़ हल करें।',
        en: 'Explore the water-cycle stages, watch the animation and finish the quiz.'
      }
    },
    'cylinder-tlm.html': {
      grade: '8',
      subject: 'math',
      pageHeader: '.container > header',
      guide: {
        hi: 'बेलन के माप बदलें, जाल खोलें और सूत्रों को क्विज़ में आज़माएँ।',
        en: 'Adjust the cylinder, unfold its net and try the formulas in the quiz.'
      }
    },
    'Mind_reading.html': {
      grade: '4–8',
      subject: 'math',
      guide: {
        hi: 'मन में 1 से 63 तक की संख्या सोचें और हर कार्ड पर हाँ या नहीं चुनें।',
        en: 'Think of a number from 1 to 63 and answer yes or no for each card.'
      }
    },
    'square_and_cube_tlm.html': {
      grade: '4–8',
      subject: 'math',
      guide: {
        hi: 'वर्ग और घन के मॉडल देखें, उनके हिस्से बदलें और क्विज़ आज़माएँ।',
        en: 'Explore the square and cube models, manipulate their parts and try the quiz.'
      }
    },
    'Photosynthesis_lab.html': {
      grade: '4–8',
      subject: 'science',
      pageHeader: 'body > header',
      guide: {
        hi: 'धूप, पानी और CO₂ के नियंत्रण बदलें और पौधे में होने वाले बदलाव देखें।',
        en: 'Adjust sunlight, water and CO₂ controls and observe what changes in the plant.'
      }
    },
    'indian_judiciary.html': {
      grade: '6–10',
      subject: 'social',
      pageHeader: 'body > header',
      guide: {
        hi: 'अदालतों के स्तर देखें, केस की अपील यात्रा चलाएँ और जज क्विज़ हल करें।',
        en: 'Explore court levels, follow a case appeal and try the judge quiz.'
      }
    },
    'plant_cell.html': {
      grade: '6–9',
      subject: 'science',
      pageHeader: 'body > header',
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
  window.addEventListener('storage', event => {
    if (event.key === 'tlm-language' && (event.newValue === 'en' || event.newValue === 'hi')) {
      applyLanguage(event.newValue);
    }
  });

  renderHeader();
})();

(() => {
  'use strict';

  const EF = (window.EF = window.EF || {});

  EF.createUI = function createUI(callbacks) {
    const dom = {
      viewport: document.getElementById('viewport'),
      canvas: document.getElementById('game-canvas'),
      levelSubtitle: document.getElementById('level-subtitle'),
      carryChip: document.getElementById('carry-chip'),
      carryBadge: document.getElementById('carry-badge'),
      speedChip: document.getElementById('speed-chip'),
      carryLabel: document.getElementById('carry-label'),
      speedValue: document.getElementById('speed-value'),
      actionKeyWrap: document.getElementById('action-key-wrap'),
      actionHint: document.getElementById('action-hint'),
      toast: document.getElementById('toast'),
      discoverSplash: document.getElementById('discover-splash'),
      discoverTile: document.getElementById('discover-tile'),
      discoverTitle: document.getElementById('discover-title'),
      notesBtn: document.getElementById('notes-btn'),
      itemsBtn: document.getElementById('items-btn'),
      resetBtn: document.getElementById('reset-btn'),
      levelsBtn: document.getElementById('levels-btn'),
      soundBtn: document.getElementById('sound-btn'),
      soundIcon: document.getElementById('sound-icon'),
      settingsWrap: document.getElementById('settings-wrap'),
      settingsBtn: document.getElementById('settings-btn'),
      settingsMenu: document.getElementById('settings-menu'),
      settingsSoundBtn: document.getElementById('settings-sound-btn'),
      settingsReplayIntroBtn: document.getElementById('settings-replay-intro-btn'),
      settingsResetBtn: document.getElementById('settings-reset-btn'),
      discoveryStrip: document.getElementById('discovery-strip'),
      discoveryCount: document.getElementById('discovery-count'),
      infoModal: document.getElementById('info-modal'),
      infoClose: document.getElementById('info-close'),
      infoTile: document.getElementById('info-tile'),
      infoTitle: document.getElementById('info-title'),
      infoMeta: document.getElementById('info-meta'),
      infoFact: document.getElementById('info-fact'),
      infoRecipes: document.getElementById('info-recipes'),
      infoNav: document.getElementById('info-nav'),
      infoPrev: document.getElementById('info-prev'),
      infoNext: document.getElementById('info-next'),
      infoPos: document.getElementById('info-pos'),
      levelsModal: document.getElementById('levels-modal'),
      levelsClose: document.getElementById('levels-close'),
      levelsTitle: document.getElementById('levels-title'),
      levelsGrid: document.getElementById('levels-grid'),
      levelsFooter: document.getElementById('levels-footer'),
      levelsCharToggle: document.getElementById('levels-char-toggle'),
      levelsCharToggleText: document.getElementById('levels-char-toggle-text'),
      levelsCharPicker: document.getElementById('levels-char-picker'),
      levelsPlayBtn: document.getElementById('levels-play-btn'),
      instructionModal: document.getElementById('instruction-modal'),
      instructionGraphic: document.getElementById('instruction-graphic'),
      instructionText: document.getElementById('instruction-text'),
      instructionClose: document.getElementById('instruction-close'),
      notesModal: document.getElementById('notes-modal'),
      notesClose: document.getElementById('notes-close'),
      notesTabPowers: document.getElementById('notes-tab-powers'),
      notesTabTips: document.getElementById('notes-tab-tips'),
      notesList: document.getElementById('notes-list'),
      itemsModal: document.getElementById('items-modal'),
      itemsClose: document.getElementById('items-close'),
      itemsChest: document.getElementById('items-chest'),
      itemsFootnote: document.getElementById('items-footnote'),
      itemDetailModal: document.getElementById('item-detail-modal'),
      itemDetailClose: document.getElementById('item-detail-close'),
      itemDetailKicker: document.getElementById('item-detail-kicker'),
      itemDetailIconWrap: document.getElementById('item-detail-icon-wrap'),
      itemDetailIcon: document.getElementById('item-detail-icon'),
      itemDetailName: document.getElementById('item-detail-name'),
      itemDetailEl: document.getElementById('item-detail-el'),
      itemDetailDesc: document.getElementById('item-detail-desc'),
      itemDetailAction: document.getElementById('item-detail-action'),
      scientistModal: document.getElementById('scientist-modal'),
      scientistAvatar: document.getElementById('scientist-unlock-avatar'),
      scientistTitle: document.getElementById('scientist-unlock-title'),
      scientistFullname: document.getElementById('scientist-unlock-fullname'),
      scientistBio: document.getElementById('scientist-unlock-bio'),
      scientistEquipBtn: document.getElementById('scientist-unlock-equip'),
      scientistKeepBtn: document.getElementById('scientist-unlock-keep'),
      startScreen: document.getElementById('start-screen'),
      startBtn: document.getElementById('start-btn'),
      winModal: document.getElementById('win-modal'),
      winKicker: document.getElementById('win-kicker'),
      winDesc: document.getElementById('win-desc'),
      winRewards: document.getElementById('win-rewards'),
      winReplayBtn: document.getElementById('win-replay-btn'),
      winRestartBtn: document.getElementById('win-restart-btn'),
      touchDpad: document.getElementById('touch-dpad'),
      touchActionBtn: document.getElementById('touch-action-btn'),
      touchActionLabel: document.getElementById('touch-action-label'),
      rotateHint: document.getElementById('rotate-hint'),
      rotateDismissBtn: document.getElementById('rotate-dismiss-btn')
    };

    let toastTimer = null;
    let discoverTimer = null;
    let levelsModalMode = 'choose';
    let pendingInstruction = null;
    let lastActionHint = '';
    let levelsCharExpanded = false;
    let levelsCharJustUnlocked = null;
    let currentSelectedCharId = 'niels';

    function updateLevelsCharToggle() {
      const ch = EF.CHARACTERS.find((c) => c.id === currentSelectedCharId) || EF.CHARACTERS[0];
      dom.levelsCharPicker.hidden = !levelsCharExpanded;
      dom.levelsCharToggle.setAttribute('aria-expanded', String(levelsCharExpanded));
      dom.levelsCharToggle.classList.toggle('has-new', Boolean(levelsCharJustUnlocked));
      if (levelsCharJustUnlocked) {
        dom.levelsCharToggleText.textContent = `New Scientist Unlocked: ${levelsCharJustUnlocked.name}!`;
      } else if (levelsCharExpanded) {
        dom.levelsCharToggleText.textContent = `Choose Your Scientist · ${ch.name}`;
      } else {
        dom.levelsCharToggleText.textContent = `Scientist: ${ch.name}`;
      }
    }

    function isAnyModalOpen() {
      return (
        !dom.startScreen.hidden ||
        !dom.infoModal.hidden ||
        !dom.levelsModal.hidden ||
        !dom.instructionModal.hidden ||
        !dom.notesModal.hidden ||
        !dom.itemsModal.hidden ||
        !dom.itemDetailModal.hidden ||
        !dom.scientistModal.hidden ||
        !dom.winModal.hidden
      );
    }

    function buildCharacterSVG(ch, idPrefix = 'start') {
      const gid = `${idPrefix}-${ch.id}`;

      if (ch.id === 'robot') {
        return `<svg width="68" height="68" viewBox="0 0 80 80" aria-hidden="true">
          <defs>
            <radialGradient id="${gid}-bg" cx="50%" cy="42%" r="55%">
              <stop offset="0%" stop-color="#164e63" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="#0b1326" stop-opacity="0.92"/>
            </radialGradient>
            <linearGradient id="${gid}-metal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f1f5f9"/>
              <stop offset="52%" stop-color="#cbd5e1"/>
              <stop offset="100%" stop-color="#64748b"/>
            </linearGradient>
            <linearGradient id="${gid}-torso" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#e2e8f0"/>
              <stop offset="100%" stop-color="#94a3b8"/>
            </linearGradient>
            <radialGradient id="${gid}-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#a5f3fc"/>
              <stop offset="55%" stop-color="#22d3ee"/>
              <stop offset="100%" stop-color="#0891b2" stop-opacity="0"/>
            </radialGradient>
            <clipPath id="${gid}-clip"><rect x="2" y="2" width="76" height="76" rx="16"/></clipPath>
          </defs>
          <g clip-path="url(#${gid}-clip)">
            <rect x="2" y="2" width="76" height="76" rx="16" fill="url(#${gid}-bg)"/>
            <!-- Antenna -->
            <line x1="40" y1="9" x2="40" y2="20" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
            <circle cx="40" cy="8.5" r="7" fill="url(#${gid}-glow)" opacity="0.65"/>
            <circle cx="40" cy="8.5" r="3.6" fill="#67e8f9" stroke="#0891b2" stroke-width="1"/>
            <circle cx="38.8" cy="7.3" r="1.1" fill="#ffffff"/>
            <!-- Shoulders & torso -->
            <path d="M16 80 L19 60 Q21 53 29 52 L51 52 Q59 53 61 60 L64 80 Z" fill="url(#${gid}-torso)" stroke="#475569" stroke-width="1.8"/>
            <path d="M29 52 L40 58 L51 52" fill="none" stroke="#64748b" stroke-width="1.5"/>
            <circle cx="40" cy="66" r="8.5" fill="url(#${gid}-glow)" opacity="0.5"/>
            <circle cx="40" cy="66" r="5" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
            <circle cx="40" cy="66" r="3.1" fill="#22d3ee"/>
            <circle cx="38.9" cy="64.8" r="1" fill="#ecfeff"/>
            <!-- Neck -->
            <rect x="35" y="46" width="10" height="8" rx="2" fill="#475569"/>
            <line x1="35" y1="49" x2="45" y2="49" stroke="#94a3b8" stroke-width="1.2"/>
            <!-- Ear bolts -->
            <rect x="16" y="29" width="5" height="10" rx="2" fill="#64748b" stroke="#334155" stroke-width="1.2"/>
            <rect x="59" y="29" width="5" height="10" rx="2" fill="#64748b" stroke="#334155" stroke-width="1.2"/>
            <!-- Head chassis -->
            <rect x="20" y="19" width="40" height="29" rx="9" fill="url(#${gid}-metal)" stroke="#475569" stroke-width="1.8"/>
            <path d="M25 22 L55 22" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
            <!-- Curved glass visor -->
            <rect x="24.5" y="25.5" width="31" height="15" rx="6" fill="#0b1220" stroke="#334155" stroke-width="1.4"/>
            <path d="M27.5 28 Q40 26.5 52.5 28" stroke="#38bdf8" stroke-width="1.2" stroke-linecap="round" opacity="0.35" fill="none"/>
            <!-- Expressive glowing eyes -->
            <circle cx="33.5" cy="33" r="5.5" fill="url(#${gid}-glow)" opacity="0.5"/>
            <circle cx="46.5" cy="33" r="5.5" fill="url(#${gid}-glow)" opacity="0.5"/>
            <ellipse cx="33.5" cy="33" rx="3.1" ry="3.4" fill="#22d3ee"/>
            <ellipse cx="46.5" cy="33" rx="3.1" ry="3.4" fill="#22d3ee"/>
            <circle cx="32.4" cy="31.7" r="1.1" fill="#ffffff"/>
            <circle cx="45.4" cy="31.7" r="1.1" fill="#ffffff"/>
            <!-- Subtle speaker smile -->
            <path d="M36 43.2 Q40 45.2 44 43.2" fill="none" stroke="#475569" stroke-width="1.5" stroke-linecap="round"/>
          </g>
        </svg>`;
      }

      // Per-scientist palette & portrait details
      const bgColors = {
        niels: ['#1e3a5f', '#0c1528'],
        'male-einstein': ['#4a3419', '#121524'],
        'female-bob': ['#134e4a', '#0c1526'],
        'female-pony': ['#5b2136', '#141326'],
        maxwell: ['#521d24', '#131324'],
        'male-classic': ['#1e3a5c', '#0e1526']
      };
      const [bg1, bg2] = bgColors[ch.id] || ['#1e293b', '#0b1326'];

      // Skin tones with warm shadow
      const skinLight = ch.skin;
      const skinShadow = ch.id === 'female-pony' ? '#e7bc92'
        : ch.id === 'female-bob' ? '#dfb292'
        : '#dfae8c';

      let hairBack = '';
      let hairFront = '';
      let brows = '';
      let faceDetails = '';
      let collarDetail = '';

      if (ch.id === 'niels') {
        // Niels Bohr: broad thoughtful forehead, neat combed-back grey-brown hair with silver temples, heavy brows, clean jaw, slate bow-tie
        hairBack = `<path d="M23 32 Q22 15 40 14 Q58 15 57 32 Z" fill="#463f3b"/>`;
        hairFront = `
          <path d="M23.5 31 Q23 16 39 14.5 Q56 15.5 56.5 31 Q54 22 45 20.5 Q34 19.5 28 23.5 Q25 26 23.5 31 Z" fill="${ch.hair}"/>
          <path d="M31 18 Q40 16.5 49 18.5" fill="none" stroke="#857d78" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
          <path d="M24 27 Q25 24 26.8 23.5" fill="none" stroke="#a8a29e" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
          <path d="M56 27 Q55 24 53.2 23.5" fill="none" stroke="#a8a29e" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
        `;
        brows = `
          <path d="M29.5 31.2 Q33.2 29.6 36.8 31.1" fill="none" stroke="#3f3733" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M43.2 31.1 Q46.8 29.6 50.5 31.2" fill="none" stroke="#3f3733" stroke-width="2.1" stroke-linecap="round"/>
        `;
        faceDetails = ``;
        collarDetail = `
          <polygon points="33,57 40,60.5 33,64" fill="${ch.tie}" stroke="#1e293b" stroke-width="0.8"/>
          <polygon points="47,57 40,60.5 47,64" fill="${ch.tie}" stroke="#1e293b" stroke-width="0.8"/>
          <rect x="38.2" y="58.7" width="3.6" height="3.6" rx="1" fill="#334155"/>
        `;
      } else if (ch.id === 'male-einstein') {
        // Albert Einstein: iconic billowing white hair halo, warm expressive eyes with brow lines, thick drooping white mustache
        hairBack = `
          <g fill="#dbe3ec">
            <circle cx="19" cy="31" r="9.5"/>
            <circle cx="61" cy="31" r="9.5"/>
            <circle cx="21" cy="21" r="9"/>
            <circle cx="59" cy="21" r="9"/>
            <circle cx="31" cy="14" r="9.5"/>
            <circle cx="49" cy="14" r="9.5"/>
            <circle cx="40" cy="12" r="10"/>
          </g>
        `;
        hairFront = `
          <g fill="#f8fafc">
            <circle cx="20.5" cy="29" r="6.8"/>
            <circle cx="59.5" cy="29" r="6.8"/>
            <circle cx="24" cy="20" r="6.5"/>
            <circle cx="56" cy="20" r="6.5"/>
            <circle cx="33" cy="14.5" r="6.8"/>
            <circle cx="47" cy="14.5" r="6.8"/>
            <circle cx="40" cy="13.5" r="7"/>
          </g>
          <path d="M22 25 Q26 19 33 17 M58 25 Q54 19 47 17 M35 14 Q40 12 45 14" fill="none" stroke="#cbd5e1" stroke-width="1.3" stroke-linecap="round"/>
        `;
        brows = `
          <path d="M29.8 31.3 Q33.2 29.7 36.6 31.4" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
          <path d="M43.4 31.4 Q46.8 29.7 50.2 31.3" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
        `;
        faceDetails = `
          <!-- Forehead expression lines -->
          <path d="M33 25 Q40 24 47 25" fill="none" stroke="#c79570" stroke-width="0.9" stroke-linecap="round" opacity="0.65"/>
          <path d="M35 27.3 Q40 26.6 45 27.3" fill="none" stroke="#c79570" stroke-width="0.8" stroke-linecap="round" opacity="0.5"/>
          <!-- Iconic thick drooping white mustache -->
          <path d="M29.5 44.5 Q32 40.5 40 41.2 Q48 40.5 50.5 44.5 Q47.5 47.4 40 45.4 Q32.5 47.4 29.5 44.5 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.9"/>
          <path d="M33 43.2 Q40 42.3 47 43.2" fill="none" stroke="#cbd5e1" stroke-width="1" stroke-linecap="round"/>
        `;
        collarDetail = `
          <polygon points="37.5,58 42.5,58 43.8,74 40,77 36.2,74" fill="${ch.tie}"/>
          <polygon points="37.2,57.5 42.8,57.5 41.5,61 38.5,61" fill="#d97706"/>
        `;
      } else if (ch.id === 'female-bob') {
        // Marie Curie: iconic high pinned dark auburn bun updo, soft temple waves, poised features, high teal blouse under lab coat
        hairBack = `
          <ellipse cx="40" cy="12" rx="10.5" ry="7.8" fill="#3a2017"/>
          <ellipse cx="40" cy="11.5" rx="9" ry="6.2" fill="${ch.hair}"/>
          <path d="M34 10.5 Q40 8 46 10.5" fill="none" stroke="#7c4a36" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
          <ellipse cx="40" cy="31" rx="19.5" ry="16" fill="#3a2017"/>
        `;
        hairFront = `
          <path d="M22 33 Q22.5 16.5 40 16 Q57.5 16.5 58 33 Q55 24.5 46.5 22 Q41.5 20.5 39 22.5 Q35 20.5 29 24.5 Q24.5 27.5 22 33 Z" fill="${ch.hair}"/>
          <path d="M27 23 Q34 19 40 21.2 M53 23 Q46 19 41 21.2" fill="none" stroke="#7c4a36" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
        `;
        brows = `
          <path d="M30 31.3 Q33.3 29.8 36.5 31.2" fill="none" stroke="#3b2218" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M43.5 31.2 Q46.7 29.8 50 31.3" fill="none" stroke="#3b2218" stroke-width="1.4" stroke-linecap="round"/>
        `;
        faceDetails = ``;
        collarDetail = `
          <!-- High Victorian teal collar under coat -->
          <rect x="34" y="51.5" width="12" height="7" rx="2.5" fill="#0f766e"/>
          <path d="M34 55 Q40 57.5 46 55" fill="none" stroke="#5eead4" stroke-width="1.2" opacity="0.8"/>
          <polygon points="36.5,58.5 43.5,58.5 42.5,73 40,76 37.5,73" fill="${ch.tie}"/>
        `;
      } else if (ch.id === 'female-pony') {
        // Cecilia Payne-Gaposchkin: 1920s/30s wavy sandy-golden brown hair with sculpted waves & soft gathered side sweep
        hairBack = `
          <ellipse cx="56.5" cy="36" rx="8.5" ry="12" fill="#7c5228" transform="rotate(-14 56.5 36)"/>
          <ellipse cx="55.5" cy="35" rx="6.8" ry="10.2" fill="${ch.hair}" transform="rotate(-14 55.5 35)"/>
          <ellipse cx="24" cy="36" rx="6.5" ry="10" fill="#7c5228" transform="rotate(10 24 36)"/>
          <ellipse cx="40" cy="31" rx="19.5" ry="16" fill="#7c5228"/>
        `;
        hairFront = `
          <path d="M21.5 34 Q21.5 16 40 15.5 Q58 16 58.5 34 Q55.5 25 48 22.5 Q42 20.5 34 22.5 Q26.5 24.5 21.5 34 Z" fill="${ch.hair}"/>
          <path d="M25 25 Q32 20 42 20.5 Q50 21 55 26" fill="none" stroke="#d4a363" stroke-width="1.6" stroke-linecap="round" opacity="0.72"/>
          <path d="M22 33 Q24.5 37 26.5 39" fill="none" stroke="${ch.hair}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M58 33 Q55.5 37 53.5 39" fill="none" stroke="${ch.hair}" stroke-width="3.2" stroke-linecap="round"/>
        `;
        brows = `
          <path d="M30 31.3 Q33.2 29.8 36.4 31.1" fill="none" stroke="#6b4420" stroke-width="1.35" stroke-linecap="round"/>
          <path d="M43.6 31.1 Q46.8 29.8 50 31.3" fill="none" stroke="#6b4420" stroke-width="1.35" stroke-linecap="round"/>
        `;
        faceDetails = ``;
        collarDetail = `
          <polygon points="36.5,58 43.5,58 42.5,73 40,76 37.5,73" fill="${ch.tie}"/>
          <circle cx="40" cy="60.5" r="2.6" fill="#fb7185"/>
        `;
      } else if (ch.id === 'maxwell') {
        // James Clerk Maxwell: high forehead, dark wavy Victorian hair, iconic contoured full beard & mustache, crimson tie
        hairBack = `
          <ellipse cx="40" cy="30" rx="19.5" ry="15" fill="#2d1e17"/>
        `;
        hairFront = `
          <path d="M22.5 32 Q22 15.5 40 15 Q58 15.5 57.5 32 Q55 23 47.5 21 Q40 20 32.5 21 Q25 23 22.5 32 Z" fill="${ch.hair}"/>
          <path d="M28 20 Q35 17.5 43 18.5 M46 19 Q51 20 54 23.5" fill="none" stroke="#694c3e" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
        `;
        brows = `
          <path d="M29.6 31.3 Q33.2 29.8 36.8 31.3" fill="none" stroke="#2d1e17" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M43.2 31.3 Q46.8 29.8 50.4 31.3" fill="none" stroke="#2d1e17" stroke-width="1.8" stroke-linecap="round"/>
        `;
        faceDetails = `
          <!-- Contoured Victorian full beard -->
          <path d="M24.2 36.5 Q24.5 53.5 40 55.5 Q55.5 53.5 55.8 36.5 Q53 42.5 47.5 44 Q43.5 45.2 40 45.2 Q36.5 45.2 32.5 44 Q27 42.5 24.2 36.5 Z" fill="${ch.hair}"/>
          <path d="M29 48.5 Q40 53.5 51 48.5" fill="none" stroke="#5c4033" stroke-width="1.3" stroke-linecap="round" opacity="0.7"/>
          <!-- Mustache -->
          <path d="M32 43.2 Q36 40.8 40 42 Q44 40.8 48 43.2 Q45 45.4 40 44.3 Q35 45.4 32 43.2 Z" fill="#52392d"/>
        `;
        collarDetail = `
          <polygon points="37.5,58 42.5,58 43.8,74 40,77 36.2,74" fill="${ch.tie}"/>
          <polygon points="37.2,57.5 42.8,57.5 41.4,61 38.6,61" fill="#991b1b"/>
        `;
      } else {
        // Dmitri Mendeleev (male-classic): long shoulder-length flowing greying professor hair + majestic full patriarchal beard
        hairBack = `
          <path d="M18 56 Q17 22 25 16 Q40 12 55 16 Q63 22 62 56 Q56 59 51 54 L29 54 Q24 59 18 56 Z" fill="#4a3c34"/>
          <path d="M20.5 52 Q20 34 24 24 M59.5 52 Q60 34 56 24" fill="none" stroke="#8b7d73" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>
        `;
        hairFront = `
          <path d="M22 33 Q22 15.5 40 14.5 Q58 15.5 58 33 Q54.5 22.5 47 20.5 Q40 19.5 33 20.5 Q25.5 22.5 22 33 Z" fill="${ch.hair}"/>
          <path d="M27 20.5 Q34 17.5 42 18 M47 18.5 Q52 20 55 24" fill="none" stroke="#a8a29e" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
        `;
        brows = `
          <path d="M29.4 31.2 Q33.2 29.4 37 31.2" fill="none" stroke="#4a3c34" stroke-width="2" stroke-linecap="round"/>
          <path d="M43 31.2 Q46.8 29.4 50.6 31.2" fill="none" stroke="#4a3c34" stroke-width="2" stroke-linecap="round"/>
        `;
        faceDetails = `
          <!-- Grand patriarchal Mendeleev beard -->
          <path d="M23.5 37 Q22 57 32 63.5 Q40 67.5 48 63.5 Q58 57 56.5 37 Q53 43 47 44.5 Q40 45.8 33 44.5 Q27 43 23.5 37 Z" fill="#635147"/>
          <path d="M29 52 Q34 61 40 62.5 Q46 61 51 52" fill="none" stroke="#a8a29e" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
          <path d="M35 49 Q40 59 45 49" fill="none" stroke="#d6d3d1" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/>
          <!-- Full sweeping mustache -->
          <path d="M30.5 43.6 Q35.5 40.5 40 41.8 Q44.5 40.5 49.5 43.6 Q46 46.2 40 44.8 Q34 46.2 30.5 43.6 Z" fill="#85746a"/>
        `;
        collarDetail = `
          <polygon points="37.5,64 42.5,64 43.5,75 40,77.5 36.5,75" fill="${ch.tie}"/>
        `;
      }

      return `<svg width="68" height="68" viewBox="0 0 80 80" aria-hidden="true">
        <defs>
          <radialGradient id="${gid}-bg" cx="50%" cy="38%" r="58%">
            <stop offset="0%" stop-color="${bg1}"/>
            <stop offset="100%" stop-color="${bg2}"/>
          </radialGradient>
          <radialGradient id="${gid}-skin" cx="46%" cy="36%" r="60%">
            <stop offset="0%" stop-color="${skinLight}"/>
            <stop offset="100%" stop-color="${skinShadow}"/>
          </radialGradient>
          <linearGradient id="${gid}-coat" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#dbe4f0"/>
          </linearGradient>
          <clipPath id="${gid}-clip"><rect x="2" y="2" width="76" height="76" rx="16"/></clipPath>
        </defs>
        <g clip-path="url(#${gid}-clip)">
          <rect x="2" y="2" width="76" height="76" rx="16" fill="url(#${gid}-bg)"/>
          ${hairBack}
          <!-- Lab coat shoulders & lapels -->
          <path d="M13 80 L17 61 Q19.5 54 29 52.5 L51 52.5 Q60.5 54 63 61 L67 80 Z" fill="url(#${gid}-coat)" stroke="#64748b" stroke-width="1.6"/>
          <!-- Shirt V-neck -->
          <polygon points="32,52.5 48,52.5 40,68" fill="#e2e8f0"/>
          <!-- Coat lapel fold lines -->
          <path d="M32 52.5 L35.5 64 L40 68 L44.5 64 L48 52.5" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-linejoin="round"/>
          <!-- Neck & chin shadow -->
          <rect x="34.5" y="46.5" width="11" height="9" rx="3" fill="${skinShadow}"/>
          <path d="M34.5 49 Q40 52.5 45.5 49 L45.5 47 L34.5 47 Z" fill="#8b5a3c" opacity="0.22"/>
          ${collarDetail}
          <!-- Ears -->
          <ellipse cx="23.5" cy="35.5" rx="2.6" ry="3.8" fill="${skinShadow}" stroke="${ch.skinStroke}" stroke-width="1"/>
          <ellipse cx="56.5" cy="35.5" rx="2.6" ry="3.8" fill="${skinShadow}" stroke="${ch.skinStroke}" stroke-width="1"/>
          <!-- Head -->
          <ellipse cx="40" cy="34.5" rx="16.2" ry="17.5" fill="url(#${gid}-skin)" stroke="${ch.skinStroke}" stroke-width="1.2"/>
          <!-- Clean retro dot eyes (no mouth) -->
          <circle cx="33.5" cy="35" r="2.3" fill="#1e293b"/>
          <circle cx="46.5" cy="35" r="2.3" fill="#1e293b"/>
          ${hairFront}
          ${faceDetails}
        </g>
      </svg>`;
    }

    function renderCharacterPicker(container, selectedId, clearedLevels = new Set(), opts = {}) {
      const idPrefix = opts.idPrefix || 'start';
      const justUnlockedLevel = opts.justUnlockedLevel || null;
      container.innerHTML = '';
      for (const ch of EF.CHARACTERS) {
        const unlocked = !ch.unlockLevel || clearedLevels.has(ch.unlockLevel);
        const isNew = unlocked && justUnlockedLevel && ch.unlockLevel === justUnlockedLevel;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className =
          'char-btn' +
          (ch.id === selectedId && unlocked ? ' selected' : '') +
          (unlocked ? '' : ' locked') +
          (isNew ? ' newly-unlocked' : '');
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', String(ch.id === selectedId && unlocked));
        btn.disabled = !unlocked;
        btn.title = unlocked ? ch.name : `Clear Level ${ch.unlockLevel} to unlock ${ch.name}`;
        btn.innerHTML = `${isNew ? '<span class="char-new-badge">NEW</span>' : ''}${buildCharacterSVG(ch, idPrefix)}<span>${unlocked ? ch.name : `🔒 Lvl ${ch.unlockLevel}`}</span>`;
        if (unlocked) {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentSelectedCharId = ch.id;
            callbacks.onSelectCharacter(ch.id);
            renderCharacterPicker(container, ch.id, clearedLevels, opts);
            if (container === dom.levelsCharPicker) updateLevelsCharToggle();
          });
        }
        container.appendChild(btn);
      }
    }

    function openStartScreen(unlockedMaxLevel) {
      dom.startBtn.textContent = unlockedMaxLevel > 1 ? `Continue · Level ${unlockedMaxLevel}` : 'Start Game';
      dom.startScreen.hidden = false;
    }

    function closeStartScreen() {
      if (dom.startScreen.hidden) return;
      dom.startScreen.hidden = true;
      callbacks.onStartGame();
    }

    function buildInstructionGraphic(kind) {
      if (kind === 'push-load') {
        return `
          <div class="inst-row">
            <div class="inst-tile h inst-push-nudge"><span class="el-num">1</span><span class="el-symbol">H</span></div>
            <span class="inst-op">→</span>
            <div class="inst-loader">
              <span class="inst-loader-num">1</span>
              <span class="inst-loader-sym">H</span>
              <span class="inst-loader-cnt">0/3</span>
            </div>
            <span class="inst-op">=</span>
            <div class="inst-gate-open">OPEN<br>→</div>
          </div>
        `;
      }
      if (kind === 'push-fuse') {
        return `
          <div class="inst-row">
            <div class="inst-tile h inst-push-nudge"><span class="el-num">1</span><span class="el-symbol">H</span></div>
            <span class="inst-op">→</span>
            <div class="inst-tile h"><span class="el-num">1</span><span class="el-symbol">H</span></div>
            <span class="inst-op">=</span>
            <div class="inst-tile he"><span class="el-num">2</span><span class="el-symbol">He</span></div>
          </div>
        `;
      }
      if (kind === 'pickup-fuse') {
        const touchUI = EF.isTouchUI();
        return `
          <div class="inst-row" style="gap:16px">
            <div class="inst-col">
              <span class="inst-key">${touchUI ? '✋' : 'Space'}</span>
              <span style="font-size:0.76rem;color:#9db0d4;font-weight:700">Pick up / Drop</span>
            </div>
            <div class="inst-row" style="gap:10px">
              <div class="inst-col" style="gap:4px">
                <div class="inst-tile h inst-push-nudge" style="width:52px;height:52px;animation-name:instHover">
                  <span class="el-num">1</span><span class="el-symbol" style="font-size:1.3rem">H</span>
                </div>
                <div class="inst-tile h" style="width:52px;height:52px">
                  <span class="el-num">1</span><span class="el-symbol" style="font-size:1.3rem">H</span>
                </div>
              </div>
              <span class="inst-op">=</span>
              <div class="inst-tile he"><span class="el-num">2</span><span class="el-symbol">He</span></div>
            </div>
          </div>
        `;
      }
      if (kind === 'pickup-float') {
        const ch = EF.CHARACTERS.find((c) => c.id === currentSelectedCharId) || EF.CHARACTERS[0];
        const isRobot = ch.id === 'robot';
        // Compact in-game-style scientist body with raised arms holding He overhead over a real gap tile
        const spriteHead = isRobot
          ? `
            <line x1="28" y1="7" x2="28" y2="12" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
            <circle cx="28" cy="6" r="2.6" fill="#67e8f9"/>
            <rect x="16" y="12" width="24" height="17" rx="5" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
            <rect x="19" y="16" width="18" height="8" rx="3.5" fill="#0b1220"/>
            <circle cx="24" cy="20" r="2.1" fill="#22d3ee"/>
            <circle cx="32" cy="20" r="2.1" fill="#22d3ee"/>
          `
          : `
            ${ch.id === 'male-einstein' ? '<circle cx="15" cy="19" r="6" fill="#f8fafc"/><circle cx="41" cy="19" r="6" fill="#f8fafc"/><circle cx="21" cy="12" r="6" fill="#f8fafc"/><circle cx="28" cy="10" r="6.5" fill="#f8fafc"/><circle cx="35" cy="12" r="6" fill="#f8fafc"/>' : ''}
            ${ch.id === 'female-bob' ? `<ellipse cx="28" cy="9" rx="6.5" ry="4.5" fill="${ch.hair}"/><ellipse cx="28" cy="20" rx="12" ry="10" fill="${ch.hair}"/>` : ''}
            ${ch.id === 'female-pony' ? `<ellipse cx="38" cy="22" rx="5" ry="7.5" fill="${ch.hair}" transform="rotate(-15 38 22)"/>` : ''}
            ${ch.id === 'male-classic' ? `<rect x="15" y="13" width="26" height="20" rx="8" fill="#4a3c34"/>` : ''}
            <circle cx="28" cy="20" r="10.5" fill="${ch.skin}" stroke="${ch.skinStroke}" stroke-width="1.3"/>
            ${ch.id !== 'male-einstein' ? `<path d="M17.5 19 A10.5 10.5 0 0 1 38.5 19 Q33 14 28 14.5 Q23 14 17.5 19 Z" fill="${ch.hair}"/>` : ''}
            <ellipse cx="24.2" cy="20.5" rx="2.1" ry="1.8" fill="#ffffff"/>
            <ellipse cx="31.8" cy="20.5" rx="2.1" ry="1.8" fill="#ffffff"/>
            <circle cx="24.3" cy="20.6" r="1.2" fill="#1e293b"/>
            <circle cx="31.7" cy="20.6" r="1.2" fill="#1e293b"/>
            ${ch.id === 'male-einstein' ? '<ellipse cx="28" cy="25.2" rx="5.8" ry="2" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.7"/>' : ''}
            ${ch.id === 'maxwell' ? `<path d="M19.5 23.5 Q20 32.5 28 33.5 Q36 32.5 36.5 23.5 Q32.5 27.5 28 27.5 Q23.5 27.5 19.5 23.5 Z" fill="${ch.hair}"/>` : ''}
            ${ch.id === 'male-classic' ? '<path d="M19 23.5 Q19 35 28 36.5 Q37 35 37 23.5 Q33 27.5 28 27.5 Q23 27.5 19 23.5 Z" fill="#635147"/>' : ''}
          `;
        return `
          <div class="inst-row">
            <div class="inst-float-scene">
              <div class="inst-floor-strip">
                <div class="inst-floor-cell"></div>
                <div class="inst-floor-cell gap"></div>
                <div class="inst-floor-cell"></div>
              </div>
              <div class="inst-aura"></div>
              <div class="inst-floater">
                <div class="inst-tile he" style="width:42px;height:42px;padding-top:7px;border-radius:9px;margin-bottom:-6px;position:relative;z-index:2">
                  <span class="el-num" style="font-size:0.55rem;top:3px;left:5px">2</span>
                  <span class="el-symbol" style="font-size:1.05rem">He</span>
                </div>
                <svg width="56" height="52" viewBox="0 0 56 52" aria-hidden="true">
                  <!-- Raised arms holding He overhead -->
                  <line x1="15" y1="34" x2="12" y2="8" stroke="${isRobot ? '#94a3b8' : '#e2e8f0'}" stroke-width="5.5" stroke-linecap="round"/>
                  <line x1="41" y1="34" x2="44" y2="8" stroke="${isRobot ? '#94a3b8' : '#e2e8f0'}" stroke-width="5.5" stroke-linecap="round"/>
                  <!-- Feet -->
                  <circle cx="22" cy="47" r="4" fill="#1e293b"/>
                  <circle cx="34" cy="47" r="4" fill="#1e293b"/>
                  <!-- Lab coat / chassis -->
                  <rect x="15" y="29" width="26" height="17" rx="6" fill="${isRobot ? '#cbd5e1' : '#f8fafc'}" stroke="${isRobot ? '#475569' : '#64748b'}" stroke-width="1.6"/>
                  ${isRobot ? '<circle cx="28" cy="38" r="3.4" fill="#22d3ee"/>' : `<rect x="26" y="31" width="4" height="10" rx="1" fill="${ch.tie}"/>`}
                  ${spriteHead}
                </svg>
              </div>
            </div>
          </div>
        `;
      }
      if (kind === 'turn-drop') {
        return `
          <div class="inst-col" style="gap:8px">
            <span class="inst-op" style="color:#5cd3ff;font-size:1.6rem;line-height:1">↶</span>
            <div class="inst-row" style="gap:10px">
              <div class="inst-tile" style="--tile-bg1:#bbf7d0;--tile-bg2:#16a34a;--tile-fg:#052e16;width:54px;height:54px;opacity:0.42;border-style:dashed">
                <span class="el-num">12</span><span class="el-symbol" style="font-size:1.25rem">Mg</span>
              </div>
              <div style="width:54px;height:54px;border-radius:11px;border:2.5px solid #5cd3ff;background:rgba(92,211,255,0.14);display:grid;place-items:center;color:#5cd3ff;font-size:1.35rem;font-weight:900">
                ◀
              </div>
              <div class="inst-tile inst-hover-soft" style="--tile-bg1:#bbf7d0;--tile-bg2:#16a34a;--tile-fg:#052e16;width:54px;height:54px">
                <span class="el-num">12</span><span class="el-symbol" style="font-size:1.25rem">Mg</span>
              </div>
            </div>
          </div>
        `;
      }
      if (kind === 'silicon-terminal') {
        return `
          <div class="inst-row" style="gap:14px">
            <div class="inst-tile si inst-push-nudge" style="width:56px;height:56px">
              <span class="el-num">14</span><span class="el-symbol" style="font-size:1.35rem">Si</span>
            </div>
            <span class="inst-op">→</span>
            <div class="inst-terminal">
              <span class="inst-term-num">14</span>
              <span class="inst-term-sym">Si</span>
              <span class="inst-term-tag">💻 ON</span>
            </div>
          </div>
        `;
      }
      if (kind === 'robot-control') {
        const touchUI = EF.isTouchUI();
        return `
          <div class="inst-row" style="gap:16px">
            <div class="inst-row" style="gap:8px">
              <svg width="58" height="52" viewBox="0 0 64 56" class="inst-push-nudge" aria-hidden="true">
                <rect x="6" y="6" width="32" height="10" rx="3" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
                <rect x="6" y="40" width="32" height="10" rx="3" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
                <rect x="10" y="14" width="28" height="28" rx="6" fill="#cbd5e1" stroke="#38bdf8" stroke-width="2"/>
                <circle cx="24" cy="28" r="6" fill="#0f172a"/>
                <circle cx="24" cy="28" r="3.6" fill="#22d3ee"/>
                <line x1="38" y1="20" x2="45" y2="20" stroke="#94a3b8" stroke-width="3"/>
                <line x1="38" y1="36" x2="45" y2="36" stroke="#94a3b8" stroke-width="3"/>
                <rect x="44" y="8" width="10" height="40" rx="3" fill="#f59e0b" stroke="#1e293b" stroke-width="1.5"/>
              </svg>
              <div class="inst-tile be" style="width:52px;height:52px">
                <span class="el-num">4</span><span class="el-symbol" style="font-size:1.25rem">Be</span>
              </div>
            </div>
            <div class="inst-col" style="gap:4px">
              <span class="inst-key">${touchUI ? '✋' : 'Space'}</span>
              <span style="font-size:0.72rem;color:#9db0d4;font-weight:700">Exit Bot</span>
            </div>
          </div>
        `;
      }
      if (kind === 'conveyor-ride') {
        const ch = EF.CHARACTERS.find((c) => c.id === currentSelectedCharId) || EF.CHARACTERS[0];
        const isRobot = ch.id === 'robot';
        return `
          <div class="inst-col" style="gap:6px">
            <svg width="56" height="50" viewBox="0 0 56 50" class="inst-zip-right" aria-hidden="true">
              <circle cx="22" cy="45" r="4" fill="#1e293b"/>
              <circle cx="34" cy="45" r="4" fill="#1e293b"/>
              <rect x="15" y="27" width="26" height="17" rx="6" fill="${isRobot ? '#cbd5e1' : '#f8fafc'}" stroke="${isRobot ? '#475569' : '#64748b'}" stroke-width="1.6"/>
              ${isRobot ? '<circle cx="28" cy="36" r="3.4" fill="#22d3ee"/>' : `<rect x="26" y="29" width="4" height="10" rx="1" fill="${ch.tie}"/>`}
              ${isRobot
                ? `<rect x="19" y="10" width="18" height="15" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>
                   <rect x="22" y="14" width="12" height="5" rx="2" fill="#0f172a"/>
                   <circle cx="25" cy="16.5" r="1.4" fill="#38bdf8"/>
                   <circle cx="31" cy="16.5" r="1.4" fill="#38bdf8"/>`
                : `<circle cx="28" cy="18" r="9.5" fill="${ch.skin}" stroke="${ch.skinStroke}" stroke-width="1.2"/>
                   <path d="M18.5 17 A9.5 9.5 0 0 1 37.5 17 Q33 11 28 11 Q23 11 18.5 17 Z" fill="${ch.hair}"/>
                   <circle cx="24.5" cy="18.5" r="1.2" fill="#1e293b"/>
                   <circle cx="31.5" cy="18.5" r="1.2" fill="#1e293b"/>`
              }
            </svg>
            <div class="inst-belt" style="width:170px">
              <div class="inst-belt-track">
                <span>›</span><span>›</span><span>›</span><span>›</span><span>›</span>
              </div>
            </div>
          </div>
        `;
      }
      if (kind === 'conveyor-drop') {
        return `
          <div class="inst-col" style="gap:10px">
            <div class="inst-tile inst-push-nudge" style="--tile-bg1:#e2e8f0;--tile-bg2:#94a3b8;--tile-fg:#0f172a;width:54px;height:54px;animation-name:instHover">
              <span class="el-num">13</span><span class="el-symbol" style="font-size:1.35rem">Al</span>
            </div>
            <span class="inst-op" style="font-size:1.15rem;line-height:1">↓</span>
            <div class="inst-belt" style="width:170px">
              <div class="inst-belt-track" style="animation-direction:reverse">
                <span>‹</span><span>‹</span><span>‹</span><span>‹</span><span>‹</span>
              </div>
            </div>
          </div>
        `;
      }
      if (kind === 'conveyor') {
        return `
          <div class="inst-col" style="gap:14px">
            <div class="inst-row" style="gap:10px">
              <div class="inst-tile li inst-push-nudge" style="width:52px;height:52px">
                <span class="el-num">3</span><span class="el-symbol" style="font-size:1.3rem">Li</span>
              </div>
              <span class="inst-op">→</span>
              <div class="inst-battery">
                <span class="inst-bat-num">3</span>
                <span class="inst-bat-sym">Li</span>
                <span class="inst-bat-bolt">⚡ ON</span>
              </div>
            </div>
            <div class="inst-belt">
              <div class="inst-belt-track">
                <span>›</span><span>›</span><span>›</span><span>›</span><span>›</span>
              </div>
            </div>
          </div>
        `;
      }
      if (kind === 'portal') {
        return `
          <div class="inst-row" style="gap:18px">
            <div class="inst-portal">
              <div class="inst-portal-ring"></div>
              <div class="inst-portal-core"></div>
            </div>
            <div class="inst-portal-bridge">
              <span class="inst-warp-arc">⤳</span>
              <div class="inst-wall-bar"></div>
            </div>
            <div class="inst-portal">
              <div class="inst-portal-ring"></div>
              <div class="inst-portal-core"></div>
            </div>
          </div>
        `;
      }
      if (kind === 'weight-tip') {
        return `
          <div class="inst-row" style="gap:12px">
            <div class="inst-tile h inst-zip-right" style="width:48px;height:48px;border-radius:10px">
              <span class="el-num">1</span><span class="el-symbol" style="font-size:1.25rem">H</span>
            </div>
            <span class="inst-op" style="color:#5cd3ff">»</span>
            <div class="inst-tile c" style="width:74px;height:74px;border-radius:14px">
              <span class="el-num">6</span><span class="el-symbol" style="font-size:1.8rem">C</span>
            </div>
            <span class="inst-op">=</span>
            <div class="inst-tile n" style="width:68px;height:68px;border-radius:13px">
              <span class="el-num">7</span><span class="el-symbol" style="font-size:1.65rem">N</span>
            </div>
          </div>
        `;
      }
      if (kind === 'carbon-boost') {
        return `
          <div class="inst-row" style="gap:16px">
            <span class="inst-op" style="color:#5cd3ff">» »</span>
            <div class="inst-tile c inst-zip-right" style="width:72px;height:72px;border-radius:14px">
              <span class="el-num">6</span><span class="el-symbol" style="font-size:1.8rem">C</span>
            </div>
            <div class="inst-col" style="gap:4px">
              <span class="inst-key" style="border-color:#5cd3ff;color:#bae6fd">135%</span>
              <span style="font-size:0.74rem;color:#9db0d4;font-weight:700">SPEED</span>
            </div>
          </div>
        `;
      }
      if (kind === 'neon-light') {
        return `
          <div class="inst-dark-scene">
            <div class="inst-dark-glow"></div>
            <div class="inst-tile ne inst-hover-soft" style="width:62px;height:62px;border-radius:13px;position:relative;z-index:2">
              <span class="el-num">10</span><span class="el-symbol" style="font-size:1.45rem">Ne</span>
            </div>
          </div>
        `;
      }
      if (kind === 'oxygen-vac') {
        return `
          <div class="inst-vac-scene">
            <div class="inst-o-bubble">
              <div class="inst-tile o" style="width:52px;height:52px;border-radius:11px">
                <span class="el-num">8</span><span class="el-symbol" style="font-size:1.35rem">O</span>
              </div>
            </div>
          </div>
        `;
      }
      if (kind === 'sodium-water') {
        return `
          <div class="inst-col" style="gap:0;align-items:center">
            <div class="inst-tile inst-hover-soft" style="--tile-bg1:#fecdd3;--tile-bg2:#e11d48;--tile-fg:#310410;width:58px;height:58px;border-radius:12px;margin-bottom:-8px;position:relative;z-index:2">
              <span class="el-num">11</span><span class="el-symbol" style="font-size:1.4rem">Na</span>
            </div>
            <div style="width:170px;height:28px;border-radius:10px;background:linear-gradient(180deg,#0284c7,#082f49);border:1.5px solid rgba(125,211,252,0.55);display:flex;align-items:center;justify-content:space-around;color:rgba(186,230,253,0.75);font-size:1rem;letter-spacing:4px">
              <span>≈</span><span>≈</span><span>≈</span>
            </div>
          </div>
        `;
      }
      if (kind === 'sulfur-blast') {
        return `
          <div class="inst-row" style="gap:12px">
            <div class="inst-tile inst-push-nudge" style="--tile-bg1:#fef08a;--tile-bg2:#ca8a04;--tile-fg:#2a1d00;width:56px;height:56px;border-radius:12px">
              <span class="el-num">16</span><span class="el-symbol" style="font-size:1.45rem">S</span>
            </div>
            <span class="inst-op" style="color:#fef08a">💥</span>
            <div style="width:54px;height:56px;border-radius:8px;background:#78350f;border:2px solid #3b1706;display:flex;flex-direction:column;justify-content:space-evenly;padding:4px;position:relative;overflow:hidden">
              <div style="height:10px;background:#92400e;border:1px solid #3b1706;transform:rotate(-2deg)"></div>
              <div style="height:10px;background:#9a3412;border:1px solid #3b1706;transform:rotate(2deg)"></div>
              <div style="height:10px;background:#b45309;border:1px solid #3b1706;transform:rotate(-1deg)"></div>
            </div>
          </div>
        `;
      }
      if (kind === 'chlorine-pool') {
        return `
          <div class="inst-row" style="gap:12px">
            <div class="inst-tile inst-hover-soft" style="--tile-bg1:#d9f99d;--tile-bg2:#65a30d;--tile-fg:#1a2e05;width:54px;height:54px;border-radius:12px">
              <span class="el-num">17</span><span class="el-symbol" style="font-size:1.35rem">Cl</span>
            </div>
            <span class="inst-op" style="color:#a7f3d0">→</span>
            <div style="display:flex;border-radius:10px;overflow:hidden;border:1.5px solid rgba(125,211,252,0.5)">
              <div style="width:54px;height:40px;background:linear-gradient(180deg,#15803d,#052e16);display:grid;place-items:center;color:#bef264;font-size:1rem">≈</div>
              <div style="width:54px;height:40px;background:linear-gradient(180deg,#0284c7,#082f49);display:grid;place-items:center;color:#bae6fd;font-size:1rem">≈</div>
            </div>
          </div>
        `;
      }
      return '';
    }

    function openInstructionModal(instruction) {
      if (!instruction) return;
      dom.instructionGraphic.innerHTML = buildInstructionGraphic(instruction.kind);
      dom.instructionText.innerHTML = EF.isTouchUI()
        ? instruction.text.replace(/Press Space/g, 'Tap ✋')
        : instruction.text;
      callbacks.onModalOpen({ keepMusic: true });
      dom.instructionModal.hidden = false;
    }

    function closeInstructionModal() {
      dom.instructionModal.hidden = true;
      callbacks.onModalClose();
    }

    function showToast(msg, variant = '') {
      dom.toast.textContent = msg;
      dom.toast.className = 'toast' + (variant ? ' ' + variant : '');
      dom.toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        dom.toast.hidden = true;
      }, 2300);
    }

    function clearDiscoverySplash() {
      clearTimeout(discoverTimer);
      dom.discoverSplash.hidden = true;
    }

    function showDiscoverySplash(el, onDone) {
      dom.discoverSplash.style.setProperty('--discover-color', el.bg1);
      dom.discoverSplash.style.setProperty('--discover-glow', el.glow);
      dom.discoverTile.style.setProperty('--tile-bg1', el.bg1);
      dom.discoverTile.style.setProperty('--tile-bg2', el.bg2);
      dom.discoverTile.style.setProperty('--tile-fg', el.fg);
      dom.discoverTile.innerHTML = `<span class="el-num">${el.z}</span><span class="el-symbol">${el.sym}</span><span class="el-name">${el.name}</span>`;
      dom.discoverTitle.textContent = `You discovered ${el.name}!`;

      dom.discoverSplash.hidden = true;
      void dom.discoverSplash.offsetWidth;
      dom.discoverSplash.hidden = false;

      clearTimeout(discoverTimer);
      discoverTimer = setTimeout(() => {
        dom.discoverSplash.hidden = true;
        if (onDone) onDone();
      }, onDone ? 1600 : 2000);
    }

    function renderHUD({ level, allowPickup, carrying, speedPct, soundEnabled, controllingBot }) {
      const Z = EF.Z;
      const pickupOn = allowPickup !== undefined ? allowPickup : Boolean(level.allowPickup);
      dom.levelSubtitle.textContent = `Level ${level.id} · ${level.title}`;

      if (controllingBot) {
        dom.carryChip.className = 'hud-pill carry-pill is-bot';
        dom.carryBadge.className = 'carry-badge';
        dom.carryBadge.removeAttribute('style');
        dom.carryBadge.textContent = '🤖';
        dom.carryLabel.textContent = 'Remote Bot';
        dom.carryChip.setAttribute('data-tooltip', 'Controlling bulldozer bot — press Space to exit');
        dom.carryChip.setAttribute('aria-label', 'Controlling remote bot');

        dom.speedChip.className = 'hud-pill speed-pill is-bot';
        dom.speedValue.textContent = 'Push';
        dom.speedChip.setAttribute('data-tooltip', 'Bulldozer bot — push-only mode');
        dom.speedChip.setAttribute('aria-label', 'Push-only mode');
      } else {
        if (carrying !== null) {
          const el = EF.ELEMENTS[carrying];
          const activePowerLabel =
            carrying === Z.He ? 'Float' :
            carrying === Z.C ? 'Boost' :
            carrying === Z.O ? 'Air Suit' :
            carrying === Z.Ne ? 'Lantern' :
            carrying === Z.Na ? 'Water Float' :
            el.name;
          dom.carryChip.className = 'hud-pill carry-pill carrying';
          dom.carryBadge.className = 'carry-badge el-mini';
          dom.carryBadge.style.setProperty('--tile-bg1', el.bg1);
          dom.carryBadge.style.setProperty('--tile-bg2', el.bg2);
          dom.carryBadge.style.setProperty('--tile-fg', el.fg);
          dom.carryBadge.textContent = el.sym;
          dom.carryLabel.textContent = activePowerLabel;
          const carryTip = el.power
            ? `Carrying ${el.name} (${el.z}) — ${el.power}`
            : `Carrying ${el.name} (${el.z})`;
          dom.carryChip.setAttribute('data-tooltip', carryTip);
          dom.carryChip.setAttribute('aria-label', carryTip);
        } else {
          dom.carryChip.className = 'hud-pill carry-pill';
          dom.carryBadge.className = 'carry-badge';
          dom.carryBadge.removeAttribute('style');
          dom.carryBadge.textContent = '✋';
          dom.carryLabel.textContent = 'Hands Free';
          const emptyTip = pickupOn
            ? 'Hands free — press Space near an element to lift'
            : 'Hands free — push elements to move or fuse';
          dom.carryChip.setAttribute('data-tooltip', emptyTip);
          dom.carryChip.setAttribute('aria-label', emptyTip);
        }

        const speedClass =
          speedPct > 100 ? ' is-boost' :
          speedPct < 100 ? ' is-slow' : '';
        dom.speedChip.className = 'hud-pill speed-pill' + speedClass;
        dom.speedValue.textContent = `${speedPct}%`;
        const speedTip =
          speedPct > 100 ? `Walk speed: ${speedPct}% — Carbon Fiber boost!` :
          speedPct < 100 ? `Walk speed: ${speedPct}% — heavier elements slow you down` :
          'Walk speed: 100%';
        dom.speedChip.setAttribute('data-tooltip', speedTip);
        dom.speedChip.setAttribute('aria-label', speedTip);
      }

      dom.actionKeyWrap.hidden = !pickupOn;
      if (dom.touchActionBtn) {
        dom.touchActionBtn.hidden = !pickupOn;
        dom.touchActionBtn.classList.toggle('carrying', carrying !== null || Boolean(controllingBot));
      }

      dom.soundBtn.setAttribute('aria-pressed', String(soundEnabled));
      if (dom.settingsSoundBtn) {
        dom.settingsSoundBtn.textContent = soundEnabled ? 'Toggle Sound Off' : 'Toggle Sound On';
      }
      dom.soundIcon.innerHTML = soundEnabled
        ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="display:block">
            <path d="M9 18V6l11-2v12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="6.5" cy="18" r="2.5" fill="currentColor"/>
            <circle cx="17.5" cy="16" r="2.5" fill="currentColor"/>
          </svg>`
        : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="display:block">
            <g opacity="0.55">
              <path d="M9 18V6l11-2v12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="6.5" cy="18" r="2.5" fill="currentColor"/>
              <circle cx="17.5" cy="16" r="2.5" fill="currentColor"/>
            </g>
            <circle cx="12" cy="12" r="9.5" stroke="#ff6b81" stroke-width="2"/>
            <line x1="5.4" y1="5.4" x2="18.6" y2="18.6" stroke="#ff6b81" stroke-width="2.2" stroke-linecap="round"/>
          </svg>`;
    }

    function setActionHint(text) {
      if (text === lastActionHint) return;
      lastActionHint = text;
      dom.actionHint.textContent = text;
      if (!dom.touchActionLabel) return;
      if (text.startsWith('Exit Bot')) {
        dom.touchActionLabel.textContent = 'Exit Bot';
      } else if (text.startsWith('Use Bot')) {
        dom.touchActionLabel.textContent = 'Use Bot';
      } else if (text.startsWith('Fuse')) {
        dom.touchActionLabel.textContent = 'Fuse';
      } else if (text.startsWith('Load')) {
        dom.touchActionLabel.textContent = 'Load';
      } else if (text.startsWith('Pick up ·')) {
        dom.touchActionLabel.textContent = 'Grab';
      } else if (text.startsWith('Pick up')) {
        dom.touchActionLabel.textContent = 'Pick up';
      } else {
        dom.touchActionLabel.textContent = 'Drop';
      }
    }

    let discoveredList = [1];
    let currentInfoZ = null;

    function renderDiscovery(discoveredSet) {
      discoveredList = [...discoveredSet].sort((a, b) => a - b);
      dom.discoveryCount.textContent = `${discoveredSet.size} / ${EF.MAX_ELEMENT_Z}`;
      dom.discoveryStrip.innerHTML = '';
      for (let z = 1; z <= EF.MAX_ELEMENT_Z; z++) {
        const el = EF.ELEMENTS[z];
        const found = discoveredSet.has(z);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'disc-chip' + (found ? ' found' : '');
        btn.title = found ? `${el.name} (#${z})` : `Undiscovered (#${z})`;
        if (found) {
          btn.style.setProperty('--tile-bg1', el.bg1);
          btn.style.setProperty('--tile-bg2', el.bg2);
          btn.style.setProperty('--tile-fg', el.fg);
          btn.addEventListener('click', () => openInfoModal(z));
        } else {
          btn.disabled = true;
        }
        btn.innerHTML = `<span class="dc-num">${z}</span><span class="dc-sym">${found ? el.sym : '?'}</span>`;
        dom.discoveryStrip.appendChild(btn);
      }
    }

    function openInfoModal(z) {
      currentInfoZ = z;
      const el = EF.ELEMENTS[z];
      dom.infoTile.style.setProperty('--tile-bg1', el.bg1);
      dom.infoTile.style.setProperty('--tile-bg2', el.bg2);
      dom.infoTile.style.setProperty('--tile-fg', el.fg);
      dom.infoTile.innerHTML = `<span class="el-num">${el.z}</span><span class="el-symbol">${el.sym}</span><span class="el-name">${el.name}</span>`;
      dom.infoTitle.textContent = el.name;
      dom.infoMeta.textContent = `Atomic #${el.z} · ${el.catLabel}`;
      dom.infoFact.textContent = el.fact;
      if (el.power) {
        dom.infoRecipes.textContent = `Lab Ability: ${el.power}`;
        dom.infoRecipes.hidden = false;
      } else {
        dom.infoRecipes.hidden = true;
      }

      const idx = discoveredList.indexOf(z);
      const hasMulti = discoveredList.length > 1 && idx !== -1;
      dom.infoNav.hidden = !hasMulti;
      if (hasMulti) {
        const prevZ = idx > 0 ? discoveredList[idx - 1] : null;
        const nextZ = idx < discoveredList.length - 1 ? discoveredList[idx + 1] : null;
        dom.infoPrev.disabled = prevZ === null;
        dom.infoNext.disabled = nextZ === null;
        dom.infoPrev.textContent = prevZ !== null ? `‹ ${EF.ELEMENTS[prevZ].sym} (${prevZ})` : '‹ Prev';
        dom.infoNext.textContent = nextZ !== null ? `${EF.ELEMENTS[nextZ].sym} (${nextZ}) ›` : 'Next ›';
        dom.infoPos.textContent = `${idx + 1} / ${discoveredList.length}`;
      }

      dom.infoModal.hidden = false;
    }

    function stepInfoModal(delta) {
      if (dom.infoModal.hidden || currentInfoZ === null) return;
      const idx = discoveredList.indexOf(currentInfoZ);
      if (idx === -1) return;
      const nextIdx = idx + delta;
      if (nextIdx >= 0 && nextIdx < discoveredList.length) {
        openInfoModal(discoveredList[nextIdx]);
      }
    }

    function closeLevelsModal() {
      const wasIntro = levelsModalMode === 'intro';
      dom.levelsModal.hidden = true;
      if (wasIntro && pendingInstruction) {
        const inst = pendingInstruction;
        pendingInstruction = null;
        openInstructionModal(inst);
        return;
      }
      callbacks.onModalClose();
    }

    function openLevelsModal(mode, state) {
      levelsModalMode = mode;
      const isIntro = mode === 'intro';
      const currentLvl = EF.LEVELS[state.levelIndex];
      pendingInstruction = isIntro && currentLvl.instruction ? currentLvl.instruction : null;
      dom.levelsTitle.textContent = isIntro ? '' : 'Choose Room';
      dom.levelsTitle.hidden = isIntro;
      dom.levelsClose.hidden = isIntro;
      dom.levelsFooter.className = 'levels-footer' + (isIntro ? ' is-intro' : '');
      dom.levelsFooter.textContent = isIntro
        ? `Level ${currentLvl.id}`
        : 'Select a filled element to jump to its room.';
      dom.levelsPlayBtn.hidden = !isIntro;
      if (isIntro) {
        dom.levelsPlayBtn.textContent = `Start Level ${currentLvl.id}`;
      }
      currentSelectedCharId = state.characterId;
      levelsCharJustUnlocked = isIntro
        ? EF.CHARACTERS.find((c) => c.unlockLevel === currentLvl.id - 1 && state.clearedLevels.has(c.unlockLevel)) || null
        : null;
      levelsCharExpanded = (isIntro && currentLvl.id === 1) || Boolean(levelsCharJustUnlocked);
      renderCharacterPicker(dom.levelsCharPicker, state.characterId, state.clearedLevels, {
        idPrefix: 'lvl',
        justUnlockedLevel: levelsCharJustUnlocked ? levelsCharJustUnlocked.unlockLevel : null
      });
      updateLevelsCharToggle();

      const levelByZ = new Map(EF.LEVELS.map((lvl, idx) => [lvl.tableZ, { lvl, idx }]));
      dom.levelsGrid.innerHTML = '';

      for (const [z, sym, col, row] of EF.PTABLE_LAYOUT) {
        const entry = levelByZ.get(z);
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'pt-cell';
        cell.style.gridColumn = String(col);
        cell.style.gridRow = String(row);
        cell.innerHTML = `<span class="pt-num">${z}</span><span class="pt-sym">${entry ? sym : ''}</span>`;

        if (entry) {
          const el = EF.ELEMENTS[z];
          cell.style.setProperty('--tile-bg1', el.bg1);
          cell.style.setProperty('--tile-bg2', el.bg2);
          cell.style.setProperty('--tile-fg', el.fg);
          cell.style.setProperty('--tile-glow', el.glow);
          cell.title = `Level ${entry.lvl.id} · ${entry.lvl.title}`;

          const isCurrent = entry.idx === state.levelIndex;
          const isUnlocked = entry.lvl.id <= state.unlockedMaxLevel || state.clearedLevels.has(entry.lvl.id);
          if (isIntro) {
            if (isCurrent) {
              cell.classList.add('intro-highlight');
              cell.addEventListener('click', closeLevelsModal);
            } else if (state.seenLevels.has(entry.lvl.id) || state.clearedLevels.has(entry.lvl.id)) {
              cell.classList.add('filled');
              cell.disabled = true;
            } else {
              cell.disabled = true;
            }
          } else if (isUnlocked) {
            cell.classList.add('filled');
            if (isCurrent) cell.classList.add('active');
            cell.addEventListener('mouseenter', () => {
              dom.levelsFooter.textContent = `Level ${entry.lvl.id} · ${entry.lvl.title}`;
            });
            cell.addEventListener('mouseleave', () => {
              dom.levelsFooter.textContent = 'Select a filled element to jump to its room.';
            });
            cell.addEventListener('click', (e) => {
              e.stopPropagation();
              dom.levelsModal.hidden = true;
              callbacks.onSelectLevel(entry.idx);
            });
          } else {
            cell.title = `Level ${entry.lvl.id} · Locked`;
            cell.disabled = true;
          }
        } else {
          cell.title = `${sym} (#${z}) — Coming soon`;
          cell.disabled = true;
        }

        dom.levelsGrid.appendChild(cell);
      }

      callbacks.onModalOpen();
      dom.levelsModal.hidden = false;
    }

    let notesActiveTab = 'powers';
    let lastNotesState = null;

    function closeNotesModal() {
      dom.notesModal.hidden = true;
      callbacks.onModalClose();
    }

    const POWER_SUMMARIES = {
      2: 'Lets you float across gaps.',
      3: 'Powers batteries to turn on conveyor belts.',
      6: 'Gives you a 135% speed boost.',
      8: 'Lets you breathe inside vacuum rooms.',
      10: 'Lights up dark rooms like a lantern.',
      11: 'Lets you float across water.',
      14: 'Powers terminals to control bulldozer bots.',
      16: 'Blasts open rickety wooden doors.',
      17: 'Purifies toxic green water into safe water.'
    };

    function renderNotesList() {
      if (!lastNotesState) return;
      const state = lastNotesState;
      const touchUI = EF.isTouchUI();
      const currentLvl = EF.LEVELS[state.levelIndex];
      const powerEntries = [];
      const tipEntries = [];

      for (const lvl of EF.LEVELS) {
        const el = EF.ELEMENTS[lvl.tableZ];
        const unlockedStart =
          lvl.instruction &&
          (state.seenLevels.has(lvl.id) || state.clearedLevels.has(lvl.id) || (currentLvl && lvl.id === currentLvl.id));
        if (unlockedStart) {
          tipEntries.push({
            tag: 'Lab Tip',
            kind: lvl.instruction.kind,
            text: lvl.instruction.text
          });
        }
        const unlockedPower =
          lvl.discoverInstruction &&
          el &&
          (state.seenDiscoverInstructions.has(lvl.id) || state.discovered.has(lvl.tableZ));
        if (unlockedPower) {
          powerEntries.push({
            el,
            text: POWER_SUMMARIES[el.z] || el.power || lvl.discoverInstruction.text
          });
        }
      }

      const isPowers = notesActiveTab === 'powers';
      dom.notesTabPowers.classList.toggle('is-active', isPowers);
      dom.notesTabPowers.setAttribute('aria-selected', String(isPowers));
      dom.notesTabTips.classList.toggle('is-active', !isPowers);
      dom.notesTabTips.setAttribute('aria-selected', String(!isPowers));

      if (isPowers) {
        if (powerEntries.length === 0) {
          dom.notesList.innerHTML = `<p class="notes-empty">No element powers unlocked yet — fuse new elements to discover their abilities!</p>`;
        } else {
          dom.notesList.innerHTML = powerEntries
            .map(({ el, text }) => `
              <div class="note-power-row">
                <div class="note-el-tile" style="--tile-bg1:${el.bg1};--tile-bg2:${el.bg2};--tile-fg:${el.fg}" aria-hidden="true">
                  <span class="el-num">${el.z}</span>
                  <span class="el-symbol">${el.sym}</span>
                </div>
                <div class="note-body">
                  <span class="note-power-name">${el.name}</span>
                  <p class="note-text">${text}</p>
                </div>
              </div>
            `)
            .join('');
        }
        return;
      }

      if (tipEntries.length === 0) {
        dom.notesList.innerHTML = `<p class="notes-empty">No lab tips logged yet — explore rooms to collect tips!</p>`;
      } else {
        dom.notesList.innerHTML = tipEntries
          .map((e) => {
            const cleanText = e.text.replace(/<br\s*\/?>/gi, ' ');
            const text = touchUI ? cleanText.replace(/Press Space/g, 'Tap ✋') : cleanText;
            return `
              <div class="note-entry">
                <div class="note-graphic" aria-hidden="true">${buildInstructionGraphic(e.kind)}</div>
                <p class="note-text">${text}</p>
              </div>
            `;
          })
          .join('');
      }
    }

    function openNotesModal(state) {
      lastNotesState = state;
      notesActiveTab = 'powers';
      renderNotesList();
      callbacks.onModalOpen();
      dom.notesModal.hidden = false;
    }

    function closeItemsModal() {
      dom.itemsModal.hidden = true;
      callbacks.onModalClose();
    }

    let itemDetailOnContinue = null;

    function closeItemDetailModal() {
      dom.itemDetailModal.hidden = true;
      const cb = itemDetailOnContinue;
      itemDetailOnContinue = null;
      if (cb) {
        cb();
        return;
      }
      if (!isAnyModalOpen()) callbacks.onModalClose();
    }

    function openItemDetailModal(z, opts = {}) {
      const el = EF.ELEMENTS[z];
      if (!el || !el.item) return;
      const newly = Boolean(opts.newlyCollected);
      itemDetailOnContinue = typeof opts.onContinue === 'function' ? opts.onContinue : null;

      dom.itemDetailKicker.hidden = !newly;
      dom.itemDetailIconWrap.style.setProperty('--item-accent', el.bg1);
      dom.itemDetailIconWrap.style.setProperty('--item-glow', el.glow);
      const itemSvg = EF.getItemSVG ? EF.getItemSVG(el.item.id) : null;
      if (itemSvg) {
        dom.itemDetailIcon.innerHTML = itemSvg;
      } else {
        dom.itemDetailIcon.textContent = el.item.icon;
      }
      dom.itemDetailName.textContent = el.item.name;
      dom.itemDetailEl.style.setProperty('--tile-bg1', el.bg1);
      dom.itemDetailEl.style.setProperty('--tile-bg2', el.bg2);
      dom.itemDetailEl.style.setProperty('--tile-fg', el.fg);
      dom.itemDetailEl.textContent = `${el.sym} (${el.z}) · ${el.name}`;
      dom.itemDetailDesc.textContent = el.item.desc;
      dom.itemDetailAction.textContent = newly ? 'Continue →' : 'Close';

      callbacks.onModalOpen();
      dom.itemDetailModal.hidden = false;
    }

    function openItemsModal(state) {
      const itemElements = EF.ELEMENTS.filter((el) => el && el.item);
      const collected = state && state.collectedItems ? state.collectedItems : new Set();
      const foundCount = itemElements.filter((el) => collected.has(el.z)).length;

      dom.itemsChest.innerHTML = '';
      dom.itemsFootnote.textContent =
        foundCount === 0
          ? 'Complete room loaders to fabricate and collect items.'
          : 'Click any collected item to inspect it.';

      for (const el of itemElements) {
        const has = collected.has(el.z);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'inv-slot' + (has ? ' collected' : '');
        if (has) {
          btn.style.setProperty('--item-accent', el.bg1);
          btn.style.setProperty('--item-glow', el.glow);
          btn.title = `${el.item.name} (${el.sym} ${el.z})`;
          btn.setAttribute('aria-label', `${el.item.name}, made from ${el.name}`);
          const itemSvg = EF.getItemSVG ? EF.getItemSVG(el.item.id) : null;
          btn.innerHTML = itemSvg
            ? `<span class="item-svg-wrap" aria-hidden="true">${itemSvg}</span>`
            : `<span aria-hidden="true">${el.item.icon}</span>`;
          btn.addEventListener('click', () => openItemDetailModal(el.z));
        } else {
          btn.disabled = true;
          btn.title = `Locked — Level ${el.z}`;
          btn.setAttribute('aria-label', `Locked item for element ${el.z}`);
          btn.innerHTML = `<span aria-hidden="true">?</span>`;
        }
        dom.itemsChest.appendChild(btn);
      }

      // Pad out to complete the 6-column cubby cabinet row cleanly
      const rem = itemElements.length % 6;
      if (rem !== 0) {
        for (let i = 0; i < 6 - rem; i++) {
          const filler = document.createElement('div');
          filler.className = 'inv-slot is-filler';
          filler.setAttribute('aria-hidden', 'true');
          dom.itemsChest.appendChild(filler);
        }
      }

      callbacks.onModalOpen();
      dom.itemsModal.hidden = false;
    }

    let scientistUnlockChar = null;
    let scientistUnlockOnContinue = null;

    function closeScientistModal(equip) {
      dom.scientistModal.hidden = true;
      const ch = scientistUnlockChar;
      const cb = scientistUnlockOnContinue;
      scientistUnlockChar = null;
      scientistUnlockOnContinue = null;
      if (equip && ch) {
        currentSelectedCharId = ch.id;
        callbacks.onSelectCharacter(ch.id);
      }
      if (cb) {
        cb();
        return;
      }
      if (!isAnyModalOpen()) callbacks.onModalClose();
    }

    function openScientistUnlockModal(ch, opts = {}) {
      if (!ch) return;
      scientistUnlockChar = ch;
      scientistUnlockOnContinue = typeof opts.onContinue === 'function' ? opts.onContinue : null;

      dom.scientistAvatar.innerHTML = buildCharacterSVG(ch, 'unlock');
      dom.scientistTitle.textContent = `You Unlocked ${ch.name}!`;
      dom.scientistFullname.textContent = ch.fullName && ch.fullName !== ch.name ? ch.fullName : '';
      dom.scientistFullname.hidden = !ch.fullName || ch.fullName === ch.name;
      dom.scientistBio.textContent = ch.bio || '';
      const activeCharId = opts.currentCharId || currentSelectedCharId;
      const curChar = EF.CHARACTERS.find((c) => c.id === activeCharId) || EF.CHARACTERS[0];
      dom.scientistEquipBtn.textContent = `Play as ${ch.name} →`;
      dom.scientistKeepBtn.textContent = curChar ? `Continue as ${curChar.name}` : 'Continue';

      callbacks.onModalOpen();
      dom.scientistModal.hidden = false;
    }

    let resetConfirmTimer = null;
    let resetArmed = false;

    function disarmResetBtn() {
      clearTimeout(resetConfirmTimer);
      resetConfirmTimer = null;
      resetArmed = false;
      dom.settingsResetBtn.classList.remove('is-armed');
      dom.settingsResetBtn.textContent = 'Reset Game';
    }

    function closeSettingsMenu() {
      disarmResetBtn();
      dom.settingsMenu.hidden = true;
      dom.settingsBtn.setAttribute('aria-expanded', 'false');
    }

    function toggleSettingsMenu() {
      if (dom.settingsMenu.hidden) {
        disarmResetBtn();
        dom.settingsMenu.hidden = false;
        dom.settingsBtn.setAttribute('aria-expanded', 'true');
      } else {
        closeSettingsMenu();
      }
    }

    function openWinModal(rewardZs) {
      const count = EF.LEVELS.length;
      const maxEl = EF.ELEMENTS[EF.MAX_ELEMENT_Z] || EF.ELEMENTS[count];
      if (dom.winKicker) dom.winKicker.textContent = `All ${count} Rooms Cleared`;
      if (dom.winDesc && maxEl) {
        dom.winDesc.textContent = `You forged Hydrogen through ${maxEl.name} — more elements coming soon!`;
      }
      dom.winReplayBtn.textContent = `Replay Level ${count}`;
      const tiles =
        rewardZs ||
        Array.from({ length: Math.min(6, Math.floor(EF.MAX_ELEMENT_Z / 2)) }, (_, i) => (i + 1) * 2).filter(
          (z) => EF.ELEMENTS[z]
        );
      dom.winRewards.innerHTML = tiles
        .map((z) => {
          const el = EF.ELEMENTS[z];
          return `<div class="el-square" style="--tile-bg1:${el.bg1};--tile-bg2:${el.bg2};--tile-fg:${el.fg}"><span class="el-num">${el.z}</span><span class="el-symbol">${el.sym}</span><span class="el-name">${el.name}</span></div>`;
        })
        .join('');
      dom.winModal.hidden = false;
    }

    function hideWinModal() {
      dom.winModal.hidden = true;
    }

    function handleModalKey(key) {
      if (!dom.startScreen.hidden) {
        if (key === 'enter' || key === ' ') {
          closeStartScreen();
        }
        return true;
      }
      if (!dom.scientistModal.hidden) {
        if (key === 'enter' || key === ' ') {
          closeScientistModal(true);
          return true;
        }
        if (key === 'escape') {
          closeScientistModal(false);
          return true;
        }
        return true;
      }
      if (!dom.itemDetailModal.hidden) {
        if (key === 'escape' || key === 'enter' || key === ' ') {
          closeItemDetailModal();
          return true;
        }
        return true;
      }
      if (!dom.instructionModal.hidden) {
        if (key === 'escape' || key === 'enter' || key === ' ') {
          closeInstructionModal();
          return true;
        }
        return true;
      }
      if (!dom.infoModal.hidden) {
        if (key === 'arrowleft' || key === 'a') {
          stepInfoModal(-1);
          return true;
        }
        if (key === 'arrowright' || key === 'd') {
          stepInfoModal(1);
          return true;
        }
        if (key === 'escape') {
          dom.infoModal.hidden = true;
          return true;
        }
        return true;
      }
      if (key === 'escape') {
        dom.infoModal.hidden = true;
        if (!dom.levelsModal.hidden && levelsModalMode !== 'intro') closeLevelsModal();
        if (!dom.notesModal.hidden) closeNotesModal();
        if (!dom.itemsModal.hidden) closeItemsModal();
        if (!dom.settingsMenu.hidden) closeSettingsMenu();
        return true;
      }
      if (!dom.levelsModal.hidden && levelsModalMode === 'intro' && (key === ' ' || key === 'enter')) {
        closeLevelsModal();
        return true;
      }
      return false;
    }

    // Wire UI buttons
    dom.notesBtn.addEventListener('click', callbacks.onOpenNotes);
    dom.itemsBtn.addEventListener('click', callbacks.onOpenItems);
    dom.resetBtn.addEventListener('click', callbacks.onReset);
    dom.levelsBtn.addEventListener('click', callbacks.onOpenLevels);
    dom.soundBtn.addEventListener('click', callbacks.onToggleSound);
    dom.settingsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSettingsMenu();
    });
    dom.settingsSoundBtn.addEventListener('click', () => {
      callbacks.onToggleSound();
      closeSettingsMenu();
    });
    dom.settingsReplayIntroBtn.addEventListener('click', () => {
      closeSettingsMenu();
      if (callbacks.onReplayIntro) callbacks.onReplayIntro();
    });
    dom.settingsResetBtn.addEventListener('click', () => {
      if (!resetArmed) {
        resetArmed = true;
        dom.settingsResetBtn.classList.add('is-armed');
        dom.settingsResetBtn.textContent = 'Confirm Reset?';
        clearTimeout(resetConfirmTimer);
        resetConfirmTimer = setTimeout(disarmResetBtn, 4000);
        return;
      }
      closeSettingsMenu();
      if (callbacks.onResetAll) callbacks.onResetAll();
    });
    document.addEventListener('click', (e) => {
      if (!dom.settingsMenu.hidden && !dom.settingsWrap.contains(e.target)) {
        closeSettingsMenu();
      }
    });
    dom.infoClose.addEventListener('click', () => (dom.infoModal.hidden = true));
    dom.infoPrev.addEventListener('click', () => stepInfoModal(-1));
    dom.infoNext.addEventListener('click', () => stepInfoModal(1));
    dom.notesClose.addEventListener('click', closeNotesModal);
    dom.notesTabPowers.addEventListener('click', () => {
      notesActiveTab = 'powers';
      renderNotesList();
    });
    dom.notesTabTips.addEventListener('click', () => {
      notesActiveTab = 'tips';
      renderNotesList();
    });
    dom.itemsClose.addEventListener('click', closeItemsModal);
    dom.itemDetailClose.addEventListener('click', closeItemDetailModal);
    dom.itemDetailAction.addEventListener('click', closeItemDetailModal);
    dom.scientistEquipBtn.addEventListener('click', () => closeScientistModal(true));
    dom.scientistKeepBtn.addEventListener('click', () => closeScientistModal(false));
    dom.levelsClose.addEventListener('click', closeLevelsModal);
    dom.levelsPlayBtn.addEventListener('click', closeLevelsModal);
    dom.levelsCharToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      levelsCharExpanded = !levelsCharExpanded;
      updateLevelsCharToggle();
    });
    dom.instructionClose.addEventListener('click', closeInstructionModal);
    dom.startBtn.addEventListener('click', closeStartScreen);
    dom.infoModal.addEventListener('click', (e) => {
      if (e.target === dom.infoModal) dom.infoModal.hidden = true;
    });
    dom.levelsModal.addEventListener('click', (e) => {
      if (e.target === dom.levelsModal && levelsModalMode !== 'intro') closeLevelsModal();
    });
    dom.instructionModal.addEventListener('click', (e) => {
      if (e.target === dom.instructionModal) closeInstructionModal();
    });
    dom.notesModal.addEventListener('click', (e) => {
      if (e.target === dom.notesModal) closeNotesModal();
    });
    dom.itemsModal.addEventListener('click', (e) => {
      if (e.target === dom.itemsModal) closeItemsModal();
    });
    dom.itemDetailModal.addEventListener('click', (e) => {
      if (e.target === dom.itemDetailModal) closeItemDetailModal();
    });
    dom.winReplayBtn.addEventListener('click', () => callbacks.onSelectLevel(EF.LEVELS.length - 1));
    dom.winRestartBtn.addEventListener('click', () => callbacks.onSelectLevel(0));
    if (dom.rotateDismissBtn && dom.rotateHint) {
      dom.rotateDismissBtn.addEventListener('click', () => dom.rotateHint.classList.add('dismissed'));
    }

    return {
      dom,
      isAnyModalOpen,
      isStartScreenOpen: () => !dom.startScreen.hidden,
      showToast,
      clearDiscoverySplash,
      showDiscoverySplash,
      renderHUD,
      setActionHint,
      renderDiscovery,
      openLevelsModal,
      openNotesModal,
      openItemsModal,
      openItemDetailModal,
      openScientistUnlockModal,
      openInstructionModal,
      openStartScreen,
      openWinModal,
      hideWinModal,
      handleModalKey
    };
  };
})();

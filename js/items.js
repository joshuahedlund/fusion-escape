(() => {
  'use strict';

  const EF = (window.EF = window.EF || {});

  // Crisp custom 64x64 vector SVGs for fabricated element items.
  // Items not yet in this map automatically fall back to their emoji icon.
  const ITEM_SVGS = {
    'rocket-fuel': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="hf-tank" x1="17" y1="16" x2="47" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="55%" stop-color="#cbd5e1"/>
            <stop offset="100%" stop-color="#94a3b8"/>
          </linearGradient>
          <linearGradient id="hf-band" x1="17" y1="28" x2="47" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#0284c7"/>
          </linearGradient>
        </defs>
        <!-- Valve stem & top wheel -->
        <rect x="29" y="10" width="6" height="7" rx="1.5" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
        <rect x="22" y="6.5" width="20" height="4.5" rx="2.2" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/>
        <!-- Side pressure gauge -->
        <line x1="35" y1="13" x2="41" y2="13" stroke="#0f172a" stroke-width="2"/>
        <circle cx="44" cy="13" r="4.8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.9"/>
        <line x1="44" y1="13" x2="46.6" y2="10.8" stroke="#ef4444" stroke-width="1.6" stroke-linecap="round"/>
        <!-- Pressurized cylinder body -->
        <rect x="17" y="16" width="30" height="42" rx="12" fill="url(#hf-tank)" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Cyan H2 stripe band -->
        <rect x="17" y="29" width="30" height="16" fill="url(#hf-band)"/>
        <line x1="17" y1="29" x2="47" y2="29" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="17" y1="45" x2="47" y2="45" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Specular vertical highlight -->
        <rect x="21.5" y="19.5" width="4" height="35" rx="2" fill="#ffffff" opacity="0.45"/>
        <!-- Crisp H2 label -->
        <text x="32" y="40.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="900" fill="#042031">H₂</text>
      </svg>
    `,

    'helium-balloon': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="hb-grad" cx="38%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="48%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#d97706"/>
          </radialGradient>
        </defs>
        <!-- Wavy string -->
        <path d="M32 45 C29 50 36 53 31 58 C29.5 59.5 30 61 31 62" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        <!-- Tied knot -->
        <path d="M29 43 L35 43 L33.5 46.5 L30.5 46.5 Z" fill="#b45309" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Balloon body -->
        <path d="M32 6 C20 6 14 15.5 14 25.5 C14 35 23 41.5 32 43.5 C41 41.5 50 35 50 25.5 C50 15.5 44 6 32 6 Z" fill="url(#hb-grad)" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Glossy specular highlight -->
        <ellipse cx="24" cy="18" rx="4.2" ry="7.5" transform="rotate(-24 24 18)" fill="#fef9c3" opacity="0.82"/>
        <circle cx="21" cy="27" r="1.8" fill="#fef9c3" opacity="0.72"/>
      </svg>
    `,

    'lithium-battery': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="lb-case" x1="16" y1="12" x2="48" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#334155"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
          <linearGradient id="lb-top" x1="16" y1="12" x2="48" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fb7185"/>
            <stop offset="100%" stop-color="#e11d48"/>
          </linearGradient>
        </defs>
        <!-- Positive terminal cap -->
        <rect x="25" y="7" width="14" height="6" rx="2" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
        <!-- Battery shell -->
        <rect x="16" y="13" width="32" height="44" rx="6" fill="url(#lb-case)" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Rose-red Li top band -->
        <path d="M17 19 C17 15.7 19.7 14 23 14 L41 14 C44.3 14 47 15.7 47 19 L47 22 L17 22 Z" fill="url(#lb-top)"/>
        <line x1="16" y1="22" x2="48" y2="22" stroke="#0f172a" stroke-width="2"/>
        <!-- Charge indicator bars -->
        <rect x="22" y="27" width="20" height="5.5" rx="2" fill="#4ade80"/>
        <rect x="22" y="35.5" width="20" height="5.5" rx="2" fill="#22d3ee"/>
        <rect x="22" y="44" width="20" height="5.5" rx="2" fill="#38bdf8"/>
        <!-- Lightning bolt emblem -->
        <path d="M34 24 L27 36.5 L32 36.5 L30 48.5 L38 34.5 L33 34.5 Z" fill="#fef08a" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
      </svg>
    `,

    'emerald-gem': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="eg-outer" x1="14" y1="8" x2="50" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#6ee7b7"/>
            <stop offset="50%" stop-color="#10b981"/>
            <stop offset="100%" stop-color="#047857"/>
          </linearGradient>
          <linearGradient id="eg-table" x1="22" y1="18" x2="42" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#a7f3d0"/>
            <stop offset="100%" stop-color="#059669"/>
          </linearGradient>
        </defs>
        <!-- Outer octagonal emerald cut -->
        <polygon points="22,8 42,8 52,18 52,46 42,56 22,56 12,46 12,18" fill="url(#eg-outer)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Top-left bright bevel -->
        <polygon points="22,8 42,8 38,18 26,18" fill="#a7f3d0" opacity="0.72"/>
        <polygon points="12,18 22,8 26,18 21,23" fill="#d1fae5" opacity="0.8"/>
        <!-- Bottom-right deep bevel -->
        <polygon points="42,56 52,46 43,41 38,46" fill="#064e3b" opacity="0.55"/>
        <polygon points="22,56 42,56 38,46 26,46" fill="#065f46" opacity="0.48"/>
        <!-- Center emerald table facet -->
        <polygon points="26,18 38,18 43,23 43,41 38,46 26,46 21,41 21,23" fill="url(#eg-table)" stroke="#065f46" stroke-width="1.5" stroke-linejoin="round"/>
        <!-- Facet corner lines -->
        <line x1="22" y1="8" x2="26" y2="18" stroke="#065f46" stroke-width="1.3" opacity="0.65"/>
        <line x1="42" y1="8" x2="38" y2="18" stroke="#065f46" stroke-width="1.3" opacity="0.65"/>
        <line x1="52" y1="18" x2="43" y2="23" stroke="#065f46" stroke-width="1.3" opacity="0.65"/>
        <line x1="52" y1="46" x2="43" y2="41" stroke="#065f46" stroke-width="1.3" opacity="0.65"/>
        <line x1="42" y1="56" x2="38" y2="46" stroke="#065f46" stroke-width="1.3" opacity="0.65"/>
        <line x1="22" y1="56" x2="26" y2="46" stroke="#065f46" stroke-width="1.3" opacity="0.65"/>
        <line x1="12" y1="46" x2="21" y2="41" stroke="#065f46" stroke-width="1.3" opacity="0.65"/>
        <line x1="12" y1="18" x2="21" y2="23" stroke="#065f46" stroke-width="1.3" opacity="0.65"/>
        <!-- Sparkle glint -->
        <path d="M27 21 L28.5 24.5 L32 26 L28.5 27.5 L27 31 L25.5 27.5 L22 26 L25.5 24.5 Z" fill="#ecfdf5"/>
      </svg>
    `,

    'lab-beaker': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="bk-glass" x1="16" y1="12" x2="48" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.22"/>
          </linearGradient>
          <linearGradient id="bk-liq" x1="18" y1="30" x2="46" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#5eead4"/>
            <stop offset="100%" stop-color="#0d9488"/>
          </linearGradient>
        </defs>
        <!-- Glass beaker body -->
        <path d="M16 14 L18 52 C18.2 55 20.5 57 23.5 57 L40.5 57 C43.5 57 45.8 55 46 52 L48 14 Z" fill="url(#bk-glass)" stroke="#e2e8f0" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Teal liquid inside -->
        <path d="M18.2 33 Q25 30.5 32 33 Q39 35.5 45.8 33 L44.8 51.5 C44.6 53.8 42.8 55.2 40.5 55.2 L23.5 55.2 C21.2 55.2 19.4 53.8 19.2 51.5 Z" fill="url(#bk-liq)"/>
        <!-- Liquid bubbles -->
        <circle cx="27" cy="46" r="2.6" fill="#ccfbf1" opacity="0.8"/>
        <circle cx="36" cy="42" r="2" fill="#ccfbf1" opacity="0.75"/>
        <circle cx="31" cy="37" r="1.5" fill="#ccfbf1" opacity="0.7"/>
        <!-- Pouring spout & top rim -->
        <path d="M13 12 L16 14 L48 14 L50 12" stroke="#f1f5f9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Measurement ticks -->
        <line x1="39" y1="22" x2="44" y2="22" stroke="#e2e8f0" stroke-width="1.7" stroke-linecap="round"/>
        <line x1="40.5" y1="28" x2="44" y2="28" stroke="#e2e8f0" stroke-width="1.7" stroke-linecap="round"/>
        <line x1="39" y1="34" x2="44" y2="34" stroke="#e2e8f0" stroke-width="1.7" stroke-linecap="round"/>
        <line x1="40.5" y1="40" x2="44" y2="40" stroke="#e2e8f0" stroke-width="1.7" stroke-linecap="round"/>
        <line x1="39" y1="46" x2="44" y2="46" stroke="#e2e8f0" stroke-width="1.7" stroke-linecap="round"/>
        <!-- Glass shine -->
        <line x1="21.5" y1="18" x2="22.8" y2="50" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.5"/>
      </svg>
    `,

    'diamond': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="dm-top" x1="16" y1="12" x2="48" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="100%" stop-color="#bae6fd"/>
          </linearGradient>
          <linearGradient id="dm-bot" x1="10" y1="24" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#7dd3fc"/>
            <stop offset="55%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#0284c7"/>
          </linearGradient>
        </defs>
        <!-- Outer brilliant-cut silhouette -->
        <polygon points="18,13 46,13 56,26 32,55 8,26" fill="url(#dm-bot)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Crown top -->
        <polygon points="18,13 46,13 56,26 8,26" fill="url(#dm-top)"/>
        <!-- Facet shading -->
        <polygon points="24,13 40,13 44,26 20,26" fill="#ffffff" opacity="0.72"/>
        <polygon points="20,26 44,26 32,55" fill="#bae6fd" opacity="0.55"/>
        <polygon points="44,26 56,26 32,55" fill="#0369a1" opacity="0.45"/>
        <!-- Facet lines -->
        <line x1="8" y1="26" x2="56" y2="26" stroke="#0f172a" stroke-width="1.8"/>
        <polyline points="18,13 20,26 32,55 44,26 46,13" stroke="#0f172a" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
        <line x1="24" y1="13" x2="20" y2="26" stroke="#0284c7" stroke-width="1.3" opacity="0.7"/>
        <line x1="40" y1="13" x2="44" y2="26" stroke="#0284c7" stroke-width="1.3" opacity="0.7"/>
        <!-- Sparkle -->
        <path d="M22 17 L23.5 20.5 L27 22 L23.5 23.5 L22 27 L20.5 23.5 L17 22 L20.5 20.5 Z" fill="#ffffff"/>
      </svg>
    `,

    'plant-fertilizer': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="pf-bag" x1="14" y1="14" x2="50" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f5e1c0"/>
            <stop offset="100%" stop-color="#d4a76a"/>
          </linearGradient>
        </defs>
        <!-- Crimp top of fertilizer sack -->
        <path d="M20 9 L44 9 L41 16 L23 16 Z" fill="#d4a76a" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <!-- Sack body -->
        <path d="M22 16 C16 20 13 31 14 48 C14.4 53.5 18 56 24 56 L40 56 C46 56 49.6 53.5 50 48 C51 31 48 20 42 16 Z" fill="url(#pf-bag)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Neck tie -->
        <rect x="21" y="14.5" width="22" height="3.5" rx="1.7" fill="#2563eb" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Label patch -->
        <rect x="19" y="24" width="26" height="24" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Green sprout emblem inside label -->
        <path d="M32 43 L32 33" stroke="#15803d" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M32 35 C26 35 24 30 25 27 C29 27 32 30 32 35 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M32 33 C38 33 40 28 39 25 C35 25 32 28 32 33 Z" fill="#4ade80" stroke="#14532d" stroke-width="1.4" stroke-linejoin="round"/>
        <!-- N₂ badge -->
        <rect x="26" y="42" width="12" height="7" rx="3" fill="#2563eb"/>
        <text x="32" y="47.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="6.5" font-weight="900" fill="#ffffff">N</text>
      </svg>
    `,

    'astronaut-helmet': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="ah-shell" x1="14" y1="8" x2="50" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="70%" stop-color="#e2e8f0"/>
            <stop offset="100%" stop-color="#94a3b8"/>
          </linearGradient>
          <linearGradient id="ah-visor" x1="20" y1="20" x2="46" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#67e8f9"/>
            <stop offset="50%" stop-color="#0891b2"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
        </defs>
        <!-- Side comm pods -->
        <rect x="8" y="27" width="6" height="14" rx="3" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
        <rect x="50" y="27" width="6" height="14" rx="3" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
        <!-- Helmet dome -->
        <path d="M12 32 C12 18 20.5 9 32 9 C43.5 9 52 18 52 32 C52 42 48 49 44 52 L20 52 C16 49 12 42 12 32 Z" fill="url(#ah-shell)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Collar ring -->
        <rect x="17" y="49" width="30" height="7" rx="3.5" fill="#0ea5e9" stroke="#0f172a" stroke-width="2"/>
        <!-- Reflective visor -->
        <path d="M18 32 C18 23 24 19 32 19 C40 19 46 23 46 32 C46 40 40.5 44 32 44 C23.5 44 18 40 18 32 Z" fill="url(#ah-visor)" stroke="#0f172a" stroke-width="2"/>
        <!-- Visor specular reflection -->
        <path d="M23 25 C25.5 22.5 30 22 34 22.5" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
        <circle cx="22.5" cy="30" r="1.8" fill="#e0f2fe" opacity="0.75"/>
      </svg>
    `,

    'fluoride-toothpaste': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="ft-tube" x1="12" y1="36" x2="48" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="100%" stop-color="#e2e8f0"/>
          </linearGradient>
        </defs>
        <g transform="rotate(-32 32 32)">
          <!-- Crimped tail -->
          <rect x="7" y="23" width="6" height="18" rx="1.5" fill="#84cc16" stroke="#0f172a" stroke-width="2"/>
          <!-- Tube body -->
          <path d="M13 23 L43 26 L43 38 L13 41 Z" fill="url(#ft-tube)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
          <!-- Mint stripe -->
          <path d="M18 23.6 L36 25.3 L36 38.7 L18 40.4 Z" fill="#bef264"/>
          <path d="M23 24.1 L31 24.9 L31 39.1 L23 39.9 Z" fill="#38bdf8"/>
          <!-- Cap / nozzle -->
          <rect x="43" y="27.5" width="6" height="9" rx="1.5" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <!-- Swirled toothpaste ribbon -->
          <path d="M49 32 C53 32 54 27 58 28 C60 28.5 60 32 56 34 C53 35.5 51 34 49 33" fill="#a7f3d0" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <!-- Mint sparkle -->
        <path d="M18 16 L19.2 19 L22 20.2 L19.2 21.4 L18 24.4 L16.8 21.4 L14 20.2 L16.8 19 Z" fill="#d9f99d"/>
      </svg>
    `,

    'neon-sign': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <!-- Soft outer hot-pink neon glow -->
        <g stroke="#ec4899" stroke-linecap="round" stroke-linejoin="round" opacity="0.45">
          <path d="M31 42 L31 59 M27 59 L35 59 M26 42 L18 50 L31 50" stroke-width="6"/>
          <path d="M12 36 C15 30 23 28 33 29 C39 30 42 34 40 38 C38 42 29 43 20 41 C15 40 13 38 12 36 Z" stroke-width="6.5"/>
          <path d="M36 30 C39 24 30 21 32 14 C33 11 35 10 37 11" stroke-width="6.5"/>
          <circle cx="38.5" cy="12" r="4.5" stroke-width="5.5"/>
          <path d="M43 11.5 C47.5 12 49.5 14.5 48 18.5" stroke-width="5"/>
        </g>
        <!-- Crisp glowing hot-pink glass neon tubing -->
        <g stroke="#f472b6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M31 42 L31 59 M27 59 L35 59 M26 42 L18 50 L31 50" stroke-width="3"/>
          <path d="M12 36 C15 30 23 28 33 29 C39 30 42 34 40 38 C38 42 29 43 20 41 C15 40 13 38 12 36 Z" stroke-width="3.4"/>
          <path d="M36 30 C39 24 30 21 32 14 C33 11 35 10 37 11" stroke-width="3.4"/>
          <circle cx="38.5" cy="12" r="4.5" fill="#1e1b2e" stroke-width="3"/>
          <path d="M43 11.5 C47.5 12 49.5 14.5 48 18.5" stroke-width="2.8"/>
        </g>
        <!-- Bright inner white-pink neon filament -->
        <g stroke="#fdf2f8" stroke-linecap="round" stroke-linejoin="round" opacity="0.9">
          <path d="M31 43 L31 58.5 M25.5 42.5 L18.8 49.5 L30 49.5" stroke-width="1.3"/>
          <path d="M14.5 35.8 C17 31.2 24 29.6 33 30.4 C37.8 31 40 34 38.6 37.2 C37 40.4 29 41.2 21 39.6" stroke-width="1.4"/>
          <path d="M36 29.4 C38.8 24 30.4 21 32.3 14.2" stroke-width="1.4"/>
          <path d="M43.2 11.8 C46.8 12.4 48.2 14.5 47.4 17.6" stroke-width="1.2"/>
        </g>
        <!-- Eye dot & wing curve -->
        <circle cx="39.5" cy="11.5" r="1.2" fill="#fdf2f8"/>
        <path d="M20 35 C24 33 30 33.5 34 36" stroke="#fdf2f8" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/>
      </svg>
    `,

    'salt-shaker': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="ss-cap" x1="22" y1="8" x2="42" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f1f5f9"/>
            <stop offset="100%" stop-color="#94a3b8"/>
          </linearGradient>
          <linearGradient id="ss-glass" x1="18" y1="20" x2="46" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.25"/>
          </linearGradient>
        </defs>
        <!-- Metal perforated cap -->
        <path d="M22 18 C22 11.5 26 8 32 8 C38 8 42 11.5 42 18 Z" fill="url(#ss-cap)" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="28" cy="13" r="1.2" fill="#0f172a"/>
        <circle cx="32" cy="11.5" r="1.2" fill="#0f172a"/>
        <circle cx="36" cy="13" r="1.2" fill="#0f172a"/>
        <!-- Collar -->
        <rect x="20" y="17" width="24" height="4.5" rx="2" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
        <!-- Tapered glass body -->
        <path d="M21 21.5 L16.5 51 C16.2 54 18.5 56 21.5 56 L42.5 56 C45.5 56 47.8 54 47.5 51 L43 21.5 Z" fill="url(#ss-glass)" stroke="#e2e8f0" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- White salt fill inside -->
        <path d="M19.8 33 Q26 30.5 32 32.5 Q38 34.5 44.2 32.5 L45.8 51 C46 53 44.5 54.4 42.5 54.4 L21.5 54.4 C19.5 54.4 18 53 18.2 51 Z" fill="#f8fafc"/>
        <!-- Glass facet ridges -->
        <line x1="25" y1="23" x2="22.5" y2="53" stroke="#cbd5e1" stroke-width="1.6" opacity="0.7"/>
        <line x1="39" y1="23" x2="41.5" y2="53" stroke="#cbd5e1" stroke-width="1.6" opacity="0.7"/>
        <line x1="32" y1="23" x2="32" y2="53" stroke="#cbd5e1" stroke-width="1.4" opacity="0.45"/>
      </svg>
    `,

    'magnesium-sparkler': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <!-- Metal wire handle -->
        <line x1="12" y1="54" x2="38" y2="28" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
        <!-- Coated magnesium tip -->
        <line x1="26" y1="40" x2="38" y2="28" stroke="#475569" stroke-width="5.5" stroke-linecap="round"/>
        <!-- Dazzling starburst rays -->
        <g stroke-linecap="round">
          <line x1="38" y1="28" x2="38" y2="8" stroke="#fef08a" stroke-width="2.6"/>
          <line x1="38" y1="28" x2="58" y2="28" stroke="#fef08a" stroke-width="2.6"/>
          <line x1="38" y1="28" x2="52" y2="14" stroke="#ffffff" stroke-width="2.8"/>
          <line x1="38" y1="28" x2="24" y2="14" stroke="#bbf7d0" stroke-width="2.4"/>
          <line x1="38" y1="28" x2="52" y2="42" stroke="#bbf7d0" stroke-width="2.4"/>
          <line x1="38" y1="28" x2="38" y2="46" stroke="#fde047" stroke-width="2.2"/>
          <line x1="38" y1="28" x2="20" y2="28" stroke="#fde047" stroke-width="2.2"/>
        </g>
        <!-- Flying spark dots -->
        <circle cx="46" cy="10" r="2" fill="#ffffff"/>
        <circle cx="56" cy="20" r="2" fill="#fef08a"/>
        <circle cx="29" cy="10" r="1.8" fill="#4ade80"/>
        <circle cx="56" cy="36" r="1.8" fill="#4ade80"/>
        <!-- Blinding white core -->
        <circle cx="38" cy="28" r="7.5" fill="#fef9c3" opacity="0.65"/>
        <circle cx="38" cy="28" r="4.8" fill="#ffffff"/>
      </svg>
    `,

    'soda-can': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="sc-body" x1="18" y1="14" x2="46" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f1f5f9"/>
            <stop offset="50%" stop-color="#cbd5e1"/>
            <stop offset="100%" stop-color="#94a3b8"/>
          </linearGradient>
          <linearGradient id="sc-label" x1="18" y1="24" x2="46" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ef4444"/>
            <stop offset="100%" stop-color="#b91c1c"/>
          </linearGradient>
        </defs>
        <!-- Pull tab on top -->
        <ellipse cx="34" cy="11" rx="4.5" ry="2.2" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Can top bevel -->
        <path d="M21 12 L43 12 L46 17 L18 17 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <!-- Can main cylinder -->
        <rect x="18" y="17" width="28" height="35" fill="url(#sc-body)" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Can bottom bevel -->
        <path d="M18 52 L46 52 L43 56 L21 56 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <!-- Red soda wave band -->
        <path d="M19 24 Q26 21 32 24 Q38 27 45 24 L45 45 Q38 48 32 45 Q26 42 19 45 Z" fill="url(#sc-label)"/>
        <!-- White swoosh & bubbles -->
        <path d="M21 35 Q32 30 43 35" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.88"/>
        <circle cx="26" cy="29" r="1.6" fill="#ffffff" opacity="0.85"/>
        <circle cx="38" cy="40" r="1.8" fill="#ffffff" opacity="0.85"/>
        <!-- Metallic vertical sheen -->
        <rect x="22" y="18" width="4" height="33" fill="#ffffff" opacity="0.35"/>
      </svg>
    `,

    'silicon-chip': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <!-- Golden IC pins on all 4 sides -->
        <g stroke="#fbbf24" stroke-width="3" stroke-linecap="round">
          <line x1="22" y1="8" x2="22" y2="16"/><line x1="32" y1="8" x2="32" y2="16"/><line x1="42" y1="8" x2="42" y2="16"/>
          <line x1="22" y1="48" x2="22" y2="56"/><line x1="32" y1="48" x2="32" y2="56"/><line x1="42" y1="48" x2="42" y2="56"/>
          <line x1="8" y1="22" x2="16" y2="22"/><line x1="8" y1="32" x2="16" y2="32"/><line x1="8" y1="42" x2="16" y2="42"/>
          <line x1="48" y1="22" x2="56" y2="22"/><line x1="48" y1="32" x2="56" y2="32"/><line x1="48" y1="42" x2="56" y2="42"/>
        </g>
        <!-- Dark silicon package -->
        <rect x="15" y="15" width="34" height="34" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Inner glowing cyan die -->
        <rect x="21" y="21" width="22" height="22" rx="3" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.8"/>
        <!-- Micro circuit traces -->
        <path d="M25 26 H31 V32 H39 M25 38 H33 V35" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="25" cy="26" r="1.6" fill="#e0f2fe"/>
        <circle cx="39" cy="32" r="1.6" fill="#e0f2fe"/>
        <circle cx="25" cy="38" r="1.6" fill="#e0f2fe"/>
        <circle cx="38" cy="26" r="1.6" fill="#38bdf8"/>
      </svg>
    `,

    'safety-match': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="sm-flame" x1="36" y1="6" x2="36" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="55%" stop-color="#f97316"/>
            <stop offset="100%" stop-color="#dc2626"/>
          </linearGradient>
        </defs>
        <!-- Wooden matchstick -->
        <path d="M14 54 L36 32 L40 36 L18 58 Z" fill="#e7c38a" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <!-- Flame -->
        <path d="M40 7 C32 15 29 22 33 29 C35 32 42 33 46 29 C51 24 48 15 40 7 Z" fill="url(#sm-flame)" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M40 15 C36 20 35 24 37.5 27.5 C39 29.2 42 29.2 43.5 27.5 C45.5 25 44 20 40 15 Z" fill="#fef9c3"/>
        <!-- Red phosphorus match head -->
        <ellipse cx="38.5" cy="31.5" rx="5.5" ry="4.5" transform="rotate(-45 38.5 31.5)" fill="#ef4444" stroke="#0f172a" stroke-width="2"/>
        <circle cx="37" cy="30" r="1.4" fill="#fca5a5"/>
      </svg>
    `,

    'volcano-crystal': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="vc-ylw" x1="20" y1="10" x2="46" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="60%" stop-color="#eab308"/>
            <stop offset="100%" stop-color="#a16207"/>
          </linearGradient>
        </defs>
        <!-- Volcanic rock base -->
        <path d="M10 52 L17 42 L47 42 L54 52 C54 55 51 56 48 56 L16 56 C13 56 10 55 10 52 Z" fill="#334155" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Left sulfur crystal -->
        <polygon points="18,44 14,24 21,18 28,26 27,44" fill="#facc15" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <!-- Right sulfur crystal -->
        <polygon points="37,44 41,22 48,19 52,29 46,44" fill="#eab308" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <!-- Center main sulfur crystal -->
        <polygon points="24,46 25,18 33,9 41,18 40,46" fill="url(#vc-ylw)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Crystal facet highlights -->
        <polygon points="33,9 25,18 33,22" fill="#fef9c3" opacity="0.85"/>
        <line x1="33" y1="9" x2="33" y2="45" stroke="#a16207" stroke-width="1.5" opacity="0.6"/>
      </svg>
    `,

    'vinyl-record': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="vr-disc" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#334155"/>
            <stop offset="45%" stop-color="#0f172a"/>
            <stop offset="100%" stop-color="#020617"/>
          </radialGradient>
          <linearGradient id="vr-label" x1="22" y1="22" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#d9f99d"/>
            <stop offset="100%" stop-color="#65a30d"/>
          </linearGradient>
        </defs>
        <!-- Outer glossy black vinyl disc -->
        <circle cx="32" cy="32" r="26" fill="url(#vr-disc)" stroke="#475569" stroke-width="1.8"/>
        <!-- Subtle concentric record grooves -->
        <circle cx="32" cy="32" r="22.5" stroke="#475569" stroke-width="0.9" opacity="0.5"/>
        <circle cx="32" cy="32" r="19" stroke="#475569" stroke-width="0.9" opacity="0.45"/>
        <circle cx="32" cy="32" r="15.5" stroke="#475569" stroke-width="0.9" opacity="0.45"/>
        <!-- Diagonal specular vinyl sheen arcs -->
        <path d="M13 21 A22 22 0 0 1 25 11" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round" opacity="0.5"/>
        <path d="M51 43 A22 22 0 0 1 39 53" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round" opacity="0.4"/>
        <!-- Chlorine lime-green center record label -->
        <circle cx="32" cy="32" r="10.5" fill="url(#vr-label)" stroke="#1a2e05" stroke-width="1.8"/>
        <circle cx="32" cy="32" r="7.5" stroke="#1a2e05" stroke-width="0.9" opacity="0.35"/>
        <!-- Center spindle hole -->
        <circle cx="32" cy="32" r="2.6" fill="#0f172a" stroke="#ecfccb" stroke-width="1"/>
      </svg>
    `,

    'argon-bulb': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="ab-glow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stop-color="#fef9c3"/>
            <stop offset="55%" stop-color="#ddd6fe"/>
            <stop offset="100%" stop-color="#8b5cf6"/>
          </radialGradient>
        </defs>
        <!-- Glass bulb globe -->
        <path d="M32 7 C20 7 13 15.5 13 26 C13 33.5 18 38.5 22 43.5 L23 47 L41 47 L42 43.5 C46 38.5 51 33.5 51 26 C51 15.5 44 7 32 7 Z" fill="url(#ab-glow)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Filament support wires & glowing coil -->
        <path d="M27 45 L27 31 L30 28 L32 31 L34 28 L37 31 L37 45" stroke="#4c1d95" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M28 29 L30 26.5 L32 29.5 L34 26.5 L36 29" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Glass specular shine -->
        <path d="M20 20 C21.5 15 25 12 29 11.5" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
        <!-- Screw metal base -->
        <rect x="23" y="47" width="18" height="4" rx="1.5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="24" y="51" width="16" height="4" rx="1.5" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M26 55 L38 55 L35.5 59 L28.5 59 Z" fill="#475569" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>
    `,

    'banana': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="bn-peel" x1="12" y1="16" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="55%" stop-color="#facc15"/>
            <stop offset="100%" stop-color="#eab308"/>
          </linearGradient>
        </defs>
        <!-- Curved bright-yellow banana body -->
        <path d="M47 12 C48 25 43 38 31 46 C23 51 14 52 9 49 C12 45 19 43 26 37 C34 30 39 21 41 11 Z" fill="url(#bn-peel)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Subtle inner ridge shadow -->
        <path d="M44 17 C43 29 37 39 26 45 C20 48.5 14 49 11 48" stroke="#ca8a04" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
        <!-- Glossy highlight along outer curve -->
        <path d="M41.5 16 C39.5 25 34.5 33 27 38.5" stroke="#fef9c3" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>
        <!-- Brown stem & bottom tip -->
        <path d="M41 11 L44 6.5 L48 8 L47 12 Z" fill="#78350f" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="9.5" cy="49" r="2.2" fill="#78350f" stroke="#0f172a" stroke-width="1.5"/>
      </svg>
    `,

    'seashell': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="sh-body" x1="32" y1="10" x2="32" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fff7ed"/>
            <stop offset="50%" stop-color="#fed7aa"/>
            <stop offset="100%" stop-color="#fb923c"/>
          </linearGradient>
        </defs>
        <!-- Scallop shell base hinge wings -->
        <path d="M22 49 L17 55 L27 54 L32 56 L37 54 L47 55 L42 49 Z" fill="#fdba74" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <!-- Main scalloped fan shell -->
        <path d="M32 51 L11 33 C8 25 12 17 19 15 C22 10 27 9 32 10 C37 9 42 10 45 15 C52 17 56 25 53 33 Z" fill="url(#sh-body)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Radial calcium ridges -->
        <path d="M32 50 L32 11" stroke="#c2410c" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
        <path d="M32 50 L21 15" stroke="#c2410c" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
        <path d="M32 50 L43 15" stroke="#c2410c" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
        <path d="M32 50 L13 24" stroke="#c2410c" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
        <path d="M32 50 L51 24" stroke="#c2410c" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
        <!-- Pearl sheen highlight -->
        <path d="M23 19 C26 16 30 15 34 15.5" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>
      </svg>
    `,

    'alloy-bat': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="ab-metal" x1="18" y1="12" x2="54" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="40%" stop-color="#a5b4fc"/>
            <stop offset="100%" stop-color="#4338ca"/>
          </linearGradient>
        </defs>
        <!-- Diagonal metallic scandium-alloy baseball bat (knob bottom-left to barrel top-right) -->
        <path d="M12 52 L24 39 L44 13 C48 8.5 54 11 54.5 14 C55 16.5 54 19.5 51 22.5 L26 42 L15 54 Z" fill="url(#ab-metal)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Dark wrapped handle grip -->
        <path d="M12 52 L23 40 L26 43 L15 54 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Handle knob -->
        <ellipse cx="12.5" cy="53.5" rx="3.4" ry="2.2" transform="rotate(45 12.5 53.5)" fill="#475569" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Metallic barrel accent band & bright specular gleam -->
        <path d="M35 24 L41 30" stroke="#312e81" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M30 31 L46 15.5" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>
      </svg>
    `,

    'titanium-watch': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="tw-metal" x1="18" y1="8" x2="46" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f1f5f9"/>
            <stop offset="50%" stop-color="#94a3b8"/>
            <stop offset="100%" stop-color="#475569"/>
          </linearGradient>
          <radialGradient id="tw-dial" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#1e3a8a"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </radialGradient>
        </defs>
        <!-- Top & bottom brushed titanium link straps -->
        <rect x="23" y="5" width="18" height="14" rx="2.5" fill="url(#tw-metal)" stroke="#0f172a" stroke-width="2"/>
        <line x1="23" y1="11" x2="41" y2="11" stroke="#334155" stroke-width="1.5"/>
        <rect x="23" y="45" width="18" height="14" rx="2.5" fill="url(#tw-metal)" stroke="#0f172a" stroke-width="2"/>
        <line x1="23" y1="53" x2="41" y2="53" stroke="#334155" stroke-width="1.5"/>
        <!-- Side crown knob -->
        <rect x="47" y="29" width="4.5" height="6" rx="1.5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Titanium outer bezel case -->
        <circle cx="32" cy="32" r="16.5" fill="url(#tw-metal)" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Deep navy watch dial -->
        <circle cx="32" cy="32" r="12.5" fill="url(#tw-dial)" stroke="#334155" stroke-width="1.4"/>
        <!-- Hour markers (12, 3, 6, 9) -->
        <line x1="32" y1="21.5" x2="32" y2="23.8" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
        <line x1="42.5" y1="32" x2="40.2" y2="32" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
        <line x1="32" y1="42.5" x2="32" y2="40.2" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
        <line x1="21.5" y1="32" x2="23.8" y2="32" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
        <!-- Crisp watch hands -->
        <line x1="32" y1="32" x2="32" y2="24.5" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="32" y1="32" x2="38.5" y2="34.5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
        <circle cx="32" cy="32" r="2" fill="#f8fafc"/>
      </svg>
    `,

    'vanadium-wrench': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="vw-steel" x1="12" y1="12" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f5f3ff"/>
            <stop offset="45%" stop-color="#a78bfa"/>
            <stop offset="100%" stop-color="#4c1d95"/>
          </linearGradient>
        </defs>
        <!-- Chrome-vanadium open-end wrench -->
        <path d="M47 9 C42 7.5 36.5 9.5 34 14.5 C32.5 17.5 32.5 21 34 24 L13 45 C10 48 10 52.5 13 55 C15.5 57.5 20 57.5 23 54.5 L44 33.5 C47 35 50.5 35 53.5 33.5 C58.5 31 60 25 58.5 20 L51 27.5 L43.5 25 L41 17.5 Z" fill="url(#vw-steel)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Recessed handle groove -->
        <line x1="21" y1="47" x2="38" y2="30" stroke="#ede9fe" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>
        <!-- Handle ring hole -->
        <circle cx="17.5" cy="50.5" r="2.6" fill="#0f172a" stroke="#ddd6fe" stroke-width="1.2"/>
      </svg>
    `,

    'chrome-trophy': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="ct-cup" x1="16" y1="10" x2="48" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="35%" stop-color="#e0f2fe"/>
            <stop offset="70%" stop-color="#7dd3fc"/>
            <stop offset="100%" stop-color="#0369a1"/>
          </linearGradient>
        </defs>
        <!-- Left & right trophy handles -->
        <path d="M19 15 C10 15 10 28 19 30" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M45 15 C54 15 54 28 45 30" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M19 15 C10 15 10 28 19 30" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.45"/>
        <path d="M45 15 C54 15 54 28 45 30" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.45"/>
        <!-- Mirror-bright chrome cup body -->
        <path d="M18 11 L46 11 L44 27 C43 34 38 39 32 39 C26 39 21 34 20 27 Z" fill="url(#ct-cup)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Vertical mirror-chrome reflection band -->
        <path d="M24 14 L25.5 31" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>
        <!-- Stem & pedestal base -->
        <rect x="29" y="39" width="6" height="9" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
        <path d="M21 48 L43 48 L46 56 L18 56 Z" fill="#334155" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="25" y="50.5" width="14" height="3" rx="1" fill="#bae6fd"/>
        <!-- Chrome sparkle star -->
        <path d="M49 9 L50.5 13 L54.5 14.5 L50.5 16 L49 20 L47.5 16 L43.5 14.5 L47.5 13 Z" fill="#ffffff"/>
      </svg>
    `,

    'steel-safe': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="ss-body" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#e2e8f0"/>
            <stop offset="50%" stop-color="#64748b"/>
            <stop offset="100%" stop-color="#334155"/>
          </linearGradient>
        </defs>
        <!-- Sturdy steel safe feet -->
        <rect x="13" y="52" width="8" height="5" rx="1.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="43" y="52" width="8" height="5" rx="1.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Heavy armored safe body -->
        <rect x="9" y="9" width="46" height="44" rx="6" fill="url(#ss-body)" stroke="#0f172a" stroke-width="2.4"/>
        <!-- Recessed vault door panel -->
        <rect x="15" y="15" width="34" height="32" rx="3.5" fill="#475569" stroke="#0f172a" stroke-width="2"/>
        <!-- Heavy steel hinges on left -->
        <rect x="11.5" y="19" width="5" height="7" rx="1.5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="11.5" y="36" width="5" height="7" rx="1.5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Combination dial wheel with manganese-magenta accent -->
        <circle cx="33" cy="31" r="10" fill="#1e293b" stroke="#e2e8f0" stroke-width="2"/>
        <circle cx="33" cy="31" r="5.5" fill="#e879f9" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Vault wheel spokes -->
        <line x1="33" y1="22.5" x2="33" y2="25.5" stroke="#f8fafc" stroke-width="2" stroke-linecap="round"/>
        <line x1="33" y1="36.5" x2="33" y2="39.5" stroke="#f8fafc" stroke-width="2" stroke-linecap="round"/>
        <line x1="24.5" y1="31" x2="27.5" y2="31" stroke="#f8fafc" stroke-width="2" stroke-linecap="round"/>
        <line x1="38.5" y1="31" x2="41.5" y2="31" stroke="#f8fafc" stroke-width="2" stroke-linecap="round"/>
        <!-- Center pin -->
        <circle cx="33" cy="31" r="2" fill="#0f172a"/>
      </svg>
    `,

    'iron-skillet': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <radialGradient id="sk-pan" cx="38%" cy="34%" r="65%">
            <stop offset="0%" stop-color="#475569"/>
            <stop offset="55%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </radialGradient>
        </defs>
        <!-- Angled cast-iron handle with teardrop hanging hole -->
        <path d="M40 39 L57 52 C59 53.5 59 56.5 57 58 C55.5 59.5 52.5 59.5 50.5 57.5 L35 44 Z" fill="#334155" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="53.5" cy="54.5" r="2.1" fill="#0b1120" stroke="#94a3b8" stroke-width="1"/>
        <!-- Helper tab opposite the handle -->
        <path d="M10 15 C8 13 9.5 9.5 12.5 10.5 L17 13 L13 17 Z" fill="#334155" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <!-- Side pour spouts -->
        <path d="M27 7 L31 11 L23 11 Z" fill="#334155" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M7 28 L11 24 L11 32 Z" fill="#334155" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Outer heavy cast-iron rim -->
        <circle cx="27" cy="28" r="19" fill="#334155" stroke="#0f172a" stroke-width="2.4"/>
        <!-- Recessed seasoned iron cooking surface -->
        <circle cx="27" cy="28" r="15" fill="url(#sk-pan)" stroke="#64748b" stroke-width="1.6"/>
        <!-- Crisp metallic rim sheen & inner specular arc -->
        <path d="M16 20 A13 13 0 0 1 28 15" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
        <path d="M20 35 A11 11 0 0 0 36 33" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/>
      </svg>
    `,

    'cobalt-vase': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="cv-glaze" x1="16" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#60a5fa"/>
            <stop offset="45%" stop-color="#2563eb"/>
            <stop offset="100%" stop-color="#1e3a8a"/>
          </linearGradient>
        </defs>
        <!-- Flared cobalt ceramic vase silhouette -->
        <path d="M22 10 L42 10 L40 16 C40 20 49 26 49 37 C49 47 43 53 39 56 L25 56 C21 53 15 47 15 37 C15 26 24 20 24 16 Z" fill="url(#cv-glaze)" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Top lip rim -->
        <ellipse cx="32" cy="10" rx="10.5" ry="2.8" fill="#93c5fd" stroke="#0f172a" stroke-width="2"/>
        <!-- Delicate white porcelain wave band around belly -->
        <path d="M17 36 Q22 32 27 36 T37 36 T47 36" stroke="#dbeafe" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.85"/>
        <path d="M18 42 Q23 39 28 42 T38 42 T46 42" stroke="#bfdbfe" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.65"/>
        <!-- Glossy glazed highlight -->
        <path d="M21 30 C20 35 20.5 41 23 46" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity="0.72"/>
      </svg>
    `,

    'nickel-coin': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <!-- Warm silvery-champagne nickel luster -->
          <linearGradient id="nc-rim" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fffef5"/>
            <stop offset="30%" stop-color="#e7e5e4"/>
            <stop offset="70%" stop-color="#a8a29e"/>
            <stop offset="100%" stop-color="#57534e"/>
          </linearGradient>
          <linearGradient id="nc-field" x1="14" y1="12" x2="50" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#e2e0dc"/>
            <stop offset="45%" stop-color="#c9c5be"/>
            <stop offset="75%" stop-color="#a8a29e"/>
            <stop offset="100%" stop-color="#78716c"/>
          </linearGradient>
          <linearGradient id="nc-relief" x1="20" y1="22" x2="46" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fafaf9"/>
            <stop offset="55%" stop-color="#d6d3d1"/>
            <stop offset="100%" stop-color="#78716c"/>
          </linearGradient>
          <clipPath id="nc-clip">
            <circle cx="32" cy="32" r="20.8"/>
          </clipPath>
        </defs>
        <!-- Subtle 3D coin thickness edge (bottom-right rim) -->
        <circle cx="33.2" cy="33.4" r="24.5" fill="#44403c" stroke="#0f172a" stroke-width="2"/>
        <!-- Raised outer milled rim -->
        <circle cx="32" cy="32" r="24.5" fill="url(#nc-rim)" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Recessed coin face field -->
        <circle cx="32" cy="32" r="20.8" fill="url(#nc-field)" stroke="#78716c" stroke-width="1"/>
        <!-- Diagonal metallic luster sheen across face -->
        <g clip-path="url(#nc-clip)" opacity="0.45">
          <path d="M10 26 L28 8 L37 8 L10 35 Z" fill="#ffffff"/>
          <path d="M15 44 L45 14 L50 14 L15 49 Z" fill="#ffffff" opacity="0.6"/>
        </g>
        <!-- Minted beaded denticle ring -->
        <circle cx="32" cy="32" r="19" fill="none" stroke="#57534e" stroke-width="1.3" stroke-dasharray="1.3 2.5" stroke-linecap="round" opacity="0.8"/>
        <!-- Embossed "5¢" denomination & flanking mint dots -->
        <circle cx="22.5" cy="19.5" r="1.1" fill="#57534e"/>
        <circle cx="41.5" cy="19.5" r="1.1" fill="#57534e"/>
        <text x="32.5" y="22.8" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="10.5" fill="#44403c">5¢</text>
        <text x="32" y="22.2" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="10.5" fill="#fafaf9">5¢</text>
        <!-- Classic pure-nickel Canadian beaver on a log (embossed relief) -->
        <!-- Shadow pass for stamped relief depth -->
        <g transform="translate(0.9, 1.0)" fill="#57534e" opacity="0.85">
          <!-- Log & mound -->
          <path d="M17 42.5 Q25 39.5 34 40.5 Q42 41 47 43 Q42 45.5 32 45.5 Q22 45.5 17 42.5 Z"/>
          <!-- Flat paddle tail -->
          <path d="M18 39.5 C15 37.5 15 34.5 18.5 34 C21.5 33.5 23.5 35.5 24 37.5 Z"/>
          <!-- Rounded beaver body & head -->
          <path d="M23.5 39 C23.5 32 28.5 27.5 35 28 C38.5 28.2 41 30 42.5 31.5 C44.5 32 45.5 33.5 45 35 C44.2 36.2 42.2 36.2 41 35.8 L41 39.8 L24 39.8 Z"/>
        </g>
        <!-- Raised metallic relief pass -->
        <g>
          <!-- Log & water ripple -->
          <path d="M17 42.5 Q25 39.5 34 40.5 Q42 41 47 43 Q42 45.5 32 45.5 Q22 45.5 17 42.5 Z" fill="url(#nc-relief)" stroke="#57534e" stroke-width="0.8" stroke-linejoin="round"/>
          <path d="M21 47.5 Q32 49.5 43 47.5" stroke="#57534e" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
          <!-- Flat paddle tail -->
          <path d="M18 39.5 C15 37.5 15 34.5 18.5 34 C21.5 33.5 23.5 35.5 24 37.5 Z" fill="url(#nc-relief)" stroke="#57534e" stroke-width="0.8"/>
          <!-- Rounded beaver body, ear & snout -->
          <path d="M23.5 39 C23.5 32 28.5 27.5 35 28 C38.5 28.2 41 30 42.5 31.5 C44.5 32 45.5 33.5 45 35 C44.2 36.2 42.2 36.2 41 35.8 L41 39.8 L24 39.8 Z" fill="url(#nc-relief)" stroke="#57534e" stroke-width="0.8" stroke-linejoin="round"/>
          <!-- Tiny eye & ear highlight -->
          <circle cx="40.6" cy="32.3" r="0.85" fill="#44403c"/>
          <path d="M27.5 31.2 C30.5 29.2 34.5 29.2 37.5 30.5" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round" opacity="0.75"/>
        </g>
        <!-- Crisp top-left rim glint -->
        <path d="M14 20 A22 22 0 0 1 30 9.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
      </svg>
    `,

    'statue-of-liberty': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <!-- Iconic oxidized copper verdigris patina -->
          <linearGradient id="sl-patina" x1="18" y1="14" x2="48" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#99f6e4"/>
            <stop offset="45%" stop-color="#2dd4bf"/>
            <stop offset="100%" stop-color="#0f766e"/>
          </linearGradient>
          <linearGradient id="sl-flame" x1="14" y1="4" x2="18" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="60%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#ea580c"/>
          </linearGradient>
          <linearGradient id="sl-pedestal" x1="20" y1="54" x2="44" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#fdba74"/>
            <stop offset="100%" stop-color="#9a3412"/>
          </linearGradient>
        </defs>
        <!-- Raised left arm holding the golden torch -->
        <path d="M27 32 L17 18 L21 15.5 L31 28 Z" fill="url(#sl-patina)" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
        <!-- Torch cup & glowing flame -->
        <path d="M13 14.5 L21.5 14.5 L19.5 18.5 L15 18.5 Z" fill="#f59e0b" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M17.2 5 C20.5 8.5 21 12 19.5 14.5 L15 14.5 C13.5 12 14.2 8.5 17.2 5 Z" fill="url(#sl-flame)" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
        <!-- 7-spike Liberty crown rays -->
        <path d="M25 22 L20 17 M28 19 L25 13 M31.5 17.5 L30.5 11 M35 17.5 L36.5 11 M38.5 19 L42 13.5 M41.5 22 L46.5 17.5" stroke="#5eead4" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Draped copper robe body -->
        <path d="M26 30 L42 30 L46 54 L22 54 Z" fill="url(#sl-patina)" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Robe drapery folds -->
        <path d="M30 33 L28 51 M35 33 L35 51 M39 34 L41 51" stroke="#0f766e" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
        <!-- Head & crown band -->
        <circle cx="34" cy="24.5" r="5.5" fill="url(#sl-patina)" stroke="#0f172a" stroke-width="2"/>
        <path d="M28.5 22.5 Q34 19.5 39.5 22.5" stroke="#ccfbf1" stroke-width="2" stroke-linecap="round" fill="none"/>
        <!-- Tablet tucked under right arm -->
        <rect x="39" y="34" width="8.5" height="11" rx="1.5" transform="rotate(-10 43 39)" fill="#5eead4" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Warm raw-copper pedestal base (nod to unoxidized copper!) -->
        <rect x="19" y="53.5" width="30" height="5.5" rx="2" fill="url(#sl-pedestal)" stroke="#0f172a" stroke-width="2"/>
      </svg>
    `
  };

  const imageCache = new Map();

  EF.hasItemSVG = function hasItemSVG(itemId) {
    return Boolean(itemId && ITEM_SVGS[itemId]);
  };

  EF.getItemSVG = function getItemSVG(itemId) {
    return (itemId && ITEM_SVGS[itemId]) || null;
  };

  // Cached HTMLImageElement for crisp Canvas rendering on the fabrication pedestal
  EF.getItemImage = function getItemImage(itemId) {
    if (!itemId || !ITEM_SVGS[itemId]) return null;
    if (imageCache.has(itemId)) {
      const entry = imageCache.get(itemId);
      return entry.loaded ? entry.img : null;
    }
    const img = new Image();
    const entry = { img, loaded: false };
    imageCache.set(itemId, entry);
    img.onload = () => {
      entry.loaded = true;
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(ITEM_SVGS[itemId].trim());
    return null;
  };
})();

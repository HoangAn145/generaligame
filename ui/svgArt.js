/**
 * Bộ minh họa SVG theo phong cách **Lineless Chibi Illustration**
 * (KHÔNG viền đen/nâu, KHÔNG hạt noise) hài hòa với 2 màu đỏ thương hiệu
 * (#B9392F, #9A3228) và trắng tinh khôi (#FFFFFF).
 */
(function () {
  const BRAND_RED = "#B9392F";
  const BRAND_RED_DARK = "#9A3228";
  const INK = "#9A3228";

  function renderLogo(className) {
    const cfg = window.APP_CONFIG;
    if (cfg.logoUrl) {
      return `
        <div class="brand-logo-wrap ${className || ""}">
          <img src="${cfg.logoUrl}" alt="Generali" class="brand-logo-img" />
        </div>
      `;
    }
    return `
      <div class="brand-logo-placeholder ${className || ""}" role="img" aria-label="${cfg.logoPlaceholderText}">
        <span class="logo-wing-mark" aria-hidden="true">
          <svg viewBox="0 0 28 24" width="22" height="19" fill="none">
            <path d="M3 18C3 10 9 5 18 4C16 7 15 9 17 11C19 9 22 7 25 6C23 11 19 16 12 18C8 19 5 19 3 18Z" fill="${BRAND_RED}"/>
            <circle cx="14" cy="12" r="2.2" fill="#FFFFFF"/>
          </svg>
        </span>
        <span class="logo-placeholder-text">${cfg.logoPlaceholderText}</span>
      </div>
    `;
  }

  function renderGeni(pose, size) {
    const w = size || 160;
    const spriteMap = {
      wave: { src: "assets/sprites_v3/hit-4.png", cls: "geni-anim-wave", sparkle: true },
      intro: { src: "assets/sprites_v3/hit-4.png", cls: "geni-anim-wave", sparkle: true },
      guide: { src: "assets/sprites_v3/jump-1.png", cls: "geni-anim-guide", sparkle: false },
      cheer: { src: "assets/sprites_v3/jump-3.png", cls: "geni-anim-cheer", sparkle: true },
      reward: { src: "assets/sprites_v3/jump-3.png", cls: "geni-anim-cheer", sparkle: true },
      celebrate: { src: "assets/sprites_v3/jump-3.png", cls: "geni-anim-celebrate", sparkle: true },
      jump: { src: "assets/sprites_v3/jump-2.png", cls: "geni-anim-jump", sparkle: true },
      run: { src: "assets/sprites_v3/run-1.png", cls: "geni-anim-wave", sparkle: false },
      stumble: { src: "assets/sprites_v3/hit-3.png", cls: "geni-anim-guide", sparkle: false },
      idle: { src: "assets/sprites_v3/hit-4.png", cls: "geni-anim-guide", sparkle: false },
    };
    const chosen = spriteMap[pose] || spriteMap.idle;
    return `
      <span class="geni-mascot-wrap ${chosen.cls}" style="width:${w}px;">
        <img src="${chosen.src}" alt="Mascot Geni - Sư tử họa sĩ Generali" class="geni-mascot-img" draggable="false" />
        ${chosen.sparkle ? `
          <span class="geni-sparkle geni-sp-1" aria-hidden="true">✦</span>
          <span class="geni-sparkle geni-sp-2" aria-hidden="true">★</span>
          <span class="geni-sparkle geni-sp-3" aria-hidden="true">✦</span>
        ` : ""}
      </span>
    `;
  }

  function renderElementIcon(elementId, color, size) {
    const s = size || 44;
    const c = color || "#F2B649";
    const icons = {
      sun_road: `
        <svg viewBox="0 0 64 64" width="${s}" height="${s}">
          <circle cx="32" cy="24" r="18" fill="${c}" opacity="0.2"/>
          <circle cx="32" cy="24" r="12" fill="${c}"/>
          <circle cx="28" cy="20" r="4" fill="#FFFFFF" opacity="0.45"/>
          <path d="M10 56 Q26 39 32 38 Q38 39 54 56 Z" fill="#F2DEC8"/>
          <rect x="30" y="42" width="4" height="5" rx="2" fill="#FFFFFF"/>
          <rect x="30" y="49" width="4" height="5" rx="2" fill="#FFFFFF"/>
        </svg>`,
      clock_cup_leaf: `
        <svg viewBox="0 0 64 64" width="${s}" height="${s}">
          <circle cx="25" cy="28" r="15" fill="${c}" opacity="0.25"/>
          <circle cx="25" cy="28" r="12" fill="#FFFFFF"/>
          <rect x="23.5" y="20" width="3" height="9" rx="1.5" fill="${BRAND_RED}"/>
          <rect x="24" y="26.5" width="7" height="3" rx="1.5" fill="${BRAND_RED_DARK}"/>
          <path d="M38 30 H54 L51.5 52 C51 54.5 41 54.5 40.5 52 Z" fill="${c}"/>
          <rect x="41" y="34" width="10" height="3" rx="1.5" fill="#FFFFFF" opacity="0.65"/>
          <path d="M14 50 C13 38 25 36 32 43 C30 53 20 55 14 50 Z" fill="#77BE7B"/>
        </svg>`,
      heart_sprout: `
        <svg viewBox="0 0 64 64" width="${s}" height="${s}">
          <path d="M32 54 C12 40 8 26 16 18 C22 12 30 15 32 23 C34 15 42 12 48 18 C56 26 52 40 32 54 Z" fill="${c}"/>
          <ellipse cx="22" cy="25" rx="4.5" ry="2.8" transform="rotate(-35 22 25)" fill="#FFFFFF" opacity="0.45"/>
          <path d="M32 23 Q34 9 47 8 Q45 21 32 23 Z" fill="#8CD08E"/>
        </svg>`,
      piggy_umbrella: `
        <svg viewBox="0 0 64 64" width="${s}" height="${s}">
          <path d="M9 32 C10 15 22 9 32 9 C42 9 54 15 55 32 Z" fill="${c}"/>
          <path d="M22 14 C25 11 32 10 38 11 C32 17 29 24 29 32 H16 C17 24 19 18 22 14 Z" fill="#FFFFFF" opacity="0.22"/>
          <rect x="30.2" y="31" width="3.6" height="12" rx="1.8" fill="${BRAND_RED_DARK}"/>
          <rect x="19" y="42" width="26" height="16" rx="8" fill="#FBE8E4"/>
          <rect x="27" y="45" width="10" height="3" rx="1.5" fill="${c}"/>
          <circle cx="32" cy="52" r="3" fill="${c}"/>
        </svg>`,
      shield_heart: `
        <svg viewBox="0 0 64 64" width="${s}" height="${s}">
          <path d="M32 7 L54 16 V32 C54 45 44 53 32 58 C20 53 10 45 10 32 V16 Z" fill="${c}"/>
          <path d="M32 13 L48 20 V32 C48 41 41 47 32 51 V13 Z" fill="#FFFFFF" opacity="0.18"/>
          <path d="M32 42 C22 35 20 28 24 24 C27 21 31 23 32 27 C33 23 37 21 40 24 C44 28 42 35 32 42 Z" fill="#FFFFFF"/>
        </svg>`,
      vita_card_cross: `
        <svg viewBox="0 0 64 64" width="${s}" height="${s}">
          <rect x="7" y="18" width="44" height="30" rx="9" fill="${c}" transform="rotate(-4 29 33)"/>
          <rect x="13" y="25" width="14" height="8" rx="3" fill="#FFFFFF" opacity="0.88" transform="rotate(-4 20 29)"/>
          <rect x="13" y="39" width="24" height="3.5" rx="1.75" fill="#FFFFFF" opacity="0.7" transform="rotate(-4 25 40.5)"/>
          <circle cx="48" cy="20" r="12" fill="#FFFFFF"/>
          <rect x="45.8" y="13" width="4.4" height="14" rx="2.2" fill="${BRAND_RED}"/>
          <rect x="41" y="17.8" width="14" height="4.4" rx="2.2" fill="${BRAND_RED}"/>
        </svg>`,
      magnifier_doc: `
        <svg viewBox="0 0 64 64" width="${s}" height="${s}">
          <rect x="11" y="9" width="33" height="43" rx="8" fill="#FFFFFF"/>
          <rect x="18" y="18" width="19" height="4" rx="2" fill="${c}" opacity="0.7"/>
          <rect x="18" y="27" width="17" height="4" rx="2" fill="${c}" opacity="0.48"/>
          <rect x="18" y="36" width="12" height="4" rx="2" fill="${c}" opacity="0.35"/>
          <rect x="44" y="42" width="16" height="6.5" rx="3.25" transform="rotate(45 48 48)" fill="${BRAND_RED_DARK}"/>
          <circle cx="40" cy="39" r="12" fill="${c}" opacity="0.85"/>
          <circle cx="40" cy="39" r="8" fill="#FFFFFF" opacity="0.72"/>
          <ellipse cx="37" cy="35.5" rx="3.2" ry="1.8" transform="rotate(-25 37 35.5)" fill="#FFFFFF"/>
        </svg>`,
      brush_future: `
        <svg viewBox="0 0 64 64" width="${s}" height="${s}">
          <path d="M12 51 C13 39 24 37 31 44 C26 53 18 55 12 51 Z" fill="${c}"/>
          <path d="M27 42 L49 12 C51.5 8.8 56 12.2 53 16 L32.5 46 Z" fill="#C48A62"/>
          <path d="M23 45 L30.5 50.5 L34 45.5 L26.5 40 Z" fill="#E3DCDC"/>
          <circle cx="47" cy="44" r="4" fill="${c}" opacity="0.6"/>
          <circle cx="18" cy="20" r="3" fill="${c}" opacity="0.65"/>
          <path d="M34 14 L36.2 19 L41 20.5 L36.2 22 L34 27 L31.8 22 L27 20.5 L31.8 19 Z" fill="#F2B649"/>
        </svg>`,
    };
    return icons[elementId] || icons.sun_road;
  }

  function renderSmallIcon(name, color) {
    const c = color || BRAND_RED;
    const map = {
      briefcase: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="3" y="7" width="18" height="13" rx="4" fill="${c}" opacity="0.2"/><rect x="3" y="7" width="18" height="6" rx="3" fill="${c}"/><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`,
      compass: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><circle cx="12" cy="12" r="9.5" fill="${c}" opacity="0.18"/><polygon points="10,10 16,8 14,14 8,16" fill="${c}"/></svg>`,
      sprout: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="11" y="10" width="2.2" height="11" rx="1.1" fill="#6AA86A"/><path d="M12 11C12 5.5 6.5 3.5 3.5 6c1 5.5 5.5 6.5 8.5 5Z" fill="${c}"/><path d="M12 13c0-4.5 5.5-6.5 8.5-4-1 5.5-5.5 6.5-8.5 4Z" fill="#77BE7B"/></svg>`,
      calendar: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="3" y="5" width="18" height="16" rx="4" fill="${c}" opacity="0.18"/><rect x="3" y="5" width="18" height="5.5" rx="2.75" fill="${c}"/><circle cx="8" cy="15" r="1.8" fill="${c}"/><circle cx="12" cy="15" r="1.8" fill="${c}" opacity="0.5"/></svg>`,
      droplet: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M12 3s7.5 7.4 7.5 12.2a7.5 7.5 0 0 1-15 0C4.5 10.4 12 3 12 3Z" fill="${c}"/><ellipse cx="9.5" cy="14" rx="1.6" ry="2.8" fill="#FFFFFF" opacity="0.5"/></svg>`,
      clock: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><circle cx="12" cy="12" r="9.5" fill="${c}" opacity="0.18"/><rect x="11" y="6.5" width="2.4" height="6.2" rx="1.2" fill="${c}"/><rect x="11" y="11" width="5.2" height="2.4" rx="1.2" fill="${c}"/></svg>`,
      coin: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><circle cx="12" cy="12" r="9.5" fill="${c}"/><circle cx="12" cy="12" r="6" fill="#FFFFFF" opacity="0.28"/><rect x="11" y="7.5" width="2" height="9" rx="1" fill="#FFFFFF"/></svg>`,
      search: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><circle cx="10.5" cy="10.5" r="7" fill="${c}" opacity="0.22"/><circle cx="10.5" cy="10.5" r="4.2" fill="#FFFFFF" opacity="0.7"/><rect x="15.5" y="14" width="6.5" height="3" rx="1.5" transform="rotate(45 16 16)" fill="${c}"/></svg>`,
      jar: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="6" y="7" width="12" height="14" rx="4.5" fill="${c}" opacity="0.22"/><rect x="8" y="3.5" width="8" height="3.5" rx="1.5" fill="${c}"/><rect x="9" y="12" width="6" height="2.6" rx="1.3" fill="${c}"/></svg>`,
      badge: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M12 2.5 20 6v6c0 5-3.6 8-8 9.5-4.4-1.5-8-4.5-8-9.5V6l8-3.5Z" fill="${c}"/><rect x="10.8" y="8" width="2.4" height="8" rx="1.2" fill="#FFFFFF"/><rect x="8" y="10.8" width="8" height="2.4" rx="1.2" fill="#FFFFFF"/></svg>`,
      home: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="${c}" opacity="0.22"/><path d="M2.5 11.5 12 3.5l9.5 8Z" fill="${c}"/><rect x="10" y="14" width="4" height="7" rx="2" fill="${c}"/></svg>`,
      shield: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M12 2.5 20.5 6v6c0 5.2-3.7 8.3-8.5 9.6-4.8-1.3-8.5-4.4-8.5-9.6V6L12 2.5Z" fill="${c}"/><path d="M12 5.5 18 8v4c0 3.7-2.6 6-6 7.1V5.5Z" fill="#FFFFFF" opacity="0.22"/></svg>`,
      shield_star: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M12 2.5 20.5 6v6c0 5.2-3.7 8.3-8.5 9.6-4.8-1.3-8.5-4.4-8.5-9.6V6L12 2.5Z" fill="${c}"/><path d="m12 7.5 1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4Z" fill="#FFFFFF"/></svg>`,
      hospital: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none"><rect x="4" y="4" width="16" height="17" rx="4.5" fill="${c}" opacity="0.16"/><rect x="10.7" y="7" width="2.6" height="8" rx="1.3" fill="${c}"/><rect x="8" y="9.7" width="8" height="2.6" rx="1.3" fill="${c}"/><rect x="9.5" y="17" width="5" height="4" rx="1.2" fill="${c}" opacity="0.55"/></svg>`,
      stethoscope: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none"><path d="M6 4v5a4 4 0 0 0 8 0V4" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><path d="M10 13v2a5 5 0 0 0 10 0v-2" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><circle cx="20" cy="11" r="2.8" fill="${c}"/></svg>`,
      tooth: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none"><path d="M7.5 4C5 4 4 6.5 4.8 9.2c.6 2 1.2 3.2 1.5 5.4.4 2.8 1.3 5.4 2.5 5.4 1.2 0 1.4-4 3.2-4s2 4 3.2 4c1.2 0 2.1-2.6 2.5-5.4.3-2.2.9-3.4 1.5-5.4C20 6.5 19 4 16.5 4c-1.8 0-3 1-4.5 1S9.3 4 7.5 4Z" fill="${c}" opacity="0.88"/><ellipse cx="9" cy="8.5" rx="1.5" ry="2.2" fill="#FFFFFF" opacity="0.5"/></svg>`,
      baby: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none"><circle cx="12" cy="12" r="8" fill="${c}" opacity="0.22"/><circle cx="9.2" cy="11" r="1.2" fill="${c}"/><circle cx="14.8" cy="11" r="1.2" fill="${c}"/><path d="M9.5 14.2c1.4 1.2 3.6 1.2 5 0" stroke="${c}" stroke-width="2" stroke-linecap="round"/><path d="M12 4.2c-1.2-1.8-2.8-.4-1.5 1.2" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`,
      sparkle: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="m12 2.5 2.4 6.4L21 11.5l-6.6 2.4L12 20.5l-2.4-6.6L3 11.5l6.6-2.6Z" fill="${c}"/></svg>`,
      hourglass: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="6" y="3" width="12" height="2.6" rx="1.3" fill="${c}"/><rect x="6" y="18.4" width="12" height="2.6" rx="1.3" fill="${c}"/><path d="M7.5 5.6 12 11.8l4.5-6.2ZM12 12.2 7.5 18.4h9Z" fill="${c}" opacity="0.32"/></svg>`,
      scale: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="11" y="3" width="2" height="18" rx="1" fill="${c}"/><rect x="5" y="6" width="14" height="2.2" rx="1.1" fill="${c}"/><path d="M6.2 8 3 14.5a3.4 3.4 0 0 0 6.4 0ZM17.8 8l-3.2 6.5a3.4 3.4 0 0 0 6.4 0Z" fill="${c}" opacity="0.32"/></svg>`,
      document: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="5" y="3" width="14" height="18" rx="3.5" fill="${c}" opacity="0.18"/><rect x="8.5" y="9" width="7" height="2.2" rx="1.1" fill="${c}"/><rect x="8.5" y="13.5" width="5" height="2.2" rx="1.1" fill="${c}"/></svg>`,
      book: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="4" y="3" width="16" height="18" rx="3.5" fill="${c}" opacity="0.22"/><rect x="4" y="3" width="4.5" height="18" rx="2" fill="${c}"/></svg>`,
      wallet: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="3" y="6" width="18" height="13" rx="4" fill="${c}" opacity="0.22"/><rect x="15" y="11" width="6.5" height="4" rx="2" fill="${c}"/></svg>`,
      layers: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><polygon points="12,3 21.5,8.5 12,14 2.5,8.5" fill="${c}"/><polygon points="12,10.5 21.5,15.5 12,21 2.5,15.5" fill="${c}" opacity="0.35"/></svg>`,
      jump: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><rect x="4" y="18.5" width="16" height="2.5" rx="1.25" fill="${c}" opacity="0.32"/><path d="M12 4.5 17 9.5h-3v6h-4v-6H7Z" fill="${c}"/></svg>`,
      gate: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M4 21V11a8 8 0 0 1 16 0v10h-4.5v-9a3.5 3.5 0 0 0-7 0v9Z" fill="${c}"/></svg>`,
      palette: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-2 0-3 2-.5 3.5-.5A3.5 3.5 0 0 0 21 12 9 9 0 0 0 12 3Z" fill="${c}" opacity="0.22"/><circle cx="8" cy="11" r="1.8" fill="${BRAND_RED}"/><circle cx="12" cy="7.5" r="1.8" fill="#F2B649"/><circle cx="16.2" cy="10.8" r="1.8" fill="#77BE7B"/></svg>`,
      canvas: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><rect x="3.5" y="4" width="17" height="12.5" rx="3" fill="${c}" opacity="0.2"/><path d="M7.5 13 11 9.5l2.5 2.5 2-2 2.5 3Z" fill="${c}"/><rect x="8" y="16" width="2" height="5" rx="1" fill="${c}"/><rect x="14" y="16" width="2" height="5" rx="1" fill="${c}"/></svg>`,
      tapHand: `<svg viewBox="0 0 36 36" width="28" height="28" fill="none"><circle cx="15" cy="11" r="8" fill="${c}" opacity="0.22"/><path d="M15 10.5v12l-3-2.5c-1.2-1-3-.4-2.5 1.1L12 28c.8 2 2.4 3 4.8 3h4.4c2.8 0 4.8-2 4.8-4.8v-6.7c0-1.6-1.7-2.6-3-1.8-.3-1.4-1.8-2.2-3-1.6-.4-1.3-1.9-2-3-1.3V10.5a2 2 0 0 0-4 0Z" fill="${c}"/></svg>`,
      soundOn: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><polygon points="4,9 9,9 14.5,4.5 14.5,19.5 9,15 4,15" fill="${BRAND_RED}"/><path d="M17.5 8.5a5 5 0 0 1 0 7M20 6a8.5 8.5 0 0 1 0 12" stroke="${BRAND_RED}" stroke-width="2.2" stroke-linecap="round"/></svg>`,
      soundOff: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><polygon points="4,9 9,9 14.5,4.5 14.5,19.5 9,15 4,15" fill="#C9A8A4"/><path d="m17.5 9.5 4.5 5M22 9.5l-4.5 5" stroke="${BRAND_RED_DARK}" stroke-width="2.2" stroke-linecap="round"/></svg>`,
      pause: `<svg viewBox="0 0 24 24" width="22" height="22" fill="${BRAND_RED}"><rect x="6" y="4.5" width="4.6" height="15" rx="2.3"/><rect x="13.4" y="4.5" width="4.6" height="15" rx="2.3"/></svg>`,
    };
    return map[name] || map.sparkle;
  }

  function renderPencilSVG(color, symbolName, isYellowMode) {
    return `
      <svg viewBox="0 0 68 128" width="54" height="102" aria-hidden="true">
        <g transform="translate(8,4)">
          <rect x="12" y="2" width="28" height="16" rx="7" fill="#E99A96"/>
          <rect x="12" y="14" width="28" height="10" rx="2" fill="#ECE6E4"/>
          <rect x="12" y="24" width="28" height="66" rx="2" fill="${color}"/>
          <rect x="15" y="24" width="6" height="66" fill="#FFFFFF" opacity="0.28"/>
          <rect x="33" y="24" width="7" height="66" fill="#000000" opacity="0.08"/>
          <circle cx="26" cy="56" r="11.5" fill="#FFFFFF"/>
          <g transform="translate(17, 47) scale(0.75)">
            ${renderSmallIcon(symbolName, isYellowMode ? "#B5781A" : BRAND_RED).replace(/width="22" height="22"/, 'width="24" height="24"')}
          </g>
          <polygon points="12,90 40,90 26,118" fill="#F2DEC6"/>
          <polygon points="21,108 31,108 26,118" fill="${color}"/>
        </g>
      </svg>
    `;
  }

  function renderUmbrellaSVG(color, isOpen) {
    if (isOpen) {
      return `
        <svg viewBox="0 0 92 84" width="76" height="70" aria-hidden="true">
          <rect x="44" y="38" width="4" height="28" rx="2" fill="${BRAND_RED_DARK}"/>
          <path d="M46 66 C46 74 36 75 35 68" fill="none" stroke="${BRAND_RED_DARK}" stroke-width="4" stroke-linecap="round"/>
          <circle cx="46" cy="8" r="3.5" fill="${color}"/>
          <path d="M8 42 C10 16 28 10 46 10 C64 10 82 16 84 42 Q74 36 64 42 Q55 36 46 42 Q37 36 28 42 Q18 36 8 42 Z" fill="${color}"/>
          <path d="M30 14 C34 11 40 10 46 10 C42 20 39 30 39 40 Q32 36 26 40 C26 29 28 20 30 14 Z" fill="#FFFFFF" opacity="0.22"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 92 84" width="76" height="70" aria-hidden="true">
        <rect x="44" y="42" width="4" height="24" rx="2" fill="${BRAND_RED_DARK}"/>
        <path d="M46 66 C46 74 36 75 35 68" fill="none" stroke="${BRAND_RED_DARK}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="46" cy="7.5" r="3.5" fill="${color}"/>
        <path d="M34 12 Q46 6 58 12 L52 48 Q46 44 40 48 Z" fill="${color}"/>
        <path d="M39 11 Q42 9 45 9 L44 45 Q42 44 40 46 Z" fill="#FFFFFF" opacity="0.22"/>
      </svg>
    `;
  }

  function renderShieldSVG(color, glowing) {
    return `
      <svg viewBox="0 0 76 86" width="62" height="70" aria-hidden="true">
        ${glowing ? `<path d="M38 2 L70 14 V38 C70 58 55 72 38 82 C21 72 6 58 6 38 V14 Z" fill="#FFE6A8" opacity="0.65"/>` : ""}
        <path d="M38 6 L66 17 V37 C66 54 53 67 38 76 C23 67 10 54 10 37 V17 Z" fill="${color}"/>
        <path d="M38 14 L58 22 V37 C58 49 48 59 38 66 V14 Z" fill="#FFFFFF" opacity="0.2"/>
        <path d="M38 49 C26 42 23 34 27 29 C31 25 36 27 38 31 C40 27 45 25 49 29 C53 34 50 42 38 49 Z" fill="#FFFFFF"/>
      </svg>
    `;
  }

  function renderFutureGateSVG(gateId) {
    if (gateId === "green") {
      return `
        <svg viewBox="0 0 96 96" width="76" height="76" aria-hidden="true">
          <path d="M16 86 V42 A32 32 0 0 1 80 42 V86 Z" fill="#DCEFE0"/>
          <path d="M26 86 V44 A22 22 0 0 1 70 44 V86 Z" fill="#6BB87D"/>
          <path d="M48 66 C38 56 38 42 48 34 C58 42 58 56 48 66 Z" fill="#FFFFFF"/>
          <rect x="46.8" y="38" width="2.4" height="24" rx="1.2" fill="#5CA36C"/>
        </svg>`;
    }
    if (gateId === "red") {
      return `
        <svg viewBox="0 0 96 96" width="76" height="76" aria-hidden="true">
          <path d="M16 86 V42 A32 32 0 0 1 80 42 V86 Z" fill="#FBE6E3"/>
          <path d="M26 86 V44 A22 22 0 0 1 70 44 V86 Z" fill="${BRAND_RED}"/>
          <path d="M48 32 L64 39 V50 C64 60 57 67 48 72 C39 67 32 60 32 50 V39 Z" fill="#FFFFFF"/>
          <rect x="46" y="44" width="4" height="14" rx="2" fill="${BRAND_RED}"/>
          <rect x="41" y="49" width="14" height="4" rx="2" fill="${BRAND_RED}"/>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 96 96" width="76" height="76" aria-hidden="true">
        <defs>
          <linearGradient id="rainbowGateGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F2B649"/>
            <stop offset="35%" stop-color="#77BE7B"/>
            <stop offset="68%" stop-color="${BRAND_RED}"/>
            <stop offset="100%" stop-color="#927DB7"/>
          </linearGradient>
        </defs>
        <path d="M16 86 V42 A32 32 0 0 1 80 42 V86 Z" fill="#FFF3EE"/>
        <path d="M26 86 V44 A22 22 0 0 1 70 44 V86 Z" fill="url(#rainbowGateGrad)"/>
        <circle cx="48" cy="50" r="13.5" fill="#FFFFFF"/>
        <path d="m48 40 2.8 6.2 6.8.7-5 4.6 1.5 6.6-6.1-3.4-6.1 3.4 1.5-6.6-5-4.6 6.8-.7Z" fill="#F2B649"/>
      </svg>`;
  }

  function renderBrushStrokeSVG(color) {
    return `
      <svg viewBox="0 0 92 146" width="74" height="118" class="paintbrush-svg" aria-hidden="true">
        <defs>
          <linearGradient id="woodHandle_${color.replace("#", "")}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#D9A377"/>
            <stop offset="60%" stop-color="#B87E52"/>
            <stop offset="100%" stop-color="#99633B"/>
          </linearGradient>
        </defs>
        <ellipse cx="46" cy="134" rx="28" ry="8" fill="${color}" opacity="0.32"/>
        <path d="M38 68 C38 92 34 114 39 128 C41 134 51 134 53 128 C58 114 54 92 54 68 Z" fill="url(#woodHandle_${color.replace("#", "")})"/>
        <path d="M43 74 C43 92 42 108 44 122" stroke="#FFFFFF" stroke-opacity="0.36" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <rect x="35" y="48" width="22" height="22" rx="5" fill="#ECE6E6"/>
        <rect x="35" y="55" width="22" height="2.4" fill="#CFC6C6"/>
        <rect x="35" y="62" width="22" height="2.4" fill="#CFC6C6"/>
        <rect x="39" y="50" width="4" height="18" rx="2" fill="#FFFFFF" opacity="0.72"/>
        <path d="M35 49 C28 36 33 20 47 8 C54 19 64 34 57 49 Z" fill="${color}"/>
        <path d="M41 42 C38 33 41 24 46 16" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        <path d="M62 24 C66 24 68 30 65 33 C62 36 59 32 62 24 Z" fill="${color}"/>
        <path d="M24 22 L26 27 L31 28 L26 30 L24 35 L22 30 L17 28 L22 27 Z" fill="#F2B649"/>
      </svg>
    `;
  }

  window.SVGArt = {
    INK,
    renderLogo,
    renderGeni,
    renderElementIcon,
    renderSmallIcon,
    renderPencilSVG,
    renderUmbrellaSVG,
    renderShieldSVG,
    renderFutureGateSVG,
    renderBrushStrokeSVG,
  };
})();

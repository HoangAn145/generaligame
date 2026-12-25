/**
 * NativeRunner — Thế giới chạy 2D thuần HTML5 Canvas (0 phụ thuộc CDN, chạy mượt
 * cả offline lẫn file://), thiết kế theo phong cách **Lineless Chibi Illustration**
 * (KHÔNG viền đen, KHÔNG hạt noise) hài hòa với 2 màu đỏ thương hiệu (#B9392F, #9A3228)
 * và trắng tinh khôi (#FFFFFF).
 *
 * Đặc điểm:
 * - Bầu trời pastel mịn + tia nắng xiên dịu nhẹ + mây kem bồng bềnh không viền
 * - Đồi xanh organic, rừng cây tròn mềm mại, nhà gỗ trắng mái đỏ (#B9392F / #9A3228)
 * - Cối xay gió trắng mái đỏ quay đều, bụi cây xanh ngọc tiền cảnh & hoa chibi không viền
 * - Con đường sáng kem sạch sẽ, dễ nhìn vật cản và tôn bật nhân vật Geni áo đỏ
 * - 11 chướng ngại vật chibi không viền tỉ lệ 0.88x + cổng trạm đỏ-trắng thân thiện
 * - Bộ 12 sprite Geni v2 (RUN / JUMP / HIT) với chu kỳ chạy bám đất tự nhiên, mượt mà
 */
(function () {
  const BRAND_RED = "#B9392F";
  const BRAND_RED_DARK = "#9A3228";
  const BRAND_WHITE = "#FFFFFF";
  const CREAM_WHITE = "#FFF8F6";
  const SOFT_INK = "#6E3A34";

  const THEME_PALETTES = {
    morning: {
      skyTop: "#7DC3D8", skyMid: "#CBE6E4", skyBot: "#FBF1DC",
      mtnBack: "#83B0B6", mtnFront: "#66959C", mtnShade: "#548088",
      hillFar: "#C4D67C", hillMid: "#A2C264", hillNear: "#7EA84E",
      fgBushDark: "#245C5A", fgBushMid: "#367A6E", fgBushLight: "#559D78",
      roadTop: "#E8CCA9", roadMid: "#DEC09B", roadBot: "#D2B18B",
      roadEdge: "#FFFFFF", roadDash: "rgba(255,255,255,0.92)",
      houseWall: "#FFFBF5", houseShade: "#E9DED2", roof: "#B9392F", roofShade: "#9A3228",
      cloudTop: "#FFFDF7", cloudBot: "#EFE6D4",
      sun: "#F7C458", sunCore: "#FFE792",
      mistAlpha: 0, isRain: false, isWind: false,
    },
    morning_busy: {
      skyTop: "#7DC3DE", skyMid: "#C3E5F0", skyBot: "#F6EFE2",
      mtnBack: "#7CA9B8", mtnFront: "#6290A2", mtnShade: "#4E7B8E",
      hillFar: "#BAD27C", hillMid: "#97BC64", hillNear: "#76A14E",
      fgBushDark: "#245A5B", fgBushMid: "#367A72", fgBushLight: "#529B7B",
      roadTop: "#E3CFC0", roadMid: "#D8C1B0", roadBot: "#CBB2A0",
      roadEdge: "#FFFFFF", roadDash: "rgba(255,255,255,0.92)",
      houseWall: "#FFFDF9", houseShade: "#E8DFDA", roof: "#B9392F", roofShade: "#9A3228",
      cloudTop: "#FFFFFF", cloudBot: "#E4EFF4",
      sun: "#F6C85A", sunCore: "#FFEBA0",
      mistAlpha: 0, isRain: false, isWind: false,
    },
    fog: {
      skyTop: "#BDD9E0", skyMid: "#DAE9EA", skyBot: "#F5F2E8",
      mtnBack: "#9BB5B8", mtnFront: "#85A2A6", mtnShade: "#728E92",
      hillFar: "#C2D2A0", hillMid: "#A2BC85", hillNear: "#84A36E",
      fgBushDark: "#38635E", fgBushMid: "#4D7E72", fgBushLight: "#699B84",
      roadTop: "#DDD7CE", roadMid: "#D1CAC0", roadBot: "#C4BCB1",
      roadEdge: "#FFFFFF", roadDash: "rgba(255,255,255,0.88)",
      houseWall: "#FAF8F4", houseShade: "#E4DDD6", roof: "#B9392F", roofShade: "#9A3228",
      cloudTop: "#FCFBF6", cloudBot: "#E5ECEB",
      sun: "#FBF7DF", sunCore: "#FFFFFF",
      mistAlpha: 0.22, isRain: false, isWind: false,
    },
    rain: {
      skyTop: "#7DA7BE", skyMid: "#A8C6D6", skyBot: "#D2E2E8",
      mtnBack: "#7A99A8", mtnFront: "#628294", mtnShade: "#506E80",
      hillFar: "#A9C48C", hillMid: "#87AE72", hillNear: "#69945A",
      fgBushDark: "#245458", fgBushMid: "#347070", fgBushLight: "#4D8E7F",
      roadTop: "#CFD4D8", roadMid: "#C3C8CD", roadBot: "#B6BBC1",
      roadEdge: "#FFFFFF", roadDash: "rgba(255,255,255,0.88)",
      houseWall: "#FAF8F5", houseShade: "#E2E0DC", roof: "#B9392F", roofShade: "#9A3228",
      cloudTop: "#F2F7FA", cloudBot: "#C2D5E0",
      sun: "#F6F3DD", sunCore: "#FFFFFF",
      mistAlpha: 0.08, isRain: true, isWind: false,
    },
    windy: {
      skyTop: "#EEA164", skyMid: "#F5BE88", skyBot: "#FBE3B8",
      mtnBack: "#C28E76", mtnFront: "#A87462", mtnShade: "#8E5E4F",
      hillFar: "#C8CC78", hillMid: "#A4B25B", hillNear: "#849848",
      fgBushDark: "#386050", fgBushMid: "#4D7C62", fgBushLight: "#6A9A72",
      roadTop: "#DFCEB9", roadMid: "#D2C0A9", roadBot: "#C5B198",
      roadEdge: "#FFFFFF", roadDash: "rgba(255,255,255,0.92)",
      houseWall: "#FFF9F0", houseShade: "#E9DBD0", roof: "#B9392F", roofShade: "#9A3228",
      cloudTop: "#FFF8EE", cloudBot: "#F2D5B8",
      sun: "#FFF0B0", sunCore: "#FFFDE8",
      mistAlpha: 0, isRain: false, isWind: true,
    },
    vita: {
      skyTop: "#9CCBE4", skyMid: "#E6D2DF", skyBot: "#F8EDE8",
      mtnBack: "#94B3BD", mtnFront: "#7A9CA8", mtnShade: "#648692",
      hillFar: "#BED282", hillMid: "#9ABA68", hillNear: "#78A050",
      fgBushDark: "#245A5A", fgBushMid: "#367A6E", fgBushLight: "#559D78",
      roadTop: "#DCD4CC", roadMid: "#D0C6BD", roadBot: "#C3B7AD",
      roadEdge: "#FFFFFF", roadDash: "rgba(255,255,255,0.94)",
      houseWall: "#FFFFFF", houseShade: "#EAE0DE", roof: "#B9392F", roofShade: "#9A3228",
      cloudTop: "#FFFFFF", cloudBot: "#F2E1E4",
      sun: "#F7CC66", sunCore: "#FFF0AC",
      mistAlpha: 0, isRain: false, isWind: false,
    },
    library: {
      skyTop: "#7FC3DC", skyMid: "#C3E5EE", skyBot: "#F6EFE0",
      mtnBack: "#7CA6B8", mtnFront: "#628CA2", mtnShade: "#4F788E",
      hillFar: "#BAD47C", hillMid: "#97BE64", hillNear: "#75A14E",
      fgBushDark: "#245A5A", fgBushMid: "#367A6E", fgBushLight: "#559D78",
      roadTop: "#E0CFC0", roadMid: "#D5C2B2", roadBot: "#C8B3A2",
      roadEdge: "#FFFFFF", roadDash: "rgba(255,255,255,0.92)",
      houseWall: "#FFFDF9", houseShade: "#E9DFDA", roof: "#B9392F", roofShade: "#9A3228",
      cloudTop: "#FFFFFF", cloudBot: "#E2EEF2",
      sun: "#F6CB62", sunCore: "#FFEEA6",
      mistAlpha: 0, isRain: false, isWind: false,
    },
    studio: {
      skyTop: "#92BEF0", skyMid: "#DFCEF2", skyBot: "#FBF1EE",
      mtnBack: "#7D8FC2", mtnFront: "#6678AE", mtnShade: "#546598",
      hillFar: "#B8D678", hillMid: "#94BC5E", hillNear: "#72A04A",
      fgBushDark: "#245A5A", fgBushMid: "#367A6E", fgBushLight: "#559D78",
      roadTop: "#DED3CA", roadMid: "#D2C5BB", roadBot: "#C5B7AC",
      roadEdge: "#FFFFFF", roadDash: "rgba(255,255,255,0.95)",
      houseWall: "#FFFDFB", houseShade: "#EAE0E2", roof: "#B9392F", roofShade: "#9A3228",
      cloudTop: "#FFFFFF", cloudBot: "#EAE0F2",
      sun: "#FCE074", sunCore: "#FFF7BC",
      mistAlpha: 0, isRain: false, isWind: false,
    },
  };

  let canvas = null;
  let ctx = null;
  let w = 1280;
  let h = 720;
  let dpr = 1;
  let roadTopY = 470;
  let groundY = 550;
  let roadBottomY = 605;

  let pal = THEME_PALETTES.morning;
  let currentStation = null;
  let activeSegment = false;
  let pausedByUI = true;
  let showGeni = false;

  let scrollDist = 0;
  let elapsedTime = 0;
  let segmentElapsed = 0;
  let segmentDuration = 9400;
  let lastTs = 0;
  let rafId = null;

  // Bộ 12 sprite Geni v3 đồng nhất bờm xù mềm mại (RUN / JUMP / HIT)
  const SPRITE_FRAMES = {
    run: [
      "assets/sprites_v3/run-1.png",
      "assets/sprites_v3/run-2.png",
      "assets/sprites_v3/run-3.png",
      "assets/sprites_v3/run-4.png",
    ],
    jump: [
      "assets/sprites_v3/jump-1.png",
      "assets/sprites_v3/jump-2.png",
      "assets/sprites_v3/jump-3.png",
      "assets/sprites_v3/jump-4.png",
    ],
    hit: [
      "assets/sprites_v3/hit-1.png",
      "assets/sprites_v3/hit-2.png",
      "assets/sprites_v3/hit-3.png",
      "assets/sprites_v3/hit-4.png",
    ],
  };

  let domLayerEl = null;
  let domSpriteEl = null;
  let domShadowEl = null;
  let currentSpriteUrl = "";
  let runSeqIdx = 0;
  let runFrameTimer = 0;
  let takeoffTimer = 0;
  let stumbleElapsed = 0;

  let playerX = 250;
  let playerY = 550;
  let playerVy = 0;
  let airborne = false;
  let stumbleTimer = 0;
  let stepSoundTimer = 0;
  let squashX = 1;
  let squashY = 1;
  let squashTimer = 0;
  let stretchTimer = 0;
  let sparkleTimer = 0;
  let shakeTimer = 0;

  let obstacles = [];
  let obstacleQueue = [];
  let particles = [];
  let clouds = [];
  let birds = [];
  let balloons = [];
  let rainDrops = [];
  let rainSplashes = [];
  let windLines = [];
  let floatingLeaves = [];
  let confettiBits = [];
  let gate = null;
  let gateSpawned = false;
  let gateReached = false;
  let paperGrainPattern = null;

  function buildPaperGrainPattern() {
    if (!ctx) return null;
    const size = 256;
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const octx = off.getContext("2d");
    const img = octx.createImageData(size, size);
    const d = img.data;

    // Seeded-like organic warm paper grain + subtle speckles (nhẹ dịu kiểu sách tranh màu nước)
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < d.length; i += 4) {
      const n = rand();
      if (n < 0.36) {
        // Hạt sáng kem nhẹ
        d[i] = 255;
        d[i + 1] = 250;
        d[i + 2] = 240;
        d[i + 3] = Math.round(10 + rand() * 14);
      } else if (n > 0.64) {
        // Hạt nâu ấm siêu mảnh kiểu giấy cotton
        d[i] = 112;
        d[i + 1] = 88;
        d[i + 2] = 74;
        d[i + 3] = Math.round(8 + rand() * 13);
      } else {
        d[i + 3] = 0;
      }
    }
    octx.putImageData(img, 0, 0);

    // Điểm thêm vài hạt sợi giấy & chấm nhỏ li ti giống ảnh mockup 8 trạm
    for (let k = 0; k < 220; k++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 0.6 + rand() * 1.1;
      octx.fillStyle = rand() > 0.45
        ? `rgba(116, 86, 68, ${(0.04 + rand() * 0.06).toFixed(3)})`
        : `rgba(255, 252, 244, ${(0.06 + rand() * 0.08).toFixed(3)})`;
      octx.beginPath();
      octx.arc(x, y, r, 0, Math.PI * 2);
      octx.fill();
    }

    return ctx.createPattern(off, "repeat");
  }

  function drawPaperGrainOverlay() {
    if (!paperGrainPattern) return;
    ctx.save();
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = paperGrainPattern;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function setSpriteFrame(url) {
    if (!domSpriteEl || currentSpriteUrl === url) return;
    currentSpriteUrl = url;
    domSpriteEl.setAttribute("src", url);
  }

  function syncDomGeni(bobPx, rotDeg) {
    if (!domLayerEl || !domSpriteEl) return;
    domLayerEl.classList.toggle("hidden", !showGeni);
    if (!showGeni) return;

    const gh = getGeniHeight();
    domSpriteEl.style.height = `${gh}px`;
    domSpriteEl.style.width = "auto";
    domSpriteEl.style.transform = `translate(${playerX}px, ${(playerY + (bobPx || 0)).toFixed(1)}px) translate(-50%, -100%) rotate(${(rotDeg || 0).toFixed(2)}deg) scale(${squashX.toFixed(3)}, ${squashY.toFixed(3)})`;

    if (domShadowEl) {
      const air = Math.max(0, groundY - playerY - (bobPx || 0));
      const sScale = Math.max(0.36, 1 - air / 290);
      domShadowEl.style.width = `${Math.round(gh * 0.52)}px`;
      domShadowEl.style.transform = `translate(${playerX}px, ${groundY + 5}px) translate(-50%, -50%) scale(${sScale.toFixed(3)}, 1)`;
    }
  }

  function resize() {
    if (!canvas) return;
    const parent = canvas.parentElement;
    w = (parent && parent.clientWidth) || window.innerWidth;
    h = (parent && parent.clientHeight) || window.innerHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    roadTopY = Math.round(h * 0.675);
    groundY = Math.round(h * 0.772);
    roadBottomY = Math.round(h * 0.842);
    playerX = Math.round(Math.max(135, Math.min(w * 0.21, 310)));
    if (!airborne) playerY = groundY;
  }

  function getGeniHeight() {
    return Math.round(Math.max(136, Math.min(212, h * 0.28)));
  }

  function getPropScale() {
    return Math.max(0.84, Math.min(1.24, h / 650));
  }

  function roundRectPath(x, y, rw, rh, r) {
    const rad = Math.min(r, rw / 2, rh / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + rw, y, x + rw, y + rh, rad);
    ctx.arcTo(x + rw, y + rh, x, y + rh, rad);
    ctx.arcTo(x, y + rh, x, y, rad);
    ctx.arcTo(x, y, x + rw, y, rad);
    ctx.closePath();
  }

  // --- 1. BẦU TRỜI, MẶT TRỜI DỊU & MÂY TRẮNG KHÔNG VIỀN ---
  function drawSkyAndSun() {
    const g = ctx.createLinearGradient(0, 0, 0, roadTopY + 12);
    g.addColorStop(0, pal.skyTop);
    g.addColorStop(0.56, pal.skyMid);
    g.addColorStop(1, pal.skyBot);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const stId = (currentStation && currentStation.id) || 1;

    // Cầu vồng mềm không viền tại Trạm 08
    if (stId === 8) {
      const rCols = [
        "rgba(255,204,102,0.42)",
        "rgba(130,218,120,0.42)",
        "rgba(104,202,248,0.42)",
        "rgba(244,148,176,0.42)",
        "rgba(186,146,240,0.42)",
      ];
      const cx = w * 0.54;
      const cy = roadTopY + 34;
      const baseR = Math.min(w, h) * 0.54;
      rCols.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(cx, cy, baseR - i * 16, Math.PI, 0, false);
        ctx.arc(cx, cy, baseR - (i + 1) * 16, 0, Math.PI, true);
        ctx.closePath();
        ctx.fill();
      });
    }

    // Hào quang mặt trời êm dịu
    const sx = w * 0.22;
    const sy = h * 0.2;
    const rg = ctx.createRadialGradient(sx, sy, 12, sx, sy, 210);
    rg.addColorStop(0, pal.sun);
    rg.addColorStop(0.38, "rgba(255, 245, 195, 0.36)");
    rg.addColorStop(1, "rgba(255, 245, 195, 0)");
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(sx, sy, 210, 0, Math.PI * 2);
    ctx.fill();

    // Tia nắng xiên mịn (lấy cảm hứng rừng xanh nắng ấm)
    for (let i = 0; i < 4; i++) {
      const bx = sx + i * (w * 0.16) - 36;
      const bw = 64 + (i % 2) * 32;
      const bg = ctx.createLinearGradient(bx, 0, bx + 150, roadTopY);
      bg.addColorStop(0, "rgba(255, 253, 236, 0.2)");
      bg.addColorStop(1, "rgba(255, 253, 236, 0)");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx + bw, 0);
      ctx.lineTo(bx + bw + 175, roadTopY);
      ctx.lineTo(bx + 175, roadTopY);
      ctx.closePath();
      ctx.fill();
    }

    // Đĩa mặt trời tròn mềm không viền
    const sunG = ctx.createRadialGradient(sx - 10, sy - 10, 4, sx, sy, 40);
    sunG.addColorStop(0, pal.sunCore);
    sunG.addColorStop(0.75, pal.sun);
    sunG.addColorStop(1, "rgba(255, 218, 120, 0.92)");
    ctx.fillStyle = sunG;
    ctx.beginPath();
    ctx.arc(sx, sy, 38, 0, Math.PI * 2);
    ctx.fill();

    // Vòm mây chân trời phồng to trắng kem ấm giống đúng 8 ảnh mockup
    const puffGap = 360;
    const puffPar = scrollDist * 0.08;
    const pStart = Math.floor(puffPar / puffGap) - 1;
    const pCount = Math.ceil(w / puffGap) + 3;
    ctx.fillStyle = "rgba(255, 253, 246, 0.72)";
    for (let i = 0; i < pCount; i++) {
      const idx = pStart + i;
      const px = idx * puffGap - puffPar + 60;
      const pr = 115 + (Math.abs(idx * 19) % 52);
      ctx.beginPath();
      ctx.arc(px, roadTopY - 22, pr, Math.PI, 0);
      ctx.arc(px + pr * 0.85, roadTopY - 18, pr * 0.78, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawClouds() {
    clouds.forEach((c) => {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.scale(c.s, c.s);

      // Đáy mây phẳng mềm giống ảnh mẫu làng quê
      ctx.fillStyle = pal.cloudBot;
      roundRectPath(-58, -4, 116, 22, 11);
      ctx.fill();

      const cg = ctx.createLinearGradient(0, -34, 0, 18);
      cg.addColorStop(0, pal.cloudTop);
      cg.addColorStop(1, pal.cloudBot);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(-28, 2, 19, Math.PI * 0.5, Math.PI * 1.55);
      ctx.arc(0, -11, 27, Math.PI * 0.95, Math.PI * 1.92);
      ctx.arc(28, 2, 20, Math.PI * 1.12, Math.PI * 0.5);
      ctx.closePath();
      ctx.fill();

      // Highlight sáng nhẹ trên đỉnh
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.beginPath();
      ctx.ellipse(-4, -22, 14, 6, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Cánh chim nhỏ trắng mềm không viền sắc
    birds.forEach((b) => {
      const fl = Math.sin(elapsedTime * 0.008 + b.ph) * 4.5;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.beginPath();
      ctx.moveTo(0, 1);
      ctx.quadraticCurveTo(-5, -7 - fl * 0.4, -11, -fl);
      ctx.quadraticCurveTo(-5, -2 - fl * 0.2, 0, 4);
      ctx.quadraticCurveTo(5, -2 - fl * 0.2, 11, -fl);
      ctx.quadraticCurveTo(5, -7 - fl * 0.4, 0, 1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    // Bóng bay đỏ-trắng & pastel tại Trạm 06 (VITA) và Trạm 08 (Studio)
    const stId = (currentStation && currentStation.id) || 1;
    if (stId === 6 || stId === 8) {
      balloons.forEach((bl) => {
        const sway = Math.sin(elapsedTime * 0.0022 + bl.ph) * 12;
        ctx.save();
        ctx.translate(bl.x + sway, bl.y);
        ctx.fillStyle = "rgba(185, 57, 47, 0.22)";
        ctx.fillRect(-0.8, 18, 1.6, 36);
        const colMain = stId === 6 ? (bl.i % 2 === 0 ? BRAND_RED : BRAND_WHITE) : bl.col;
        const colDark = stId === 6 ? (bl.i % 2 === 0 ? BRAND_RED_DARK : "#E9D9D6") : bl.dark;
        const bg = ctx.createRadialGradient(-5, -7, 2, 0, 0, 22);
        bg.addColorStop(0, "#FFFFFF");
        bg.addColorStop(0.32, colMain);
        bg.addColorStop(1, colDark);
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.ellipse(0, 0, 15, 19, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }
  }

  // --- 2. ĐỒI NÚI MỀM KHÔNG VIỀN (Lineless Organic Hills) ---
  function drawHillsAndDistantWoods() {
    // Dãy núi tròn mềm mại phía xa
    const gap = 540;
    const par = scrollDist * 0.12;
    const startIdx = Math.floor(par / gap) - 1;
    const count = Math.ceil(w / gap) + 3;

    for (let i = 0; i < count; i++) {
      const idx = startIdx + i;
      const mx = idx * gap - par + 180;
      const mh = Math.min(205, h * 0.28) + ((Math.abs(idx) % 2) * 32);

      // Ngọn sau
      const g1 = ctx.createLinearGradient(0, roadTopY - mh * 0.9, 0, roadTopY);
      g1.addColorStop(0, pal.mtnBack);
      g1.addColorStop(1, pal.mtnFront);
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.moveTo(mx - 260, roadTopY + 12);
      ctx.quadraticCurveTo(mx - 90, roadTopY - mh * 1.15, mx + 80, roadTopY + 12);
      ctx.closePath();
      ctx.fill();

      // Ngọn trước
      const g2 = ctx.createLinearGradient(0, roadTopY - mh * 0.78, 0, roadTopY);
      g2.addColorStop(0, pal.mtnFront);
      g2.addColorStop(1, pal.mtnShade);
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.moveTo(mx - 80, roadTopY + 12);
      ctx.quadraticCurveTo(mx + 110, roadTopY - mh * 0.95, mx + 300, roadTopY + 12);
      ctx.closePath();
      ctx.fill();
    }

    // Đồi cỏ xa mượt mà sáng bừng nắng
    const hFarG = ctx.createLinearGradient(0, roadTopY - 96, 0, roadTopY + 12);
    hFarG.addColorStop(0, pal.hillFar);
    hFarG.addColorStop(1, pal.hillMid);
    ctx.fillStyle = hFarG;
    ctx.beginPath();
    ctx.moveTo(0, roadTopY + 14);
    for (let x = 0; x <= w + 60; x += 48) {
      const y = roadTopY - 48 - Math.sin((x + scrollDist * 0.22) * 0.0052) * 26;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w + 60, roadTopY + 14);
    ctx.closePath();
    ctx.fill();

    // Đồi cỏ gần xanh dịu mượt mà
    const hNearG = ctx.createLinearGradient(0, roadTopY - 54, 0, roadTopY + 16);
    hNearG.addColorStop(0, pal.hillMid);
    hNearG.addColorStop(1, pal.hillNear);
    ctx.fillStyle = hNearG;
    ctx.beginPath();
    ctx.moveTo(0, roadTopY + 18);
    for (let x = 0; x <= w + 60; x += 44) {
      const y = roadTopY - 22 - Math.cos((x + scrollDist * 0.34) * 0.0068) * 18;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w + 60, roadTopY + 18);
    ctx.closePath();
    ctx.fill();
  }

  // --- 3. CÂY TRÒN, NHÀ TRẮNG MÁI ĐỎ, CỐI XAY GIÓ (LINELESS CHIBI ILLUSTRATION) ---
  function drawSoftTree(x, baseY, sc, variant) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(sc, sc);

    // Bóng mềm dưới gốc cây
    ctx.fillStyle = "rgba(42, 92, 46, 0.16)";
    ctx.beginPath();
    ctx.ellipse(0, 2, 34, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Thân gỗ tròn mềm không viền
    const tg = ctx.createLinearGradient(-10, -64, 10, 0);
    tg.addColorStop(0, "#A97454");
    tg.addColorStop(1, "#7B4F39");
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(-11, 2);
    ctx.quadraticCurveTo(-7, -34, -8, -68);
    ctx.lineTo(8, -68);
    ctx.quadraticCurveTo(7, -34, 12, 2);
    ctx.closePath();
    ctx.fill();

    // Tán lá nhiều lớp bo tròn mượt như ảnh làng quê & rừng xanh
    if (variant % 2 === 0) {
      const backG = ctx.createLinearGradient(0, -138, 0, -54);
      backG.addColorStop(0, "#59A958");
      backG.addColorStop(1, "#3A834D");
      ctx.fillStyle = backG;
      ctx.beginPath();
      ctx.arc(-22, -78, 28, 0, Math.PI * 2);
      ctx.arc(22, -76, 26, 0, Math.PI * 2);
      ctx.arc(0, -104, 34, 0, Math.PI * 2);
      ctx.fill();

      const topG = ctx.createLinearGradient(0, -142, 0, -76);
      topG.addColorStop(0, "#A8E074");
      topG.addColorStop(1, "#69BD58");
      ctx.fillStyle = topG;
      ctx.beginPath();
      ctx.arc(-14, -92, 24, 0, Math.PI * 2);
      ctx.arc(12, -96, 22, 0, Math.PI * 2);
      ctx.arc(-2, -114, 24, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const cyG = ctx.createLinearGradient(-22, -142, 22, -52);
      cyG.addColorStop(0, "#8AD468");
      cyG.addColorStop(0.55, "#55AC54");
      cyG.addColorStop(1, "#347B47");
      ctx.fillStyle = cyG;
      ctx.beginPath();
      ctx.ellipse(0, -96, 28, 48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(218, 248, 152, 0.38)";
      ctx.beginPath();
      ctx.ellipse(-9, -112, 11, 24, -0.15, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawWindmill(x, baseY, sc, fastSpin) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(sc, sc);

    ctx.fillStyle = "rgba(42, 92, 46, 0.16)";
    ctx.beginPath();
    ctx.ellipse(0, 2, 46, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tháp trắng kem không viền
    const bg = ctx.createLinearGradient(-40, 0, 40, 0);
    bg.addColorStop(0, "#FFFFFF");
    bg.addColorStop(0.62, "#F9EEEA");
    bg.addColorStop(1, "#E6D2CC");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(-38, 0);
    ctx.lineTo(-24, -124);
    ctx.lineTo(24, -124);
    ctx.lineTo(38, 0);
    ctx.closePath();
    ctx.fill();

    // Mái vòm đỏ thương hiệu #B9392F -> #9A3228
    const rg = ctx.createLinearGradient(-34, -162, 34, -120);
    rg.addColorStop(0, BRAND_RED);
    rg.addColorStop(1, BRAND_RED_DARK);
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(-34, -120);
    ctx.quadraticCurveTo(0, -172, 34, -120);
    ctx.closePath();
    ctx.fill();

    // Cửa gỗ mềm & cửa sổ tròn sáng
    ctx.fillStyle = "#B87A5C";
    roundRectPath(-14, -38, 28, 38, 14);
    ctx.fill();
    ctx.fillStyle = "#BCE4F7";
    ctx.beginPath();
    ctx.arc(0, -74, 11, 0, Math.PI * 2);
    ctx.fill();

    // 4 cánh quạt trắng-đỏ quay êm
    ctx.save();
    ctx.translate(0, -108);
    ctx.rotate(elapsedTime * (fastSpin ? 0.004 : 0.0014));
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = BRAND_RED_DARK;
      roundRectPath(-3, 0, 6, 72, 3);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      roundRectPath(3, 14, 18, 52, 6);
      ctx.fill();
      ctx.fillStyle = "rgba(185, 57, 47, 0.22)";
      ctx.fillRect(3, 30, 18, 4);
      ctx.fillRect(3, 46, 18, 4);
    }
    ctx.fillStyle = BRAND_RED;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(-2, -2, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  function drawCottage(x, baseY, sc, idx) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(sc, sc);

    // Bóng mềm trên cỏ
    ctx.fillStyle = "rgba(42, 92, 46, 0.16)";
    ctx.beginPath();
    ctx.ellipse(0, 2, 68, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ống khói trắng + khói mềm bồng bềnh
    ctx.fillStyle = pal.houseShade;
    roundRectPath(24, -134, 18, 38, 4);
    ctx.fill();
    ctx.fillStyle = BRAND_RED;
    roundRectPath(21, -138, 24, 8, 4);
    ctx.fill();
    for (let k = 0; k < 2; k++) {
      const t = (elapsedTime * 0.0005 + k * 0.5 + idx * 0.2) % 1;
      ctx.fillStyle = `rgba(255,255,255,${(1 - t) * 0.68})`;
      ctx.beginPath();
      ctx.arc(33 + t * 18, -144 - t * 36, 7 + t * 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Thân nhà trắng tinh khôi giống ảnh làng quê mẫu
    const wg = ctx.createLinearGradient(-56, 0, 56, 0);
    wg.addColorStop(0, pal.houseWall);
    wg.addColorStop(0.68, pal.houseWall);
    wg.addColorStop(1, pal.houseShade);
    ctx.fillStyle = wg;
    roundRectPath(-54, -84, 108, 84, 10);
    ctx.fill();

    // Mái tam giác bo góc màu đỏ thương hiệu (#B9392F / #9A3228)
    const rg = ctx.createLinearGradient(-68, -136, 68, -76);
    rg.addColorStop(0, pal.roof);
    rg.addColorStop(0.58, pal.roof);
    rg.addColorStop(1, pal.roofShade);
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(-66, -78);
    ctx.quadraticCurveTo(0, -148, 66, -78);
    ctx.closePath();
    ctx.fill();

    // Dải highlight mềm trên mái đỏ
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.beginPath();
    ctx.ellipse(-22, -104, 22, 6, -0.52, 0, Math.PI * 2);
    ctx.fill();

    // Cửa sổ kem sáng ấm & cửa chính bo vòm
    ctx.fillStyle = "#FFE8A8";
    roundRectPath(-40, -60, 20, 20, 6);
    ctx.fill();
    roundRectPath(20, -60, 20, 20, 6);
    ctx.fill();
    ctx.fillStyle = "#C9926E";
    roundRectPath(-14, -40, 28, 40, 14);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(8, -20, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Cửa sổ áp mái nhỏ xinh
    ctx.fillStyle = "#FFE8A8";
    ctx.beginPath();
    ctx.arc(0, -96, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawCuteMushroom(x, baseY, sc) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(sc, sc);
    ctx.fillStyle = "#FFF7F0";
    roundRectPath(-6.5, -14, 13, 16, 6);
    ctx.fill();
    const mg = ctx.createRadialGradient(-4, -22, 2, 0, -16, 17);
    mg.addColorStop(0, BRAND_RED);
    mg.addColorStop(1, BRAND_RED_DARK);
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(0, -13, 15, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(-5, -20, 3, 0, Math.PI * 2);
    ctx.arc(6, -18, 2.2, 0, Math.PI * 2);
    ctx.arc(0, -24, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMidProps() {
    const spacing = 310;
    const parallax = scrollDist * 0.46;
    const startIdx = Math.floor(parallax / spacing) - 1;
    const count = Math.ceil(w / spacing) + 3;
    const baseY = roadTopY + 4;
    const stId = (currentStation && currentStation.id) || 1;
    const sc = Math.max(0.76, Math.min(1.06, h / 720));

    // Dây cờ lễ hội dài sát mép trên giống mockup Trạm 06 (đỏ-trắng) & Trạm 08 (cầu vồng)
    if (stId === 6 || stId === 8) {
      const fCols = stId === 6 ? [BRAND_RED, BRAND_WHITE, BRAND_RED_DARK, BRAND_WHITE] : [BRAND_RED, "#F4B955", "#5BA8C7", "#6DB878", "#927DB7", "#FFFFFF"];
      const bSpan = 300;
      const bOff = (scrollDist * 0.58) % bSpan;
      for (let bx = -bOff - bSpan; bx < w + bSpan; bx += bSpan) {
        ctx.strokeStyle = stId === 6 ? "rgba(185, 57, 47, 0.34)" : "rgba(146, 125, 183, 0.35)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(bx, 74);
        ctx.quadraticCurveTo(bx + bSpan / 2, 118, bx + bSpan, 74);
        ctx.stroke();
        for (let k = 0; k < 8; k++) {
          const t = (k + 0.5) / 8;
          const fx = bx + t * bSpan;
          const fy = 74 + Math.sin(t * Math.PI) * 28;
          ctx.fillStyle = fCols[(k + (stId === 6 ? 0 : Math.abs(Math.floor(bx / bSpan)))) % fCols.length];
          ctx.beginPath();
          ctx.moveTo(fx - 10, fy);
          ctx.lineTo(fx + 10, fy);
          ctx.lineTo(fx, fy + 22);
          ctx.closePath();
          ctx.fill();
        }
      }
    }

    for (let i = 0; i < count; i++) {
      const idx = startIdx + i;
      const x = idx * spacing - parallax + 90;
      const kind = ((idx % 3) + 3) % 3;

      if (kind === 0) {
        drawSoftTree(x, baseY, sc, idx);
        drawCuteMushroom(x + 44, baseY + 2, sc * 0.9);
        continue;
      }

      if (stId === 1) {
        if (kind === 1) drawWindmill(x, baseY, sc * 0.92, false);
        else drawCottage(x, baseY, sc * 0.92, idx);
      } else if (stId === 2) {
        ctx.save();
        ctx.translate(x, baseY);
        ctx.scale(sc, sc);
        if (kind === 1) {
          // Cột đồng hồ đỏ-trắng giống mockup Trạm 02 (kim giờ-phút 10:10 rõ ràng, vạch số mềm)
          ctx.fillStyle = "#B08064";
          roundRectPath(-7, -76, 14, 78, 5);
          ctx.fill();
          ctx.fillStyle = BRAND_RED;
          ctx.beginPath();
          ctx.arc(0, -108, 43, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(0, -108, 35, 0, Math.PI * 2);
          ctx.fill();
          // 4 vạch giờ chính
          ctx.fillStyle = "rgba(154, 50, 40, 0.45)";
          ctx.fillRect(-2, -138, 4, 7);
          ctx.fillRect(-2, -85, 4, 7);
          ctx.fillRect(-30, -110, 7, 4);
          ctx.fillRect(23, -110, 7, 4);
          // Kim giờ & kim phút rõ nét quay chậm êm
          const tick = elapsedTime * 0.00055 + idx;
          ctx.strokeStyle = "#6B3832";
          ctx.lineWidth = 4.2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(0, -108);
          ctx.lineTo(Math.cos(-2.4 + tick * 0.1) * 18, -108 + Math.sin(-2.4 + tick * 0.1) * 18);
          ctx.stroke();
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(0, -108);
          ctx.lineTo(Math.cos(-0.65 + tick) * 26, -108 + Math.sin(-0.65 + tick) * 26);
          ctx.stroke();
          ctx.fillStyle = BRAND_RED;
          ctx.beginPath();
          ctx.arc(0, -108, 4.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Biển lịch 24/7 có chân cột gỗ chắc chắn & khoen trắng giống mockup Trạm 02
          ctx.fillStyle = "#A98876";
          roundRectPath(-7, -56, 14, 58, 5);
          ctx.fill();
          ctx.fillStyle = "rgba(110,58,52,0.12)";
          roundRectPath(-34, -124, 72, 78, 15);
          ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          roundRectPath(-36, -126, 72, 78, 14);
          ctx.fill();
          ctx.fillStyle = BRAND_RED;
          roundRectPath(-36, -126, 72, 24, 12);
          ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          roundRectPath(-20, -132, 6, 12, 3);
          ctx.fill();
          roundRectPath(14, -132, 6, 12, 3);
          ctx.fill();
          ctx.fillStyle = "#5B322D";
          ctx.font = "800 22px 'Baloo 2', sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("24/7", 0, -76);
        }
        ctx.restore();
      } else if (stId === 3) {
        if (kind === 1) drawCottage(x, baseY, sc * 0.86, idx);
        else {
          ctx.save();
          ctx.translate(x, baseY);
          ctx.scale(sc, sc);
          ctx.fillStyle = "#7D909A";
          roundRectPath(-6, -108, 12, 108, 6);
          ctx.fill();
          const lg = ctx.createRadialGradient(0, -116, 2, 0, -116, 36);
          lg.addColorStop(0, "rgba(255, 240, 175, 0.75)");
          lg.addColorStop(1, "rgba(255, 240, 175, 0)");
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.arc(0, -116, 36, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#FFF1A8";
          ctx.beginPath();
          ctx.arc(0, -116, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (stId === 4) {
        if (kind === 1) {
          // Rào chắn công trường sọc đỏ-trắng giống mockup Trạm 04
          ctx.save();
          ctx.translate(x, baseY);
          ctx.scale(sc, sc);
          ctx.fillStyle = "#9C735B";
          roundRectPath(-46, -58, 10, 58, 4);
          ctx.fill();
          roundRectPath(36, -58, 10, 58, 4);
          ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          roundRectPath(-56, -54, 112, 26, 9);
          ctx.fill();
          ctx.save();
          roundRectPath(-56, -54, 112, 26, 9);
          ctx.clip();
          ctx.fillStyle = BRAND_RED;
          [-46, -16, 14, 44].forEach((sx) => {
            ctx.beginPath();
            ctx.moveTo(sx, -56);
            ctx.lineTo(sx + 16, -56);
            ctx.lineTo(sx + 4, -26);
            ctx.lineTo(sx - 12, -26);
            ctx.closePath();
            ctx.fill();
          });
          ctx.restore();
          ctx.restore();
        } else {
          drawCottage(x, baseY, sc * 0.88, idx);
        }
      } else if (stId === 5) {
        if (kind === 1) drawWindmill(x, baseY, sc * 0.94, true);
        else drawCottage(x, baseY, sc * 0.88, idx);
      } else if (stId === 6) {
        ctx.save();
        ctx.translate(x, baseY);
        ctx.scale(sc, sc);
        ctx.fillStyle = "#FFFFFF";
        roundRectPath(-7, -112, 14, 112, 7);
        ctx.fill();
        const sg = ctx.createLinearGradient(0, -106, 0, -62);
        sg.addColorStop(0, BRAND_RED);
        sg.addColorStop(1, BRAND_RED_DARK);
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.moveTo(-62, -106);
        ctx.lineTo(48, -106);
        ctx.lineTo(72, -84);
        ctx.lineTo(48, -62);
        ctx.lineTo(-62, -62);
        ctx.quadraticCurveTo(-68, -84, -62, -106);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "800 18px 'Baloo 2', Nunito, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(kind === 1 ? "VITA →" : "GENERALI", -2, -84);
        ctx.restore();
      } else if (stId === 7) {
        ctx.save();
        ctx.translate(x, baseY);
        ctx.scale(sc, sc);
        // Kệ sách gỗ ấm nhiều sách màu sắc giống mockup Trạm 07!
        ctx.fillStyle = "#C99364";
        roundRectPath(-52, -134, 104, 134, 10);
        ctx.fill();
        ctx.fillStyle = "#B07A4D";
        roundRectPath(-46, -126, 92, 118, 6);
        ctx.fill();
        const shelfCols = [BRAND_RED, "#E8B05A", "#5BA8C7", "#6DB878", "#927DB7", "#FFFDF7"];
        for (let r = 0; r < 3; r++) {
          const sy = -118 + r * 38;
          ctx.fillStyle = "#8C5A38";
          roundRectPath(-42, sy, 84, 30, 4);
          ctx.fill();
          for (let b = 0; b < 6; b++) {
            ctx.fillStyle = shelfCols[(b + r + Math.abs(idx)) % shelfCols.length];
            roundRectPath(-38 + b * 13, sy + 5 + (b % 2) * 3, 10, 24 - (b % 2) * 3, 2.5);
            ctx.fill();
          }
        }
        ctx.restore();
      } else {
        if (kind === 1) drawWindmill(x, baseY, sc * 0.9, false);
        else drawCottage(x, baseY, sc * 0.9, idx);
      }
    }

    // Xưởng Vẽ Ngày Mai trắng mái đỏ & vòm màu pastel tại Trạm 08
    if (stId === 8) {
      const sx = w * 0.72;
      const sy = roadTopY - 4;
      ctx.save();
      ctx.translate(sx, sy);
      [BRAND_RED, "#FFFFFF", "#F4B955", "#72BE82", "#8E7CC3"].forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(0, -96, 92 - i * 10, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
      });
      ctx.fillStyle = "#FFFFFF";
      roundRectPath(-98, -96, 196, 96, 18);
      ctx.fill();
      ctx.fillStyle = BRAND_RED;
      ctx.font = "800 15px 'Baloo 2', Nunito, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("XƯỞNG VẼ NGÀY MAI", 0, -68);
      ctx.fillStyle = "#FFE7A0";
      ctx.beginPath();
      ctx.arc(0, -28, 25, Math.PI, 0);
      ctx.lineTo(25, 0);
      ctx.lineTo(-25, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  // --- 4. ĐƯỜNG CHẠY SẠCH SẼ, HÀNG RÀO BO TRÒN & BỤI CÂY TIỀN CẢNH KHÔNG VIỀN ---
  function drawRoadAndForeground() {
    // Hàng rào gỗ bo tròn mềm mại không viền giống ảnh mẫu làng quê
    const postGap = 86;
    const fOff = (scrollDist * 0.68) % postGap;
    ctx.fillStyle = "#D19D73";
    ctx.fillRect(0, roadTopY - 22, w, 6);
    for (let x = -fOff; x < w + postGap; x += postGap) {
      ctx.fillStyle = "#E0B28A";
      roundRectPath(x, roadTopY - 32, 11, 28, 5);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.28)";
      roundRectPath(x + 2, roadTopY - 30, 3, 22, 2);
      ctx.fill();
    }

    // Dải cỏ sát mép đường trên
    ctx.fillStyle = pal.hillNear;
    ctx.fillRect(0, roadTopY - 8, w, 12);

    // Mặt đường chạy sáng kem mềm, sạch sẽ không noise
    const rg = ctx.createLinearGradient(0, roadTopY, 0, roadBottomY);
    rg.addColorStop(0, pal.roadTop);
    rg.addColorStop(0.55, pal.roadMid);
    rg.addColorStop(1, pal.roadBot);
    ctx.fillStyle = rg;
    ctx.fillRect(0, roadTopY, w, roadBottomY - roadTopY);

    // Viền trắng tinh khôi 2 mép đường (clean lineless contrast)
    ctx.fillStyle = pal.roadEdge;
    ctx.fillRect(0, roadTopY, w, 5);
    ctx.fillRect(0, roadBottomY - 5, w, 5);

    // Vạch đứt trắng bo tròn chạy mượt
    const dashGap = 118;
    const dOff = scrollDist % dashGap;
    ctx.fillStyle = pal.roadDash;
    for (let x = -dOff; x < w + dashGap; x += dashGap) {
      roundRectPath(x, roadTopY + (roadBottomY - roadTopY) * 0.45, 52, 7, 3.5);
      ctx.fill();
    }

    // Thảm cỏ tiền cảnh tươi sáng mượt mà
    const fgG = ctx.createLinearGradient(0, roadBottomY, 0, h);
    fgG.addColorStop(0, pal.hillFar);
    fgG.addColorStop(0.55, pal.hillMid);
    fgG.addColorStop(1, pal.hillNear);
    ctx.fillStyle = fgG;
    ctx.beginPath();
    ctx.moveTo(0, roadBottomY + 2);
    for (let x = 0; x <= w + 60; x += 55) {
      const y = roadBottomY + Math.sin((x + scrollDist * 1.1) * 0.014) * 5;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w + 60, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Cụm lá tròn xanh ngọc & hoa đỏ-trắng ở mép đáy (lấy cảm hứng rừng xanh mẫu!)
    const bushGap = 210;
    const bOff = (scrollDist * 1.24) % bushGap;
    for (let i = -1; i < Math.ceil(w / bushGap) + 2; i++) {
      const bx = i * bushGap - bOff;
      ctx.fillStyle = i % 2 === 0 ? pal.fgBushDark : pal.fgBushMid;
      ctx.beginPath();
      ctx.ellipse(bx + 24, h + 6, 44, 34, -0.18, 0, Math.PI * 2);
      ctx.ellipse(bx + 68, h + 10, 38, 28, 0.14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pal.fgBushLight;
      ctx.beginPath();
      ctx.ellipse(bx + 128, h + 12, 34, 24, -0.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Hoa nhỏ chibi đỏ (#B9392F) & trắng (#FFFFFF) điểm xuyết trên cỏ
    const flGap = 104;
    const flOff = (scrollDist * 1.18) % flGap;
    for (let i = -1; i < Math.ceil(w / flGap) + 2; i++) {
      const fx = i * flGap - flOff + 32;
      const fy = roadBottomY + 26 + (Math.abs(i) % 3) * 14;
      const isRed = i % 2 === 0;
      ctx.fillStyle = isRed ? BRAND_RED : BRAND_WHITE;
      for (let p = 0; p < 5; p++) {
        const ang = (p / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(fx + Math.cos(ang) * 4.5, fy + Math.sin(ang) * 4.5, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = isRed ? "#FFFFFF" : "#F5B84B";
      ctx.beginPath();
      ctx.arc(fx, fy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // --- 5. TOÀN BỘ 11 CHƯỚNG NGẠI VẬT LINELESS CHIBI (0.88x) ---
  function drawObstacle(o) {
    const s = getPropScale() * 0.88;
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.scale(s, s);

    // Bóng tròn mềm dịu dưới đất
    ctx.fillStyle = "rgba(110, 58, 52, 0.18)";
    ctx.beginPath();
    ctx.ellipse(0, o.key === "gray_cloud" ? 44 : 8, 40, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    switch (o.key) {
      case "paint_bucket": {
        // Vũng sơn màu trạm loang mềm
        ctx.fillStyle = currentStation ? currentStation.gateColor : BRAND_RED;
        ctx.beginPath();
        ctx.ellipse(22, 4, 34, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.38)";
        ctx.beginPath();
        ctx.ellipse(14, 1, 14, 4, -0.1, 0, Math.PI * 2);
        ctx.fill();

        // Lon sơn trắng không viền
        ctx.save();
        ctx.translate(-8, -26);
        ctx.rotate(1.06);
        const bg = ctx.createLinearGradient(-24, -28, 24, 28);
        bg.addColorStop(0, "#FFFFFF");
        bg.addColorStop(1, "#DDD6D4");
        ctx.fillStyle = bg;
        roundRectPath(-24, -28, 48, 54, 14);
        ctx.fill();
        ctx.fillStyle = currentStation ? currentStation.gateColor : BRAND_RED;
        ctx.fillRect(-24, -6, 48, 16);
        ctx.fillStyle = "#C9C0BE";
        roundRectPath(-26, -32, 52, 12, 6);
        ctx.fill();
        ctx.restore();
        break;
      }
      case "easel_marker": {
        ctx.fillStyle = "#C48A62";
        ctx.beginPath();
        ctx.moveTo(-24, 8); ctx.lineTo(0, -76); ctx.lineTo(24, 8);
        ctx.lineTo(14, 8); ctx.lineTo(0, -44); ctx.lineTo(-14, 8);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        roundRectPath(-34, -76, 68, 48, 14);
        ctx.fill();
        ctx.fillStyle = BRAND_RED;
        ctx.beginPath();
        ctx.arc(0, -52, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.beginPath();
        ctx.arc(-4, -56, 5, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case "alarm_clock": {
        ctx.rotate(Math.sin(elapsedTime * 0.018) * 0.05);
        // Hai chuông & nút trên đỉnh
        ctx.fillStyle = BRAND_RED_DARK;
        roundRectPath(-5, -72, 10, 12, 4);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(-22, -59, 13, 0, Math.PI * 2);
        ctx.arc(22, -59, 13, 0, Math.PI * 2);
        ctx.fill();
        roundRectPath(-22, -4, 11, 11, 5);
        ctx.fill();
        roundRectPath(11, -4, 11, 11, 5);
        ctx.fill();
        ctx.fillStyle = BRAND_RED;
        ctx.beginPath();
        ctx.arc(0, -32, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(0, -32, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(185,57,47,0.35)";
        ctx.fillRect(-1.5, -54, 3, 5);
        ctx.fillRect(-1.5, -15, 3, 5);
        ctx.fillRect(-22, -33.5, 5, 3);
        ctx.fillRect(17, -33.5, 5, 3);
        ctx.strokeStyle = "#5B322D";
        ctx.lineWidth = 3.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, -32);
        ctx.lineTo(-9, -46);
        ctx.moveTo(0, -32);
        ctx.lineTo(13, -25);
        ctx.stroke();
        ctx.fillStyle = BRAND_RED;
        ctx.beginPath();
        ctx.arc(0, -32, 3.6, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case "paper_stack": {
        // Chồng giấy 3D mềm có mặt trên kem sáng & cạnh bóng xám ấm rõ ràng trên mặt đường
        for (let k = 0; k < 5; k++) {
          ctx.save();
          const ox = k % 2 === 0 ? -3 : 3;
          const oy = -6 - k * 12;
          ctx.translate(ox, oy);
          ctx.rotate((k % 2 === 0 ? -1 : 1) * 0.035);
          // Cạnh giấy dưới tạo chiều sâu
          ctx.fillStyle = "#D4C6BC";
          roundRectPath(-38, -2, 76, 12, 5);
          ctx.fill();
          // Mặt trên giấy trắng sáng
          ctx.fillStyle = k === 4 ? "#FFFFFF" : "#FCF7F3";
          roundRectPath(-38, -8, 76, 12, 5);
          ctx.fill();
          // Dòng chữ mờ nhẹ trên tờ trên cùng
          if (k === 4) {
            ctx.fillStyle = "rgba(185,57,47,0.34)";
            roundRectPath(-24, -5, 42, 2.5, 1.2);
            ctx.fill();
            ctx.fillStyle = "rgba(154,50,40,0.22)";
            roundRectPath(-24, -1, 30, 2.5, 1.2);
            ctx.fill();
          }
          ctx.restore();
        }
        break;
      }
      case "ink_puddle": {
        const ig = ctx.createRadialGradient(-10, -4, 6, 0, -2, 52);
        ig.addColorStop(0, "#8B97A4");
        ig.addColorStop(1, "#55616E");
        ctx.fillStyle = ig;
        ctx.beginPath();
        ctx.ellipse(0, -2, 52, 15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.34)";
        ctx.beginPath();
        ctx.ellipse(-18, -6, 14, 4.5, -0.1, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case "big_eraser": {
        ctx.save();
        ctx.translate(0, -30);
        ctx.rotate(-0.14);
        ctx.fillStyle = BRAND_RED;
        roundRectPath(-42, -24, 54, 48, 14);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        roundRectPath(6, -24, 36, 48, 14);
        ctx.fill();
        ctx.fillStyle = "rgba(185,57,47,0.12)";
        ctx.fillRect(6, -24, 10, 48);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "800 13px 'Baloo 2', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("TẨY", -16, 5);
        ctx.restore();
        break;
      }
      case "rain_puddle": {
        const rg = ctx.createRadialGradient(-10, -4, 6, 0, -2, 54);
        rg.addColorStop(0, "#C7EFFF");
        rg.addColorStop(1, "#5FAED8");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.ellipse(0, -2, 54, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.8)";
        ctx.lineWidth = 2.4;
        const rp = 16 + Math.sin(elapsedTime * 0.008) * 6;
        ctx.beginPath();
        ctx.ellipse(0, -3, rp, rp * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
        break;
      }
      case "paint_roller": {
        ctx.strokeStyle = "#8B6F68";
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(-36, 2);
        ctx.lineTo(-10, -28);
        ctx.lineTo(-10, -52);
        ctx.lineTo(20, -52);
        ctx.stroke();
        ctx.fillStyle = BRAND_RED_DARK;
        roundRectPath(-46, -8, 28, 16, 8);
        ctx.fill();
        const rlg = ctx.createLinearGradient(0, -68, 0, -36);
        rlg.addColorStop(0, BRAND_RED);
        rlg.addColorStop(1, BRAND_RED_DARK);
        ctx.fillStyle = rlg;
        roundRectPath(-14, -68, 60, 32, 16);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.28)";
        roundRectPath(-6, -63, 40, 8, 4);
        ctx.fill();
        break;
      }
      case "paper_scroll": {
        const scg = ctx.createLinearGradient(0, -42, 0, 4);
        scg.addColorStop(0, "#FFFFFF");
        scg.addColorStop(1, "#EEE1D8");
        ctx.fillStyle = scg;
        roundRectPath(-46, -42, 92, 46, 22);
        ctx.fill();
        ctx.fillStyle = "#E0CBC0";
        ctx.beginPath();
        ctx.ellipse(42, -19, 13, 23, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = BRAND_RED;
        roundRectPath(-10, -42, 15, 46, 4);
        ctx.fill();
        break;
      }
      case "gray_cloud": {
        const clg = ctx.createLinearGradient(0, -68, 0, -10);
        clg.addColorStop(0, "#DCE5ED");
        clg.addColorStop(1, "#8D9EAE");
        ctx.fillStyle = clg;
        ctx.beginPath();
        ctx.arc(-28, -28, 24, Math.PI * 0.5, Math.PI * 1.6);
        ctx.arc(2, -46, 30, Math.PI * 1.0, Math.PI * 1.9);
        ctx.arc(32, -28, 23, Math.PI * 1.2, Math.PI * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#52606D";
        ctx.beginPath();
        ctx.arc(-10, -34, 4, 0, Math.PI * 2);
        ctx.arc(14, -34, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#F5A0A0";
        ctx.beginPath();
        ctx.ellipse(-18, -24, 5, 3, 0, 0, Math.PI * 2);
        ctx.ellipse(22, -24, 5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case "ink_bottle": {
        ctx.fillStyle = "#C99672";
        roundRectPath(-14, -74, 28, 18, 7);
        ctx.fill();
        const ibg = ctx.createRadialGradient(-10, -40, 4, 0, -28, 40);
        ibg.addColorStop(0, "#8EB8D8");
        ibg.addColorStop(1, "#4C6B8A");
        ctx.fillStyle = ibg;
        roundRectPath(-30, -58, 60, 62, 18);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        roundRectPath(-20, -40, 40, 26, 8);
        ctx.fill();
        ctx.fillStyle = "#4C6B8A";
        ctx.font = "800 12px 'Baloo 2', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("MỰC", 0, -23);
        break;
      }
      default: {
        ctx.fillStyle = BRAND_RED;
        roundRectPath(-30, -56, 60, 60, 16);
        ctx.fill();
        break;
      }
    }
    ctx.restore();
  }

  // --- 6. CỔNG TRẠM LINELESS ĐỎ-TRẮNG (#B9392F / #9A3228 / #FFFFFF) ---
  function drawSoftLeaf(x, y, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const lg = ctx.createLinearGradient(0, -14, 0, 14);
    lg.addColorStop(0, "#A9E074");
    lg.addColorStop(1, "#55AC54");
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(18, -18, 34, -2);
    ctx.quadraticCurveTo(18, 16, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawStationGate() {
    if (!gate || !currentStation) return;
    const gs = Math.max(0.95, Math.min(1.42, h / 560));
    const stId = currentStation.id;
    const badgeColor = currentStation.gateColor || BRAND_RED;

    ctx.save();
    ctx.translate(gate.x, groundY + 12);
    ctx.scale(gs, gs);

    // Hào quang trắng-vàng mềm sau cổng
    const rg = ctx.createRadialGradient(0, -138, 28, 0, -138, 180);
    rg.addColorStop(0, "rgba(255, 255, 255, 0.78)");
    rg.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(0, -138, 180, 0, Math.PI * 2);
    ctx.fill();

    // Bóng mềm dưới chân cổng
    ctx.fillStyle = "rgba(110, 58, 52, 0.18)";
    ctx.beginPath();
    ctx.ellipse(0, 4, 118, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hai trụ đỏ thương hiệu bo tròn có vân gỗ dọc nhẹ không viền (như mockup 8 trạm!)
    const pG = ctx.createLinearGradient(-98, 0, -66, 0);
    pG.addColorStop(0, "#CA4B40");
    pG.addColorStop(0.55, BRAND_RED);
    pG.addColorStop(1, BRAND_RED_DARK);
    ctx.fillStyle = pG;
    roundRectPath(-98, -222, 30, 222, 12);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    roundRectPath(-92, -214, 5, 200, 2.5);
    ctx.fill();
    ctx.save();
    ctx.translate(166, 0);
    ctx.fillStyle = pG;
    roundRectPath(-98, -222, 30, 222, 12);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    roundRectPath(-92, -214, 5, 200, 2.5);
    ctx.fill();
    ctx.restore();

    // Chân bệ trắng kem bo mềm
    ctx.fillStyle = "#F7EFE7";
    roundRectPath(-108, -24, 48, 26, 10);
    ctx.fill();
    roundRectPath(60, -24, 48, 26, 10);
    ctx.fill();

    // Vòm đỉnh bảng kem trắng bo cong scalloped giống đúng 8 ảnh mockup!
    ctx.fillStyle = "#F4E5D5";
    ctx.beginPath();
    ctx.arc(0, -252, 62, Math.PI, 0, false);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#FFFBF5";
    ctx.beginPath();
    ctx.arc(0, -250, 54, Math.PI, 0, false);
    ctx.closePath();
    ctx.fill();

    // Dây cờ tam giác đỏ-trắng thân thiện
    ctx.strokeStyle = "rgba(154, 50, 40, 0.24)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-68, -202);
    ctx.quadraticCurveTo(0, -162, 68, -202);
    ctx.stroke();
    for (let f = 0; f < 5; f++) {
      const t = (f + 0.5) / 5;
      const fx = -58 + t * 116;
      const fy = -196 + Math.sin(t * Math.PI) * 20;
      ctx.fillStyle = stId === 5 ? ["#B9392F", "#E8B05A", "#689F7A", "#D96B5F", "#9A3228"][f] : (f % 2 === 0 ? BRAND_RED : BRAND_RED_DARK);
      ctx.beginPath();
      ctx.moveTo(fx - 10, fy);
      ctx.lineTo(fx + 10, fy);
      ctx.lineTo(fx, fy + 22);
      ctx.closePath();
      ctx.fill();
    }

    // Lá xanh chibi điểm hai bên bảng tên
    drawSoftLeaf(-112, -242, -2.6);
    drawSoftLeaf(112, -242, -0.5);

    // Bảng tên kem trắng bo tròn viền bóng mềm đỏ dịu
    ctx.fillStyle = "#E8D2C8";
    roundRectPath(-118, -276, 236, 72, 22);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    roundRectPath(-114, -272, 228, 64, 19);
    ctx.fill();

    ctx.fillStyle = BRAND_RED;
    ctx.font = "800 18px 'Baloo 2', Nunito, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`CỔNG TRẠM ${currentStation.code}`, 0, -251);
    ctx.fillStyle = SOFT_INK;
    ctx.font = "800 13px Nunito, sans-serif";
    ctx.fillText(currentStation.title.toUpperCase(), 0, -230);

    // Huy hiệu số trạm mềm mại nhấp nháy nhẹ giữa cổng
    const pulse = 1 + Math.sin(elapsedTime * 0.008) * 0.07;
    ctx.save();
    ctx.translate(0, -114);
    ctx.scale(pulse, pulse);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = badgeColor;
    ctx.beginPath();
    ctx.arc(0, 0, 29, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 26px 'Baloo 2', Nunito, sans-serif";
    ctx.fillText(currentStation.code, 0, 1);
    ctx.restore();

    // Hộp quà VITA đỏ-trắng cạnh cổng Trạm 06
    if (stId === 6) {
      ctx.save();
      ctx.translate(128, -4);
      ctx.fillStyle = "#FFFFFF";
      roundRectPath(-34, -64, 68, 64, 14);
      ctx.fill();
      ctx.fillStyle = BRAND_RED;
      ctx.fillRect(-8, -64, 16, 64);
      roundRectPath(-40, -78, 80, 18, 9);
      ctx.fill();
      ctx.fillStyle = BRAND_RED_DARK;
      ctx.beginPath();
      ctx.arc(-10, -84, 9, 0, Math.PI * 2);
      ctx.arc(10, -84, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  function emitPuff(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 140,
        vy: -38 - Math.random() * 110,
        r: 7 + Math.random() * 8,
        alpha: 0.9,
        color,
        life: 0.42 + Math.random() * 0.2,
        age: 0,
      });
    }
  }

  function drawParticles() {
    particles.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha * (1 - p.age / p.life));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (1 - 0.55 * (p.age / p.life)), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawWeather() {
    if (pal.mistAlpha > 0) {
      ctx.fillStyle = `rgba(245, 248, 250, ${pal.mistAlpha})`;
      ctx.fillRect(0, 0, w, h);
    }
    if (pal.isRain) {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      rainDrops.forEach((d) => {
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 5, d.y + d.len);
      });
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.62)";
      ctx.lineWidth = 1.6;
      rainSplashes.forEach((sp) => {
        ctx.beginPath();
        ctx.ellipse(sp.x, sp.y, sp.r, sp.r * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
    }
    if (pal.isWind) {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.68)";
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      windLines.forEach((wl) => {
        ctx.beginPath();
        ctx.moveTo(wl.x, wl.y);
        ctx.quadraticCurveTo(wl.x + 42, wl.y - 10, wl.x + 88, wl.y);
        ctx.stroke();
      });
      floatingLeaves.forEach((lf) => {
        ctx.save();
        ctx.translate(lf.x, lf.y);
        ctx.rotate(lf.rot);
        ctx.fillStyle = lf.col;
        ctx.beginPath();
        ctx.ellipse(0, 0, 8, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }
    if (currentStation && currentStation.id === 8) {
      confettiBits.forEach((cf) => {
        ctx.save();
        ctx.translate(cf.x, cf.y);
        ctx.rotate(cf.rot);
        ctx.fillStyle = cf.col;
        roundRectPath(-5, -3, 10, 6, 2);
        ctx.fill();
        ctx.restore();
      });
    }
  }

  function triggerJump() {
    if (!activeSegment || pausedByUI) return;
    if (!airborne) {
      playerVy = (window.APP_CONFIG && window.APP_CONFIG.runner && window.APP_CONFIG.runner.jumpVelocity) || -720;
      airborne = true;
      stretchTimer = 170;
      takeoffTimer = 75;
      setSpriteFrame(SPRITE_FRAMES.jump[0]);
      if (window.SoundFX) window.SoundFX.jump();
      emitPuff(playerX - 10, groundY, "#FFFFFF", 8);
    }
  }

  function triggerStumble() {
    stumbleTimer = (window.APP_CONFIG && window.APP_CONFIG.runner && window.APP_CONFIG.runner.stumbleDurationMs) || 800;
    stumbleElapsed = 0;
    setSpriteFrame(SPRITE_FRAMES.hit[0]);
    shakeTimer = 120;
    if (window.SoundFX) window.SoundFX.stumble();
    emitPuff(playerX + 14, playerY - 62, "#F0D8D4", 9);
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const rawDelta = Math.min(ts - lastTs, 42);
    lastTs = ts;
    const dt = rawDelta / 1000;
    elapsedTime += rawDelta;

    clouds.forEach((c) => {
      c.x -= (activeSegment && !pausedByUI ? 18 : 7) * dt;
      if (c.x < -120) c.x = w + 120;
    });
    birds.forEach((b) => {
      b.x -= (activeSegment && !pausedByUI ? 38 : 18) * dt;
      if (b.x < -40) b.x = w + 40;
    });
    balloons.forEach((bl) => {
      bl.y -= 24 * dt;
      if (bl.y < -40) {
        bl.y = roadTopY + 30;
        bl.x = 120 + Math.random() * (w - 240);
      }
    });
    confettiBits.forEach((cf) => {
      cf.y += 40 * dt;
      cf.x -= 26 * dt;
      cf.rot += 2.1 * dt;
      if (cf.y > h) {
        cf.y = -12;
        cf.x = Math.random() * (w + 120);
      }
    });

    let bobPx = 0;
    let rotDeg = 0;
    if (activeSegment && !pausedByUI) {
      const cfg = window.APP_CONFIG.runner;
      let speed = cfg.baseSpeed;
      if (stumbleTimer > 0) {
        stumbleTimer -= rawDelta;
        stumbleElapsed += rawDelta;
        speed *= cfg.stumbleSlowFactor;
        const hitIdx = stumbleElapsed < 190 ? 0 : stumbleElapsed < 390 ? 1 : stumbleElapsed < 620 ? 2 : 3;
        setSpriteFrame(SPRITE_FRAMES.hit[hitIdx]);
        rotDeg = hitIdx === 0 ? -3.5 : hitIdx === 1 ? 3.5 : hitIdx === 2 ? -1.8 : 0;
      }

      scrollDist += speed * dt;
      segmentElapsed += rawDelta;

      if (airborne) {
        playerVy += cfg.gravity * dt;
        playerY += playerVy * dt;
        if (stumbleTimer <= 0) {
          if (takeoffTimer > 0) {
            takeoffTimer -= rawDelta;
            setSpriteFrame(SPRITE_FRAMES.jump[0]);
          } else if (playerVy < -120) {
            setSpriteFrame(SPRITE_FRAMES.jump[1]);
          } else if (playerVy <= 170) {
            setSpriteFrame(SPRITE_FRAMES.jump[2]);
          } else {
            setSpriteFrame(SPRITE_FRAMES.jump[3]);
          }
        }
        if (playerY >= groundY) {
          playerY = groundY;
          playerVy = 0;
          airborne = false;
          squashTimer = 130;
          if (window.SoundFX && window.SoundFX.land) window.SoundFX.land();
          emitPuff(playerX, groundY, "#FFFFFF", 7);
        }
      } else if (stumbleTimer <= 0) {
        // Kiểu chạy bám đất tự nhiên với đủ 4 frame RUN chibi mới (run-1 -> run-2 -> run-3 -> run-4)
        runFrameTimer += rawDelta;
        if (runFrameTimer >= 115) {
          runFrameTimer = 0;
          runSeqIdx = (runSeqIdx + 1) % 4;
          setSpriteFrame(SPRITE_FRAMES.run[runSeqIdx]);
        }
        bobPx = [0, 1.5, -2.5, -1][runSeqIdx];
        rotDeg = [1.2, -0.6, 1.5, 0.4][runSeqIdx];
        stepSoundTimer += rawDelta;
        if (stepSoundTimer >= 230) {
          stepSoundTimer = 0;
          if (window.SoundFX) window.SoundFX.step();
        }
      }

      if (stretchTimer > 0) {
        stretchTimer -= rawDelta;
        squashX = 0.94;
        squashY = 1.07;
      } else if (squashTimer > 0) {
        squashTimer -= rawDelta;
        squashX = 1.08;
        squashY = 0.92;
      } else {
        squashX += (1 - squashX) * 0.25;
        squashY += (1 - squashY) * 0.25;
      }

      // Đốm màu mềm mại bay nhẹ sau cọ vẽ
      if (!reducedMotion()) {
        sparkleTimer += rawDelta;
        if (sparkleTimer >= 115) {
          sparkleTimer = 0;
          const cols = [BRAND_RED, "#FFFFFF", "#F5B84B", "#72BE82", "#8E7CC3"];
          particles.push({
            x: playerX + 42,
            y: playerY - getGeniHeight() * 0.54,
            vx: -80 - Math.random() * 40,
            vy: (Math.random() - 0.5) * 28,
            r: 4.5 + Math.random() * 4.5,
            alpha: 0.78,
            color: cols[((currentStation && currentStation.id) || 1) % cols.length],
            life: 0.42,
            age: 0,
          });
        }
      }

      obstacleQueue.forEach((item) => {
        if (!item.spawned && segmentElapsed >= item.triggerAt) {
          item.spawned = true;
          obstacles.push({
            key: item.key,
            x: w + 90,
            y: item.key === "gray_cloud" ? groundY - Math.round(42 * getPropScale()) : groundY + 4,
            hit: false,
          });
        }
      });
      if (!gateSpawned && segmentElapsed >= segmentDuration - 1900) {
        gateSpawned = true;
        gate = { x: w + 170 };
      }

      const hitRangeX = 38 * getPropScale();
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.x -= speed * dt;
        if (o.x < -140) {
          obstacles.splice(i, 1);
          continue;
        }
        if (!o.hit && stumbleTimer <= 0 && Math.abs(o.x - playerX) < hitRangeX && Math.abs(o.y - playerY) < 50) {
          o.hit = true;
          triggerStumble();
        }
      }

      if (gate && !gateReached) {
        gate.x -= speed * dt;
        if (gate.x <= playerX + 46) {
          gateReached = true;
          activeSegment = false;
          pausedByUI = true;
          if (window.SoundFX) window.SoundFX.gate();
          emitPuff(gate.x, groundY - 96, "#FFFFFF", 16);
          if (window.onStationGateReached) {
            window.onStationGateReached(currentStation);
          }
        }
      }

      if (pal.isRain) {
        rainDrops.forEach((d) => {
          d.x -= 110 * dt;
          d.y += d.spd * dt;
          if (d.y > h) {
            d.y = -20;
            d.x = Math.random() * (w + 120);
          }
        });
        rainSplashes.forEach((sp) => {
          sp.r += 28 * dt;
          sp.x -= speed * dt * 0.8;
          if (sp.r > 18 || sp.x < -20) {
            sp.r = 2;
            sp.x = Math.random() * (w + 80);
            sp.y = roadTopY + 18 + Math.random() * (roadBottomY - roadTopY - 12);
          }
        });
      }
      if (pal.isWind) {
        windLines.forEach((wl) => {
          wl.x -= 320 * dt;
          if (wl.x < -120) {
            wl.x = w + 80;
            wl.y = Math.random() * (groundY - 40);
          }
        });
        floatingLeaves.forEach((lf) => {
          lf.x -= 210 * dt;
          lf.y += Math.sin(elapsedTime * 0.004 + lf.ph) * 45 * dt;
          lf.rot += 2.2 * dt;
          if (lf.x < -30) {
            lf.x = w + 30;
            lf.y = 80 + Math.random() * (groundY - 100);
          }
        });
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.age >= p.life) particles.splice(i, 1);
    }

    ctx.save();
    if (shakeTimer > 0 && !reducedMotion()) {
      shakeTimer -= rawDelta;
      ctx.translate((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 4);
    }

    drawSkyAndSun();
    drawClouds();
    drawHillsAndDistantWoods();
    drawMidProps();
    drawRoadAndForeground();
    drawStationGate();
    obstacles.forEach(drawObstacle);
    drawParticles();
    drawWeather();
    drawPaperGrainOverlay();
    ctx.restore();

    syncDomGeni(bobPx, rotDeg);

    rafId = requestAnimationFrame(loop);
  }

  function startStationSegment(station) {
    currentStation = station;
    pal = THEME_PALETTES[station.theme] || THEME_PALETTES.morning;
    obstacles = [];
    particles = [];
    gate = null;
    gateSpawned = false;
    gateReached = false;
    airborne = false;
    playerY = groundY;
    playerVy = 0;
    stumbleTimer = 0;
    segmentElapsed = 0;
    squashX = 1;
    squashY = 1;
    const cfg = window.APP_CONFIG.runner;
    segmentDuration = cfg.segmentDurationMin + Math.random() * (cfg.segmentDurationMax - cfg.segmentDurationMin);

    const count = station.id % 2 === 0 ? 4 : 3;
    obstacleQueue = [];
    const spacing = (segmentDuration - 2900) / count;
    for (let i = 0; i < count; i++) {
      obstacleQueue.push({
        triggerAt: 1200 + i * spacing,
        key: station.obstacles[i % station.obstacles.length],
        spawned: false,
      });
    }

    showGeni = true;
    runSeqIdx = 0;
    runFrameTimer = 0;
    stumbleElapsed = 0;
    takeoffTimer = 0;
    setSpriteFrame(SPRITE_FRAMES.run[0]);
    syncDomGeni(0, 0);
    activeSegment = true;
    pausedByUI = false;
  }

  function init() {
    canvas = document.getElementById("runner-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    paperGrainPattern = buildPaperGrainPattern();
    domLayerEl = document.getElementById("geni-runner-layer");
    domSpriteEl = document.getElementById("geni-runner-sprite");
    domShadowEl = document.getElementById("geni-runner-shadow");

    // Tải trước đủ 12 sprite v2 để chuyển frame mượt 0ms
    Object.values(SPRITE_FRAMES).flat().forEach((src) => {
      const im = new Image();
      im.src = src;
    });

    clouds = Array.from({ length: 5 }).map((_, i) => ({
      x: 110 + i * 290,
      y: 78 + (i % 3) * 44,
      s: 0.92 + (i % 2) * 0.28,
    }));
    birds = Array.from({ length: 5 }).map((_, i) => ({
      x: 160 + i * 260,
      y: 112 + (i % 3) * 42,
      ph: i * 1.6,
    }));
    balloons = Array.from({ length: 6 }).map((_, i) => ({
      i,
      x: 160 + i * 210,
      y: 120 + (i % 3) * 120,
      ph: i * 1.1,
      col: [BRAND_RED, "#FFFFFF", "#F4B955", "#72BE82", "#8E7CC3"][i % 5],
      dark: [BRAND_RED_DARK, "#E9DDD9", "#D99636", "#4F9B5E", "#6E5CA3"][i % 5],
    }));
    rainDrops = Array.from({ length: 58 }).map(() => ({
      x: Math.random() * 1400,
      y: Math.random() * 820,
      len: 14 + Math.random() * 14,
      spd: 350 + Math.random() * 160,
    }));
    rainSplashes = Array.from({ length: 12 }).map(() => ({
      x: Math.random() * 1400,
      y: 520 + Math.random() * 60,
      r: Math.random() * 16,
    }));
    windLines = Array.from({ length: 7 }).map((_, i) => ({
      x: Math.random() * 1400,
      y: 80 + i * 76,
    }));
    floatingLeaves = Array.from({ length: 14 }).map((_, i) => ({
      x: Math.random() * 1400,
      y: 90 + Math.random() * 420,
      rot: Math.random() * Math.PI,
      ph: i * 0.9,
      col: i % 2 === 0 ? BRAND_RED : "#82C963",
    }));
    confettiBits = Array.from({ length: 24 }).map((_, i) => ({
      x: Math.random() * 1400,
      y: Math.random() * 720,
      rot: Math.random() * Math.PI,
      col: [BRAND_RED, "#FFFFFF", BRAND_RED_DARK, "#F5B84B", "#72BE82"][i % 5],
    }));

    resize();
    window.addEventListener("resize", resize);

    window.addEventListener("keydown", (e) => {
      if ((e.code === "Space" || e.code === "ArrowUp") && activeSegment && !pausedByUI) {
        e.preventDefault();
        triggerJump();
      }
    });
    canvas.addEventListener("pointerdown", () => {
      if (activeSegment && !pausedByUI) triggerJump();
    });

    window.RunnerBridge = {
      startStationSegment,
      pause: () => { pausedByUI = true; },
      resume: () => { pausedByUI = false; },
      hideGeni: () => {
        showGeni = false;
        if (domLayerEl) domLayerEl.classList.add("hidden");
      },
      jump: triggerJump,
      previewTheme: (theme) => {
        pal = THEME_PALETTES[theme] || THEME_PALETTES.morning;
      },
    };

    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  window.NativeRunner = { init };
})();

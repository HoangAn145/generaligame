/**
 * Canvas Composer cho "Tô Màu Ngày Mai" — sử dụng trực tiếp bức tranh thật
 * `assets/painting-lineart.jpg` (1344×756) và tô động chính xác 8 vùng nét vẽ
 * theo đúng mã màu HEX người chơi đã chọn tại từng trạm 01..08.
 */
(function () {
  const INK = "#4A3B32";

  // 8 vùng tọa độ chuẩn hóa [0..1] đã tinh chỉnh sát đường viền bức tranh mới `assets/painting-lineart.jpg` (1344×756)
  const PAINTING_REGIONS = [
    {
      id: "sun_road",
      badge: { x: 0.15, y: 0.334 },
      label: "1. Mặt trời & Con đường",
      maxChroma: 72,
      minLum: 168,
      useWarmRoadGuard: true,
      shapes: [
        // Mặt trời ở đường chân trời
        { type: "ellipse", cx: 0.15, cy: 0.334, rx: 0.036, ry: 0.056 },
        // Con đường uốn lượn từ xa xuống góc trái rồi mở rộng về góc dưới phải
        {
          type: "poly",
          pts: [
            [0.10, 0.402],
            [0.145, 0.39],
            [0.19, 0.402],
            [0.135, 0.48],
            [0.095, 0.585],
            [0.052, 0.705],
            [0.118, 0.805],
            [0.37, 0.90],
            [0.64, 0.968],
            [0.99, 0.995],
            [0.99, 1.0],
            [0.32, 1.0],
            [0.075, 0.835],
            [0.038, 0.705],
            [0.055, 0.588],
            [0.108, 0.476],
          ],
        },
        // Phần mặt đường kem kéo dài sang phải dưới chân Geni
        {
          type: "poly",
          pts: [
            [0.13, 0.715],
            [0.48, 0.858],
            [0.82, 0.942],
            [0.995, 0.972],
            [0.995, 1.0],
            [0.30, 1.0],
            [0.09, 0.82],
          ],
        },
      ],
      excludeBoxes: [
        // Bảo vệ quần xám & bàn chân Geni trên con đường
        { x: 0.118, y: 0.695, w: 0.11, h: 0.112 },
      ],
    },
    {
      id: "clock_cup_leaf",
      badge: { x: 0.303, y: 0.425 },
      label: "2. Đồng hồ & Cốc nước",
      maxChroma: 38,
      minLum: 196,
      shapes: [
        { type: "ellipse", cx: 0.303, cy: 0.498, rx: 0.025, ry: 0.044 },
        { type: "ellipse", cx: 0.34, cy: 0.556, rx: 0.016, ry: 0.025 },
      ],
    },
    {
      id: "heart_sprout",
      badge: { x: 0.496, y: 0.248 },
      label: "3. Cây trái tim & Chim bồ câu",
      maxChroma: 40,
      minLum: 172,
      shapes: [
        {
          type: "poly",
          pts: [
            [0.422, 0.322],
            [0.448, 0.266],
            [0.482, 0.282],
            [0.496, 0.318],
            [0.512, 0.282],
            [0.546, 0.266],
            [0.572, 0.322],
            [0.564, 0.384],
            [0.535, 0.424],
            [0.508, 0.45],
            [0.512, 0.542],
            [0.476, 0.542],
            [0.482, 0.45],
            [0.448, 0.426],
            [0.424, 0.38],
          ],
        },
        { type: "ellipse", cx: 0.402, cy: 0.304, rx: 0.015, ry: 0.026, maxChroma: 14, minLum: 222 },
        { type: "ellipse", cx: 0.582, cy: 0.278, rx: 0.015, ry: 0.026, maxChroma: 14, minLum: 222 },
      ],
    },
    {
      id: "piggy_umbrella",
      badge: { x: 0.668, y: 0.308 },
      label: "4. Chiếc ô & Hũ tiết kiệm",
      maxChroma: 34,
      minLum: 198,
      shapes: [
        {
          type: "poly",
          pts: [
            [0.616, 0.41],
            [0.628, 0.365],
            [0.653, 0.336],
            [0.686, 0.332],
            [0.712, 0.352],
            [0.722, 0.384],
            [0.692, 0.398],
            [0.652, 0.41],
          ],
        },
        { type: "ellipse", cx: 0.715, cy: 0.498, rx: 0.022, ry: 0.032 },
      ],
    },
    {
      id: "shield_heart",
      badge: { x: 0.859, y: 0.194 },
      label: "5. Chiếc khiên bảo vệ",
      maxChroma: 36,
      minLum: 194,
      shapes: [
        {
          type: "poly",
          pts: [
            [0.804, 0.242],
            [0.859, 0.205],
            [0.914, 0.242],
            [0.912, 0.344],
            [0.885, 0.41],
            [0.859, 0.445],
            [0.834, 0.41],
            [0.806, 0.344],
          ],
        },
      ],
    },
    {
      id: "vita_card_cross",
      badge: { x: 0.725, y: 0.582 },
      label: "6. Hộp quà VITA & Thẻ y tế",
      maxChroma: 26,
      minLum: 208,
      shapes: [
        {
          type: "poly",
          pts: [
            [0.628, 0.656],
            [0.686, 0.588],
            [0.752, 0.596],
            [0.81, 0.635],
            [0.804, 0.708],
            [0.782, 0.73],
            [0.775, 0.816],
            [0.724, 0.822],
            [0.654, 0.794],
            [0.652, 0.715],
            [0.625, 0.688],
          ],
        },
      ],
    },
    {
      id: "magnifier_doc",
      badge: { x: 0.885, y: 0.562 },
      label: "7. Kính lúp & Hợp đồng",
      maxChroma: 28,
      minLum: 204,
      shapes: [
        {
          type: "poly",
          pts: [
            [0.826, 0.586],
            [0.946, 0.582],
            [0.938, 0.696],
            [0.918, 0.736],
            [0.815, 0.718],
          ],
        },
      ],
    },
    {
      id: "brush_future",
      badge: { x: 0.06, y: 0.11 },
      label: "8. Cây cọ & Bảng màu",
      maxChroma: 40,
      minLum: 194,
      useBlueSkyGuard: true,
      shapes: [
        // Dải ruy-băng & bảng màu góc trái trên
        {
          type: "poly",
          pts: [
            [0.0, 0.0],
            [0.242, 0.0],
            [0.215, 0.058],
            [0.122, 0.115],
            [0.084, 0.178],
            [0.052, 0.278],
            [0.044, 0.38],
            [0.0, 0.38],
          ],
        },
        // Dải ruy-băng & bảng màu góc phải trên
        {
          type: "poly",
          pts: [
            [0.75, 0.0],
            [1.0, 0.0],
            [1.0, 0.378],
            [0.96, 0.378],
            [0.942, 0.22],
            [0.896, 0.132],
            [0.82, 0.082],
            [0.756, 0.042],
          ],
        },
        // Dải ruy-băng góc dưới phải
        {
          type: "poly",
          pts: [
            [0.932, 0.562],
            [0.99, 0.435],
            [1.0, 0.435],
            [1.0, 0.84],
            [0.822, 0.892],
            [0.706, 0.858],
            [0.712, 0.824],
            [0.875, 0.788],
            [0.942, 0.708],
          ],
        },
      ],
    },
  ];

  const ELEMENT_LAYOUT = PAINTING_REGIONS.map((r) => ({
    id: r.id,
    x: r.badge.x,
    y: r.badge.y,
    label: r.label,
  }));

  let paintingImg = null;
  let paintingReady = false;
  let logoImg = null;
  let logoReady = false;
  let regionMaskCache = null;
  let maskAttempted = false;
  const loadCallbacks = [];

  function ensureImages() {
    if (!paintingImg) {
      paintingImg = new Image();
      paintingImg.onload = () => {
        paintingReady = true;
        buildRegionMasksIfAllowed();
        loadCallbacks.forEach((cb) => cb());
        loadCallbacks.length = 0;
      };
      paintingImg.src =
        (window.APP_CONFIG &&
          window.APP_CONFIG.customAssets &&
          window.APP_CONFIG.customAssets.lineArtBaseUrl) ||
        "assets/painting-lineart.jpg";
    }
    if (!logoImg && window.APP_CONFIG && window.APP_CONFIG.logoUrl) {
      logoImg = new Image();
      logoImg.onload = () => {
        logoReady = true;
      };
      logoImg.src = window.APP_CONFIG.logoUrl;
    }
  }

  function onPaintingReady(cb) {
    ensureImages();
    if (paintingReady) cb();
    else loadCallbacks.push(cb);
  }

  function traceRegionPath(ctx, shape, w, h) {
    if (shape.type === "ellipse") {
      ctx.beginPath();
      ctx.ellipse(shape.cx * w, shape.cy * h, shape.rx * w, shape.ry * h, 0, 0, Math.PI * 2);
      ctx.closePath();
    } else if (shape.type === "poly") {
      ctx.beginPath();
      shape.pts.forEach(([px, py], i) => {
        if (i === 0) ctx.moveTo(px * w, py * h);
        else ctx.lineTo(px * w, py * h);
      });
      ctx.closePath();
    }
  }

  function drawSketchRoundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function buildRegionMasksIfAllowed() {
    if (maskAttempted || !paintingReady) return;
    maskAttempted = true;
    try {
      const mw = 672;
      const mh = 378;
      const base = document.createElement("canvas");
      base.width = mw;
      base.height = mh;
      const bctx = base.getContext("2d");
      bctx.drawImage(paintingImg, 0, 0, mw, mh);
      const srcData = bctx.getImageData(0, 0, mw, mh).data;

      regionMaskCache = PAINTING_REGIONS.map((region) => {
        const mc = document.createElement("canvas");
        mc.width = mw;
        mc.height = mh;
        const mctx = mc.getContext("2d");
        mctx.fillStyle = "#ffffff";
        region.shapes.forEach((sh) => {
          traceRegionPath(mctx, sh, mw, mh);
          mctx.fill();
        });
        if (region.excludeBoxes) {
          region.excludeBoxes.forEach((b) => {
            mctx.clearRect(b.x * mw, b.y * mh, b.w * mw, b.h * mh);
          });
        }
        const minLum = region.minLum !== undefined ? region.minLum : 196;
        const maxChroma = region.maxChroma !== undefined ? region.maxChroma : 34;
        const maskImg = mctx.getImageData(0, 0, mw, mh);
        const md = maskImg.data;
        // Precompute strict mask for shapes that override minLum/maxChroma (e.g. doves against bright sky)
        const strictShapes = region.shapes.filter((sh) => sh.minLum !== undefined || sh.maxChroma !== undefined);
        let strictData = null;
        if (strictShapes.length > 0) {
          const sc = document.createElement("canvas");
          sc.width = mw;
          sc.height = mh;
          const sctx = sc.getContext("2d");
          sctx.fillStyle = "#ffffff";
          strictShapes.forEach((sh) => {
            traceRegionPath(sctx, sh, mw, mh);
            sctx.fill();
          });
          strictData = sctx.getImageData(0, 0, mw, mh).data;
        }
        for (let i = 0; i < md.length; i += 4) {
          if (md[i + 3] === 0) continue;
          const r = srcData[i];
          const g = srcData[i + 1];
          const b = srcData[i + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const chroma = maxC - minC;

          const inStrict = strictData && strictData[i + 3] > 0;
          const effMinLum = inStrict && strictShapes[0].minLum !== undefined ? strictShapes[0].minLum : minLum;
          const effMaxChroma = inStrict && strictShapes[0].maxChroma !== undefined ? strictShapes[0].maxChroma : maxChroma;

          // Riêng vùng con đường đất kem: chỉ giữ pixel sáng ấm, loại trừ cỏ xanh & trời xanh
          let valid = lum > effMinLum && chroma < effMaxChroma;
          if (region.useWarmRoadGuard) {
            const isGreenGrass = g > r + 4 && g > b + 6;
            const isBlueSky = b > r + 8;
            const isWarmCream = r >= b - 4 && (r - b) <= 82;
            valid = lum > effMinLum && !isGreenGrass && !isBlueSky && isWarmCream && chroma < effMaxChroma;
          } else if (region.useBlueSkyGuard) {
            const isBlueSky = b > r + 8 && b > g + 2;
            valid = lum > effMinLum && !isBlueSky && chroma < effMaxChroma;
          }

          if (valid) {
            const lumFactor = Math.min(1, (lum - effMinLum) / 24);
            const chromaFactor = Math.min(1, (effMaxChroma - chroma) / 10);
            md[i + 3] = Math.round(md[i + 3] * lumFactor * chromaFactor);
          } else {
            md[i + 3] = 0;
          }
        }
        mctx.putImageData(maskImg, 0, 0);
        return mc;
      });
    } catch (err) {
      regionMaskCache = null;
    }
  }

  function hexToRgba(hex, alpha) {
    const h = String(hex || "#E5A52F").replace("#", "");
    const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
    const n = parseInt(full, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function paintRegionTint(ctx, regionIdx, color, w, h, alpha) {
    if (alpha <= 0.01) return;
    const region = PAINTING_REGIONS[regionIdx];
    if (!region) return;

    ctx.save();
    if (regionMaskCache && regionMaskCache[regionIdx]) {
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      octx.drawImage(regionMaskCache[regionIdx], 0, 0, w, h);
      octx.globalCompositeOperation = "source-in";
      octx.fillStyle = color;
      octx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = Math.min(1, alpha * 0.96);
      ctx.drawImage(off, 0, 0, w, h);

      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = Math.min(1, alpha * 0.22);
      ctx.drawImage(off, 0, 0, w, h);
    } else {
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = alpha * 0.56;
      ctx.fillStyle = hexToRgba(color, 1);
      region.shapes.forEach((sh) => {
        traceRegionPath(ctx, sh, w, h);
        ctx.fill();
      });
    }
    ctx.restore();
  }

  function drawFutureFrameAccent(ctx, w, h, futureDirection, alpha) {
    if (!futureDirection || alpha <= 0) return;
    const gate = window.GAME_DATA.finalChoice.gates.find((g) => g.id === futureDirection);
    const frameColor = gate ? gate.frameColor : "#E5A52F";
    const accentColor = gate ? gate.accentColor : "#E5A52F";

    ctx.save();
    ctx.globalAlpha = alpha;
    const tint =
      futureDirection === "green"
        ? "rgba(99, 163, 117, 0.14)"
        : futureDirection === "red"
          ? "rgba(200, 75, 85, 0.12)"
          : "rgba(229, 165, 47, 0.12)";
    const rad = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.65);
    rad.addColorStop(0, "rgba(255,255,255,0)");
    rad.addColorStop(1, tint);
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = frameColor;
    ctx.lineWidth = Math.max(5, w * 0.011);
    drawSketchRoundRect(ctx, 4, 4, w - 8, h - 8, Math.max(12, w * 0.022));
    ctx.stroke();

    ctx.fillStyle = accentColor;
    [
      [0.035, 0.06],
      [0.965, 0.06],
      [0.035, 0.94],
      [0.965, 0.94],
    ].forEach(([sx, sy]) => {
      const cx = sx * w;
      const cy = sy * h;
      const r = Math.max(6, w * 0.01);
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx + r * 0.28, cy - r * 0.28);
      ctx.lineTo(cx + r, cy);
      ctx.lineTo(cx + r * 0.28, cy + r * 0.28);
      ctx.lineTo(cx, cy + r);
      ctx.lineTo(cx - r * 0.28, cy + r * 0.28);
      ctx.lineTo(cx - r, cy);
      ctx.lineTo(cx - r * 0.28, cy - r * 0.28);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();
  }

  function drawRegionBadges(ctx, w, h, unlockedColors) {
    const colors = unlockedColors || [];
    PAINTING_REGIONS.forEach((region, idx) => {
      const bx = region.badge.x * w;
      const by = region.badge.y * h;
      const col = colors[idx];
      const rad = Math.max(11, Math.round(w * 0.02));
      ctx.save();
      ctx.fillStyle = col || "rgba(255, 255, 255, 0.96)";
      ctx.shadowColor = "rgba(154, 50, 40, 0.24)";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(bx, by, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = col ? "#FFFFFF" : "#9A3228";
      ctx.font = `800 ${Math.round(rad * 1.15)}px 'Baloo 2', Nunito, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(idx + 1), bx, by + 0.5);
      ctx.restore();
    });
  }

  function drawBasePainting(ctx, w, h) {
    ctx.save();
    ctx.fillStyle = "#FDF8EE";
    ctx.fillRect(0, 0, w, h);
    if (paintingReady) {
      ctx.drawImage(paintingImg, 0, 0, w, h);
    } else {
      ctx.fillStyle = "#EFE6D6";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = INK;
      ctx.font = "700 18px Nunito, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Đang tải Bức Tranh Ngày Mai...", w / 2, h / 2);
    }
    ctx.restore();
  }

  function drawLineArtPreview(canvas) {
    if (!canvas) return;
    const render = () => {
      const ctx = canvas.getContext("2d");
      const w = canvas.width;
      const h = canvas.height;
      drawBasePainting(ctx, w, h);
      const stateColors = (window.GameState && window.GameState.data.unlockedColors) || [];
      PAINTING_REGIONS.forEach((_, idx) => {
        if (stateColors[idx]) {
          paintRegionTint(ctx, idx, stateColors[idx], w, h, 0.94);
        }
      });
      drawRegionBadges(ctx, w, h, stateColors);
    };
    render();
    if (!paintingReady) onPaintingReady(render);
  }

  function drawCompletedPainting(ctx, w, h, state, options) {
    const opts = options || {};
    const baseZoom = opts.zoom || 1;
    const elemProgress = opts.elemProgress || PAINTING_REGIONS.map((_, idx) => {
      if (opts.onlyUnlocked) {
        return state && state.unlockedColors && state.unlockedColors[idx] ? 1 : 0;
      }
      return 1;
    });
    const overlayAlpha = opts.overlayAlpha !== undefined ? opts.overlayAlpha : 1;
    const showBadge = opts.showBadge !== undefined ? opts.showBadge : false;

    ctx.save();
    ctx.fillStyle = "#FDF8EE";
    ctx.fillRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.scale(baseZoom, baseZoom);
    ctx.translate(-w / 2, -h / 2);

    drawBasePainting(ctx, w, h);

    PAINTING_REGIONS.forEach((region, idx) => {
      const p = elemProgress[idx];
      if (!p || p <= 0) return;
      const station = window.GAME_DATA.stations[idx];
      const savedColor = (state && state.unlockedColors && state.unlockedColors[idx]) || station.gateColor;
      paintRegionTint(ctx, idx, savedColor, w, h, Math.min(1, p));
    });

    if (overlayAlpha > 0) {
      drawFutureFrameAccent(ctx, w, h, (state && state.futureDirection) || "balanced", overlayAlpha);
    }

    ctx.restore();

    if (showBadge && logoReady) {
      ctx.save();
      const lw = Math.round(w * 0.082);
      const lh = Math.round(lw * (logoImg.height / logoImg.width));
      drawSketchRoundRect(ctx, 18, 18, lw + 12, lh + 12, 14);
      ctx.fillStyle = "rgba(255,255,255,0.96)";
      ctx.shadowColor = "rgba(154, 50, 40, 0.22)";
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.drawImage(logoImg, 24, 24, lw, lh);
      ctx.restore();
    }
  }

  function playRevealAnimation(canvas, state, onStepChange, onDone) {
    const startAnim = () => {
      const ctx = canvas.getContext("2d");
      const w = canvas.width;
      const h = canvas.height;
      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        drawCompletedPainting(ctx, w, h, state, {
          zoom: 1,
          elemProgress: PAINTING_REGIONS.map(() => 1),
          overlayAlpha: 1,
          showBadge: true,
        });
        if (onStepChange) onStepChange(7);
        if (onDone) onDone();
        return;
      }

      const totalMs = 5600;
      const start = performance.now();
      let lastStep = 0;

      function notifyStep(s) {
        if (s !== lastStep) {
          lastStep = s;
          if (onStepChange) onStepChange(s);
          if (s === 4 && window.SoundFX) window.SoundFX.brush();
          if (s === 7 && window.SoundFX) window.SoundFX.victory();
        }
      }

      function frame(now) {
        const elapsed = now - start;
        let currentStep = 1;
        if (elapsed >= 600) currentStep = 2;
        if (elapsed >= 1200) currentStep = 3;
        if (elapsed >= 1800) currentStep = 4;
        if (elapsed >= 3400) currentStep = 5;
        if (elapsed >= 4400) currentStep = 6;
        if (elapsed >= 5050) currentStep = 7;
        notifyStep(currentStep);

        const zoom = elapsed < 1200 ? 0.92 : Math.min(1, 0.92 + ((elapsed - 1200) / 700) * 0.08);
        const elemProgress = PAINTING_REGIONS.map((_, idx) => {
          const t0 = 1750 + idx * 310;
          return Math.max(0, Math.min(1, (elapsed - t0) / 480));
        });
        const overlayAlpha = Math.max(0, Math.min(1, (elapsed - 4400) / 600));
        const showBadge = elapsed >= 5000;

        drawCompletedPainting(ctx, w, h, state, {
          zoom,
          elemProgress,
          overlayAlpha,
          showBadge,
        });

        if (elapsed >= 1750 && elapsed < 4450) {
          PAINTING_REGIONS.forEach((region, idx) => {
            const p = elemProgress[idx];
            if (p > 0.05 && p < 0.95) {
              const bx = region.badge.x * w;
              const by = region.badge.y * h;
              const station = window.GAME_DATA.stations[idx];
              const col = (state.unlockedColors && state.unlockedColors[idx]) || station.gateColor;
              ctx.save();
              const rg = ctx.createRadialGradient(bx, by, 4, bx, by, 56);
              rg.addColorStop(0, hexToRgba(col, 0.8));
              rg.addColorStop(1, "rgba(255,255,255,0)");
              ctx.fillStyle = rg;
              ctx.beginPath();
              ctx.arc(bx, by, 56, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          });
        }

        if (elapsed < totalMs) {
          requestAnimationFrame(frame);
        } else {
          drawCompletedPainting(ctx, w, h, state, {
            zoom: 1,
            elemProgress: PAINTING_REGIONS.map(() => 1),
            overlayAlpha: 1,
            showBadge: true,
          });
          if (onDone) onDone();
        }
      }

      requestAnimationFrame(frame);
    };

    onPaintingReady(startAnim);
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let curY = y;
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + " ";
      if (ctx.measureText(testLine).width > maxWidth && i > 0) {
        ctx.fillText(line.trim(), x, curY);
        line = words[i] + " ";
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), x, curY);
      curY += lineHeight;
    }
    return curY;
  }

  function exportPaintingPNG(state) {
    try {
      const out = document.createElement("canvas");
      out.width = 1280;
      out.height = 960;
      const ctx = out.getContext("2d");

      ctx.fillStyle = "#FDF8EE";
      ctx.fillRect(0, 0, out.width, out.height);

      const gate =
        window.GAME_DATA.finalChoice.gates.find((g) => g.id === state.futureDirection) ||
        window.GAME_DATA.finalChoice.gates[2];
      ctx.strokeStyle = gate.frameColor;
      ctx.lineWidth = 14;
      drawSketchRoundRect(ctx, 16, 16, out.width - 32, out.height - 32, 28);
      ctx.stroke();

      const paintCanvas = document.createElement("canvas");
      paintCanvas.width = 1152;
      paintCanvas.height = 648;
      drawCompletedPainting(paintCanvas.getContext("2d"), 1152, 648, state, {
        zoom: 1,
        elemProgress: PAINTING_REGIONS.map(() => 1),
        overlayAlpha: 1,
        showBadge: true,
      });
      ctx.drawImage(paintCanvas, 64, 42);

      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "rgba(154, 50, 40, 0.16)";
      ctx.shadowBlur = 16;
      drawSketchRoundRect(ctx, 64, 712, 1152, 198, 24);
      ctx.fill();
      ctx.shadowBlur = 0;

      const swatchStart = 430;
      window.GAME_DATA.stations.forEach((st, idx) => {
        const hex = (state.unlockedColors && state.unlockedColors[idx]) || st.gateColor;
        ctx.fillStyle = hex;
        ctx.shadowColor = "rgba(110, 42, 36, 0.2)";
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(swatchStart + idx * 60, 750, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      ctx.fillStyle = gate.accentColor;
      ctx.font = "800 22px 'Baloo 2', Nunito, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`Hướng đi đã chọn: ${gate.subtitle}`, 640, 796);

      ctx.fillStyle = INK;
      ctx.font = "600 18px Nunito, sans-serif";
      const msg = state.resultMessage || gate.flipMessage;
      wrapText(ctx, `"${msg}"`, 640, 830, 980, 26);

      ctx.fillStyle = "#8C7868";
      ctx.font = "700 15px Nunito, sans-serif";
      ctx.fillText(
        `${window.APP_CONFIG.tagline}  •  ${window.APP_CONFIG.brandNote}`,
        640,
        888
      );

      const dataUrl = out.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "buc-tranh-song-nhu-y-generali.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return dataUrl;
    } catch (err) {
      return null;
    }
  }

  ensureImages();

  window.CanvasComposer = {
    ELEMENT_LAYOUT,
    PAINTING_REGIONS,
    onPaintingReady,
    drawLineArtPreview,
    drawCompletedPainting,
    playRevealAnimation,
    exportPaintingPNG,
  };
})();

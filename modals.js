/**
 * Quản lý modal tương tác cho cả 8 Trạm kiểm soát (Scene 04) và trao thưởng (Scene 05).
 * Phong cách theo prototype: thanh tiến độ 8 trạm trên đỉnh, mascot Geni đồng hành,
 * nút đáp án hình bút màu dễ thương, huy hiệu phần thưởng màu nước.
 * Mỗi lần vượt xong 1 trạm sẽ bật popup chúc mừng của Geni với 5 câu khen ngẫu nhiên!
 */
(function () {
  const Art = window.SVGArt;

  function flyElementToBag(station, color, onDone) {
    const bagSlot = document.querySelector(`.bag-slot[data-slot="${station.id}"]`);
    const targetRect = bagSlot ? bagSlot.getBoundingClientRect() : { left: 100, top: window.innerHeight - 60, width: 32, height: 32 };
    const flyer = document.createElement("div");
    flyer.className = "flying-reward";
    flyer.style.background = color;
    flyer.innerHTML = Art.renderElementIcon(station.elementId, color, 40);
    const startX = window.innerWidth / 2 - 28;
    const startY = window.innerHeight / 2 - 28;
    flyer.style.left = `${startX}px`;
    flyer.style.top = `${startY}px`;
    document.body.appendChild(flyer);

    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      flyer.remove();
      if (onDone) onDone();
      return;
    }

    requestAnimationFrame(() => {
      const dx = targetRect.left + targetRect.width / 2 - (startX + 28);
      const dy = targetRect.top + targetRect.height / 2 - (startY + 28);
      flyer.style.transform = `translate(${dx}px, ${dy}px) scale(0.45)`;
      flyer.style.opacity = "0.25";
    });

    setTimeout(() => {
      flyer.remove();
      if (bagSlot) {
        bagSlot.classList.add("slot-pop");
        setTimeout(() => bagSlot.classList.remove("slot-pop"), 520);
      }
      if (onDone) onDone();
    }, 680);
  }

  function renderOptionButton(opt, extraHtml) {
    return `
      <button type="button" class="option-card option-pencil-bar" data-key="${opt.key}" style="--opt-color:${opt.color};">
        <span class="option-badge" style="background:${opt.color};">${opt.key}</span>
        ${extraHtml || ""}
        <span class="option-text">${opt.label}</span>
        <span class="option-tip-arrow" aria-hidden="true"></span>
      </button>
    `;
  }

  function buildStationProgressTrack(currentId) {
    const unlocked = (window.GameState && window.GameState.data.unlockedColors) || [];
    const dots = window.GAME_DATA.stations
      .map((st, idx) => {
        const col = unlocked[idx];
        const isCurrent = st.id === currentId;
        const style = col
          ? `background:${col};color:#FFFFFF;box-shadow:0 2px 6px rgba(154,50,40,0.22);`
          : isCurrent
            ? `background:${st.gateColor};color:#FFFFFF;box-shadow:0 0 0 3px rgba(185,57,47,0.24);transform:scale(1.18);`
            : "";
        return `<span class="modal-track-dot ${isCurrent ? "is-current" : ""} ${col ? "is-done" : ""}" style="${style}">${st.id}</span>`;
      })
      .join("");
    return `<div class="modal-track-row" aria-hidden="true">${dots}</div>`;
  }

  function buildStationHeader(station) {
    return `
      <div class="station-header" style="--station-color:${station.gateColor}">
        <div class="modal-brand-row">
          ${Art.renderLogo("logo-mini")}
          <span class="modal-game-label">TÔ MÀU NGÀY MAI</span>
          <span class="station-code-pill">TRẠM ${station.code}/08</span>
        </div>
        ${buildStationProgressTrack(station.id)}
        <div class="station-pill">CHẶNG 0${station.chapterId}: ${station.chapterName.toUpperCase()} • ${station.colorName.toUpperCase()}</div>
        <h2 class="station-title">${station.title}</h2>
      </div>
    `;
  }

  /**
   * Mở modal Trạm kiểm soát tương ứng.
   * @param {object} station
   * @param {function} onCompleteCallback
   */
  function openStationModal(station, onCompleteCallback) {
    const overlay = document.getElementById("modal-overlay");
    const box = document.getElementById("modal-content");
    overlay.classList.remove("hidden");
    overlay.setAttribute("aria-hidden", "false");

    let selectedOpt = null;

    function showRewardStep() {
      if (!selectedOpt) return;
      if (window.SoundFX) window.SoundFX.colorUnlock();
      window.GameState.recordStationAnswer(station, selectedOpt);
      if (window.updateBagHUD) window.updateBagHUD();

      const vitaProductBlock =
        station.id === 6
          ? `
            <a class="btn-terms btn-vita-link" href="${window.APP_CONFIG.productUrl}" target="_blank" rel="noopener noreferrer">
              ${Art.renderSmallIcon("sparkle", "#A13B59")}
              <span>KHÁM PHÁ SẢN PHẨM VITA – SỨC KHỎE NHƯ Ý</span>
            </a>
            <div class="vita-url-caption">${window.APP_CONFIG.productUrl}</div>
          `
          : "";

      const termsBlock =
        station.id === 7
          ? `
            <a class="btn-terms" href="${window.APP_CONFIG.termsUrl}" target="_blank" rel="noopener noreferrer">
              ${Art.renderSmallIcon("document", "#476486")}
              <span>${station.termsButtonLabel}</span>
            </a>
          `
          : "";

      const extendedBlock =
        station.id === 7 && station.extendedInfo
          ? `
            <div class="extended-info-card">
              <div class="extended-info-title">Những điều cần tìm hiểu kỹ</div>
              <ul class="extended-info-list">
                ${station.extendedInfo
                  .map(
                    (row) => `<li><strong>${row.label}:</strong> ${row.value}</li>`
                  )
                  .join("")}
              </ul>
            </div>
          `
          : "";

      box.innerHTML = `
        ${buildStationHeader(station)}
        <div class="reward-stage">
          <div class="reward-hero-row">
            <div class="reward-geni-col">
              ${Art.renderGeni("cheer", 136)}
            </div>
            <div class="reward-orb-wrap">
              <div class="reward-glow" style="background:${selectedOpt.color};"></div>
              <div class="reward-element-card">
                ${Art.renderElementIcon(station.elementId, selectedOpt.color, 76)}
              </div>
              <div class="reward-color-chip">
                <span class="swatch-dot" style="background:${selectedOpt.color};"></span>
                <strong>${station.colorName}</strong>
                <span class="element-caption">• ${station.elementName}</span>
              </div>
            </div>
          </div>

          <div class="post-message-box">
            <div class="post-message-label">THÔNG ĐIỆP TRẠM ${station.code}</div>
            <p class="post-message-text">"${station.postMessage}"</p>
          </div>

          ${vitaProductBlock}
          ${termsBlock}
          ${extendedBlock}

          <div class="modal-actions">
            <button type="button" class="btn-primary btn-glossy btn-continue" id="btn-station-continue">
              ${station.id < 8 ? `TIẾP TỤC ĐẾN TRẠM 0${station.id + 1} →` : `${station.nextButtonLabel} →`}
            </button>
          </div>
        </div>
      `;

      // Hiệu ứng icon bay vào Hộp màu của Geni
      flyElementToBag(station, selectedOpt.color);

      const btn = document.getElementById("btn-station-continue");
      btn.addEventListener("click", () => {
        if (window.SoundFX) window.SoundFX.click();
        overlay.classList.add("hidden");
        overlay.setAttribute("aria-hidden", "true");
        // Hiển thị popup mascot Geni khen ngợi mỗi lần vượt được 1 trạm!
        if (window.showStationPraisePopup) {
          window.showStationPraisePopup(station, () => {
            if (onCompleteCallback) onCompleteCallback(station, selectedOpt);
          });
        } else if (onCompleteCallback) {
          onCompleteCallback(station, selectedOpt);
        }
      });
      btn.focus();
    }

    function showFeedbackStep(opt) {
      selectedOpt = opt;
      box.innerHTML = `
        ${buildStationHeader(station)}
        <div class="feedback-stage">
          <div class="feedback-geni-row">
            <div class="feedback-geni-avatar">${Art.renderGeni("wave", 112)}</div>
            <div class="speech-bubble">
              <div class="choice-echo">
                <span class="swatch-dot" style="background:${opt.color};"></span>
                Bạn chọn: <strong>${opt.key}. ${opt.shortLabel}</strong>
              </div>
              <p class="feedback-text">"${opt.feedback}"</p>
            </div>
          </div>
          <div class="color-preview-strip" style="background:${opt.color}20;">
            <span class="swatch-dot large" style="background:${opt.color};"></span>
            <div>
              <strong>Mở khóa màu: ${station.colorName}</strong>
              <div class="small-muted">Chi tiết tranh: ${station.elementName}</div>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn-primary btn-glossy" id="btn-open-reward">
              NHẬN QUÀ &amp; TIẾP TỤC →
            </button>
          </div>
        </div>
      `;
      const btn = document.getElementById("btn-open-reward");
      btn.addEventListener("click", () => {
        if (window.SoundFX) window.SoundFX.click();
        showRewardStep();
      });
      btn.focus();
    }

    function bindStandardOptions() {
      box.querySelectorAll(".option-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-key");
          const opt = station.options.find((o) => o.key === key);
          if (!opt) return;
          if (window.SoundFX) window.SoundFX.click();
          showFeedbackStep(opt);
        });
      });
    }

    // --- Dựng từng mini-game riêng biệt cho 8 Trạm ---
    switch (station.miniGameType) {
      case "yellow_pencils":
      case "blue_pencils": {
        const isYellow = station.miniGameType === "yellow_pencils";
        box.innerHTML = `
          ${buildStationHeader(station)}
          <div class="station-intro-row">
            <div class="station-mini-geni">${Art.renderGeni("guide", 92)}</div>
            <p class="station-lead">${station.lead}</p>
          </div>
          <p class="station-question">${station.question}</p>
          <div class="mini-hint">
            ${isYellow ? "Ba bút chì cùng gam vàng #E5A52F — hãy chọn theo ký hiệu & nhãn bên dưới:" : "Chọn bút màu phù hợp với nhịp sống của bạn:"}
          </div>
          <div class="pencils-grid">
            ${station.options
              .map(
                (opt) => `
                <button type="button" class="pencil-choice" data-key="${opt.key}">
                  ${Art.renderPencilSVG(opt.color, opt.symbol, isYellow)}
                  <span class="pencil-key">${opt.key}. ${opt.shortLabel}</span>
                  <span class="pencil-desc">${opt.label}</span>
                </button>`
              )
              .join("")}
          </div>
        `;
        box.querySelectorAll(".pencil-choice").forEach((el) => {
          el.addEventListener("click", () => {
            const opt = station.options.find((o) => o.key === el.getAttribute("data-key"));
            if (!opt) return;
            if (window.SoundFX) window.SoundFX.click();
            showFeedbackStep(opt);
          });
        });
        break;
      }

      case "fog_wipe": {
        box.innerHTML = `
          ${buildStationHeader(station)}
          <div class="station-intro-row">
            <div class="station-mini-geni">${Art.renderGeni("guide", 92)}</div>
            <p class="station-lead">${station.lead}</p>
          </div>
          <div id="fog-stage" class="fog-stage">
            <div class="fog-card">
              <div class="fog-under">
                ${Art.renderElementIcon("heart_sprout", "#7CA96C", 96)}
                <div class="fog-under-label">Lắng nghe tín hiệu cơ thể</div>
              </div>
              <canvas id="fog-canvas" width="320" height="170" aria-label="Lớp sương mờ cần làm tan"></canvas>
            </div>
            <div class="fog-controls">
              <div class="mini-hint">← Vuốt nhẹ trên lớp sương để gạt sương, hoặc chạm nút bên dưới →</div>
              <button type="button" class="btn-primary btn-glossy" id="btn-clear-fog">
                GẠT SƯƠNG MỜ →
              </button>
            </div>
          </div>
          <div id="fog-question" class="hidden">
            <p class="station-question">${station.question}</p>
            <div class="options-stack">
              ${station.options.map((opt) => renderOptionButton(opt)).join("")}
            </div>
          </div>
        `;

        const fogCanvas = document.getElementById("fog-canvas");
        const fCtx = fogCanvas.getContext("2d");
        const clearBtn = document.getElementById("btn-clear-fog");
        const fogStage = document.getElementById("fog-stage");
        const fogQuestion = document.getElementById("fog-question");

        const grad = fCtx.createLinearGradient(0, 0, fogCanvas.width, fogCanvas.height);
        grad.addColorStop(0, "rgba(216, 224, 228, 0.96)");
        grad.addColorStop(1, "rgba(196, 206, 212, 0.96)");
        fCtx.fillStyle = grad;
        fCtx.fillRect(0, 0, fogCanvas.width, fogCanvas.height);
        fCtx.fillStyle = "#5D6970";
        fCtx.font = "700 15px Nunito, sans-serif";
        fCtx.textAlign = "center";
        fCtx.fillText("Vuốt để làm tan lớp sương", fogCanvas.width / 2, fogCanvas.height / 2 + 4);

        let cleared = false;
        let drawing = false;
        let strokes = 0;

        const onPointerUp = () => {
          drawing = false;
        };

        function revealFogQuestion() {
          if (cleared) return;
          cleared = true;
          window.removeEventListener("pointerup", onPointerUp);
          if (window.SoundFX) window.SoundFX.brush();
          fogCanvas.style.transition = "opacity 0.45s ease";
          fogCanvas.style.opacity = "0";
          clearBtn.disabled = true;
          clearBtn.textContent = "Đã làm tan lớp sương!";
          setTimeout(() => {
            fogStage.classList.add("compact");
            fogQuestion.classList.remove("hidden");
            bindStandardOptions();
          }, 360);
        }

        function wipeAt(clientX, clientY) {
          if (cleared) return;
          const rect = fogCanvas.getBoundingClientRect();
          const x = ((clientX - rect.left) / rect.width) * fogCanvas.width;
          const y = ((clientY - rect.top) / rect.height) * fogCanvas.height;
          fCtx.globalCompositeOperation = "destination-out";
          fCtx.beginPath();
          fCtx.arc(x, y, 28, 0, Math.PI * 2);
          fCtx.fill();
          strokes++;
          if (strokes >= 10) {
            revealFogQuestion();
          }
        }

        fogCanvas.addEventListener("pointerdown", (e) => {
          drawing = true;
          wipeAt(e.clientX, e.clientY);
        });
        fogCanvas.addEventListener("pointermove", (e) => {
          if (drawing) wipeAt(e.clientX, e.clientY);
        });
        window.addEventListener("pointerup", onPointerUp);
        clearBtn.addEventListener("click", revealFogQuestion);
        break;
      }

      case "rain_umbrellas": {
        box.innerHTML = `
          ${buildStationHeader(station)}
          <div class="station-intro-row">
            <div class="station-mini-geni">${Art.renderGeni("guide", 92)}</div>
            <p class="station-lead">${station.lead}</p>
          </div>
          <p class="station-question">${station.question}</p>
          <div class="rain-panel">
            <div class="rain-streaks" aria-hidden="true"></div>
            <div class="umbrellas-grid">
              ${station.options
                .map(
                  (opt) => `
                  <button type="button" class="umbrella-choice" data-key="${opt.key}">
                    <span class="umbrella-closed">${Art.renderUmbrellaSVG(opt.color, false)}</span>
                    <span class="umbrella-open">${Art.renderUmbrellaSVG(opt.color, true)}</span>
                    <span class="umbrella-key">${opt.key}. ${opt.shortLabel}</span>
                    <span class="umbrella-desc">${opt.label}</span>
                  </button>`
                )
                .join("")}
            </div>
          </div>
        `;
        box.querySelectorAll(".umbrella-choice").forEach((el) => {
          el.addEventListener("click", () => {
            const opt = station.options.find((o) => o.key === el.getAttribute("data-key"));
            if (!opt) return;
            el.classList.add("is-opened");
            if (window.SoundFX) window.SoundFX.umbrellaOpen();
            setTimeout(() => showFeedbackStep(opt), 420);
          });
        });
        break;
      }

      case "shields": {
        box.innerHTML = `
          ${buildStationHeader(station)}
          <div class="station-intro-row">
            <div class="station-mini-geni">${Art.renderGeni("guide", 92)}</div>
            <p class="station-lead">${station.lead}</p>
          </div>
          <p class="station-question">${station.question}</p>
          <div class="mini-hint">Chạm vào một tấm khiên để kiểm chứng nhận định (không có dấu X hay đánh giá phán xét):</div>
          <div class="shields-grid">
            ${station.options
              .map(
                (opt) => `
                <button type="button" class="shield-choice" data-key="${opt.key}">
                  <div class="shield-art">${Art.renderShieldSVG(opt.color, false)}</div>
                  <span class="shield-key">${opt.key}. ${opt.shortLabel}</span>
                  <span class="shield-desc">${opt.label}</span>
                </button>`
              )
              .join("")}
          </div>
        `;
        box.querySelectorAll(".shield-choice").forEach((el) => {
          el.addEventListener("click", () => {
            const opt = station.options.find((o) => o.key === el.getAttribute("data-key"));
            if (!opt) return;
            if (opt.isCoreInsight) {
              if (window.SoundFX) window.SoundFX.shieldGlow();
              el.classList.add("shield-glow");
              el.querySelector(".shield-art").innerHTML = Art.renderShieldSVG(opt.color, true);
              setTimeout(() => showFeedbackStep(opt), 480);
            } else {
              if (window.SoundFX) window.SoundFX.selectOption();
              el.classList.remove("shield-wiggle");
              void el.offsetWidth;
              el.classList.add("shield-wiggle");
              setTimeout(() => showFeedbackStep(opt), 460);
            }
          });
        });
        break;
      }

      case "vita_gift_box": {
        box.innerHTML = `
          ${buildStationHeader(station)}
          <div class="vita-banner-head">
            <span class="vita-banner-title">VITA – SỨC KHỎE NHƯ Ý</span>
            <span class="vita-banner-sub">Sản phẩm bảo hiểm sức khỏe cá nhân bán kèm</span>
          </div>
          <p class="station-lead">${station.lead}</p>
          <div class="vita-positioning">${station.vitaPositioning}</div>

          <div id="gift-closed-view" class="gift-box-stage">
            <div class="gift-stage-row">
              ${Art.renderGeni("wave", 112)}
              <button type="button" class="gift-box-btn" id="btn-open-vita-gift" aria-label="Mở hộp màu VITA">
                <div class="gift-lid">
                  <div class="gift-bow"></div>
                </div>
                <div class="gift-body">
                  <span>HỘP QUÀ MÀU VITA</span>
                  <small>4 thẻ quyền lợi cốt lõi</small>
                </div>
              </button>
            </div>
            <div class="tap-hint">${Art.renderSmallIcon("tapHand", "#D0809B")} Chạm vào hộp quà để mở!</div>
          </div>

          <div id="gift-cards-view" class="hidden">
            <div class="mini-hint">Chạm lần lượt <strong>4 thẻ quyền lợi</strong> để lật xem chi tiết (<span id="vita-flipped-count">0</span>/4):</div>
            <div class="vita-cards-grid">
              ${station.vitaCards
                .map(
                  (card) => `
                  <button type="button" class="vita-flip-card" data-id="${card.id}" aria-pressed="false">
                    <div class="vita-flip-inner">
                      <div class="vita-face vita-front" style="--card-color:${card.color};">
                        <span class="vita-badge ${card.isRequired ? "is-required" : ""}">${card.badge}</span>
                        <div class="vita-icon">${Art.renderSmallIcon(card.icon, card.color)}</div>
                        <div class="vita-card-title">${card.title}</div>
                        <div class="vita-tap-label">Chạm để lật ↻</div>
                      </div>
                      <div class="vita-face vita-back" style="--card-color:${card.color};">
                        <div class="vita-back-head">${card.title} (${card.badge})</div>
                        <div class="vita-limit">${card.limit}</div>
                        <p class="vita-detail">${card.detail}</p>
                      </div>
                    </div>
                  </button>`
                )
                .join("")}
            </div>
            <div class="vita-copay-bar">
              <span>Lựa chọn đồng chi trả nội trú:</span>
              <span class="copay-chip">0% Đồng chi trả</span>
              <span class="copay-chip">20% Đồng chi trả</span>
            </div>
            <p class="vita-footnote">${station.vitaFootnote}</p>
          </div>

          <div id="vita-question-view" class="hidden">
            <p class="station-question">${station.question}</p>
            <div class="options-stack">
              ${station.options.map((opt) => renderOptionButton(opt)).join("")}
            </div>
          </div>
        `;

        const giftBtn = document.getElementById("btn-open-vita-gift");
        const closedView = document.getElementById("gift-closed-view");
        const cardsView = document.getElementById("gift-cards-view");
        const qView = document.getElementById("vita-question-view");
        const counter = document.getElementById("vita-flipped-count");
        const flippedSet = new Set();

        giftBtn.addEventListener("click", () => {
          if (window.SoundFX) window.SoundFX.giftOpen();
          closedView.classList.add("hidden");
          cardsView.classList.remove("hidden");
        });

        box.querySelectorAll(".vita-flip-card").forEach((cardBtn) => {
          cardBtn.addEventListener("click", () => {
            if (window.SoundFX) window.SoundFX.flipCard();
            const isFlipped = cardBtn.classList.toggle("is-flipped");
            cardBtn.setAttribute("aria-pressed", String(isFlipped));
            flippedSet.add(cardBtn.getAttribute("data-id"));
            counter.textContent = String(flippedSet.size);
            if (flippedSet.size >= 4 && qView.classList.contains("hidden")) {
              qView.classList.remove("hidden");
              bindStandardOptions();
              setTimeout(() => {
                qView.scrollIntoView({ behavior: "smooth", block: "nearest" });
              }, 160);
            }
          });
        });
        break;
      }

      case "magnifier_doc": {
        box.innerHTML = `
          ${buildStationHeader(station)}
          <div class="station-intro-row">
            <div class="station-mini-geni">${Art.renderGeni("guide", 92)}</div>
            <p class="station-lead">${station.lead}</p>
          </div>
          <div class="mini-hint">Chạm kính lúp vào 3 điểm sáng trên trang hợp đồng (<span id="hotspot-count">0</span>/3):</div>
          <div class="doc-stage">
            <div class="doc-sheet">
              <div class="doc-title">TÀI LIỆU QUY TẮC &amp; ĐIỀU KHOẢN</div>
              <div class="doc-lines"></div>
              ${station.hotspots
                .map(
                  (h) => `
                  <button type="button" class="doc-hotspot" data-id="${h.id}" style="left:${h.x}%; top:${h.y}%;">
                    <span class="hotspot-num">${h.number}</span>
                    <span class="hotspot-label">${h.title}</span>
                  </button>`
                )
                .join("")}
            </div>
            <div id="hotspot-detail" class="hotspot-detail">
              ${Art.renderSmallIcon("search", "#476486")} Chạm một điểm sáng để soi rõ điều khoản.
            </div>
          </div>
          <div id="doc-question-view" class="hidden">
            <p class="station-question">${station.question}</p>
            <div class="options-stack">
              ${station.options.map((opt) => renderOptionButton(opt)).join("")}
            </div>
          </div>
        `;
        const seen = new Set();
        const detail = document.getElementById("hotspot-detail");
        const countEl = document.getElementById("hotspot-count");
        const qView = document.getElementById("doc-question-view");

        box.querySelectorAll(".doc-hotspot").forEach((btn) => {
          btn.addEventListener("click", () => {
            const h = station.hotspots.find((item) => item.id === btn.getAttribute("data-id"));
            if (!h) return;
            if (window.SoundFX) window.SoundFX.magnifierPing();
            btn.classList.add("is-inspected");
            seen.add(h.id);
            countEl.textContent = String(seen.size);
            detail.innerHTML = `<strong>${h.number}. ${h.title}:</strong> ${h.summary}`;
            if (seen.size >= 3 && qView.classList.contains("hidden")) {
              qView.classList.remove("hidden");
              bindStandardOptions();
            }
          });
        });
        break;
      }

      case "brush_strokes": {
        box.innerHTML = `
          ${buildStationHeader(station)}
          <div class="station-intro-row">
            <div class="station-mini-geni">${Art.renderGeni("wave", 92)}</div>
            <p class="station-lead">${station.lead}</p>
          </div>
          <p class="station-question">${station.question}</p>
          <div class="mini-hint">Chọn 1 trong 3 cây cọ tím để tô nét vẽ cuối cùng:</div>
          <div class="brushes-grid">
            ${station.options
              .map(
                (opt) => `
                <button type="button" class="brush-choice brush-card" data-key="${opt.key}" style="--brush-col:${opt.color};">
                  <div class="brush-stroke-art">${Art.renderBrushStrokeSVG(opt.color)}</div>
                  <div class="brush-meta">
                    <span class="option-badge" style="background:${opt.color};">${opt.key}</span>
                    <span class="brush-card-label">${opt.shortLabel}</span>
                  </div>
                  <span class="brush-card-desc">${opt.label}</span>
                </button>`
              )
              .join("")}
          </div>
          <div id="brush-sweep-banner" class="brush-sweep-banner hidden"></div>
        `;
        const sweep = document.getElementById("brush-sweep-banner");
        box.querySelectorAll(".brush-choice").forEach((el) => {
          el.addEventListener("click", () => {
            const opt = station.options.find((o) => o.key === el.getAttribute("data-key"));
            if (!opt) return;
            if (window.SoundFX) window.SoundFX.brush();
            sweep.style.background = `linear-gradient(90deg, transparent, ${opt.color}, transparent)`;
            sweep.classList.remove("hidden");
            sweep.classList.add("sweeping");
            setTimeout(() => showFeedbackStep(opt), 540);
          });
        });
        break;
      }
    }

    box.scrollTop = 0;
  }

  window.StationModals = {
    openStationModal,
  };
})();

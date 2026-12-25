/**
 * Controller chính điều phối toàn bộ 8 Scene của game "Tô Màu Ngày Mai".
 * Đã tích hợp:
 * - Logo Generali, bức tranh 8 gam màu thật & mascot Geni có animation
 * - Giao diện theo prototype (giấy ô ly kem ấm, giá vẽ, hộp màu của Geni, thanh 8 trạm)
 * - Popup mascot Geni chúc mừng sau mỗi trạm với 5 câu khen:
 *   "Tuyệt vời!", "Làm tốt lắm!", "Quá đỉnh!", "Xuất sắc!", "Tuyệt cú mèo!"
 */
(function () {
  const Data = window.GAME_DATA;
  const Config = window.APP_CONFIG;
  const Art = window.SVGArt;
  const State = window.GameState;

  let phaserGame = null;
  let toastTimer = null;
  let praiseCallback = null;
  let praiseAutoTimer = null;

  const screens = {
    intro: () => document.getElementById("scene-intro"),
    tutorial: () => document.getElementById("scene-tutorial"),
    finalChoice: () => document.getElementById("scene-final-choice"),
    reveal: () => document.getElementById("scene-reveal"),
    result: () => document.getElementById("scene-result"),
  };

  function showToast(message) {
    const el = document.getElementById("toast");
    el.textContent = message;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function hideAllScreens() {
    Object.values(screens).forEach((fn) => fn().classList.add("hidden"));
    document.getElementById("runner-hud").classList.add("hidden");
    document.getElementById("runner-controls").classList.add("hidden");
    document.getElementById("pause-overlay").classList.add("hidden");
    document.getElementById("modal-overlay").classList.add("hidden");
    document.getElementById("praise-overlay").classList.add("hidden");
    document.getElementById("phaser-fallback").classList.add("hidden");
    if (window.RunnerBridge && window.RunnerBridge.hideGeni) window.RunnerBridge.hideGeni();
    clearTimeout(praiseAutoTimer);
  }

  function syncMuteButtons() {
    const muted = window.SoundFX.isMuted();
    const icon = Art.renderSmallIcon(muted ? "soundOff" : "soundOn");
    const mainMute = document.getElementById("btn-mute");
    if (mainMute) {
      mainMute.innerHTML = icon;
      mainMute.classList.toggle("is-bgm-on", !muted);
    }
    document.querySelectorAll(".js-mute-toggle").forEach((btn) => {
      if (btn.classList.contains("bgm-pill")) {
        btn.innerHTML = muted
          ? `<span>🔇</span><span>Nhạc nền: TẮT</span>`
          : `<span class="bgm-note">♪</span><span>Nhạc nền: BẬT</span>`;
        btn.classList.toggle("is-muted", muted);
      } else {
        btn.innerHTML = icon;
      }
    });
  }

  function updateStarCounters() {
    // Chế độ thu thập sao đã được tắt theo thiết kế hiện tại.
  }

  function updateBagHUD() {
    const s = State.data;
    const bagCount = document.getElementById("bag-count");
    const bagSlots = document.getElementById("bag-slots");
    const bagHud = document.getElementById("bag-hud");
    if (bagCount) bagCount.textContent = `[${s.gameProgress}/8]`;

    if (bagSlots) {
      bagSlots.innerHTML = Data.stations
        .map((st, idx) => {
          const color = s.unlockedColors[idx];
          const filled = Boolean(color);
          return `<span class="bag-slot ${filled ? "is-filled" : ""}" data-slot="${st.id}" style="${filled ? `background:${color};` : ""}" title="${filled ? `${st.colorName} – ${st.elementName}` : `Trạm ${st.code}: Chưa mở khóa`}">${filled ? Art.renderElementIcon(st.elementId, color, 16) : `<span class="slot-num">${st.id}</span>`}</span>`;
        })
        .join("");
    }

    if (bagHud) {
      bagHud.classList.toggle("bag-glow", s.gameProgress >= 8);
    }

    const label = document.getElementById("hud-station-label");
    if (label) {
      const num = String(Math.min(8, Math.max(1, s.currentStation))).padStart(2, "0");
      label.textContent = `HÀNH TRÌNH: TRẠM ${num}/08`;
    }

    const dots = document.getElementById("hud-station-dots");
    if (dots) {
      dots.innerHTML = Data.stations
        .map((st, idx) => {
          const color = s.unlockedColors[idx];
          const isCur = st.id === s.currentStation && !color;
          const style = color
            ? `background:${color};color:#FFFFFF;box-shadow:0 2px 6px rgba(154,50,40,0.22);`
            : isCur
              ? `background:${st.gateColor};color:#FFFFFF;`
              : "";
          return `<span class="station-dot ${isCur ? "is-current" : ""} ${color ? "is-filled" : ""}" style="${style}">${st.id}</span>`;
        })
        .join("");
    }

    updateStarCounters();
  }
  window.updateBagHUD = updateBagHUD;

  // Popup Mascot Geni chúc mừng mỗi khi người chơi vượt qua 1 trạm
  function spawnPraiseConfetti() {
    const container = document.getElementById("praise-confetti");
    if (!container) return;
    const colors = ["#E5A52F", "#6CA8BE", "#7CA96C", "#E58D51", "#C76069", "#D0809B", "#927DB7", "#C9332B"];
    container.innerHTML = Array.from({ length: 28 })
      .map((_, i) => {
        const left = Math.round(Math.random() * 100);
        const delay = (Math.random() * 0.4).toFixed(2);
        const dur = (1.6 + Math.random() * 1.1).toFixed(2);
        const col = colors[i % colors.length];
        const shape = i % 3 === 0 ? "50%" : "3px";
        const rot = Math.round(Math.random() * 360);
        return `<i class="confetti-bit" style="left:${left}%;background:${col};border-radius:${shape};animation-delay:${delay}s;animation-duration:${dur}s;transform:rotate(${rot}deg);"></i>`;
      })
      .join("");
  }

  function closePraisePopup() {
    const overlay = document.getElementById("praise-overlay");
    if (overlay.classList.contains("hidden")) return;
    clearTimeout(praiseAutoTimer);
    overlay.classList.add("hidden");
    overlay.setAttribute("aria-hidden", "true");
    const cb = praiseCallback;
    praiseCallback = null;
    if (cb) cb();
  }

  window.showStationPraisePopup = function (station, onDone) {
    const overlay = document.getElementById("praise-overlay");
    const badge = document.getElementById("praise-badge");
    const text = document.getElementById("praise-text");
    const sub = document.getElementById("praise-sub");
    const geni = document.getElementById("praise-geni");
    const nextBtn = document.getElementById("btn-praise-next");

    const phrase = State.nextPraiseMessage();
    badge.textContent = `VƯỢT TRẠM ${station.code}/08`;
    badge.style.background = station.gateColor;
    text.textContent = phrase;
    sub.textContent = `Đã mở khóa màu ${station.colorName}!`;
    geni.innerHTML = Art.renderGeni("celebrate", 190);
    nextBtn.textContent = station.id < 8 ? `CHẠY ĐẾN TRẠM 0${station.id + 1} →` : "CHỌN GAM MÀU TƯƠNG LAI →";

    praiseCallback = onDone;
    spawnPraiseConfetti();
    overlay.classList.remove("hidden");
    overlay.setAttribute("aria-hidden", "false");

    if (window.SoundFX) window.SoundFX.praisePop();
    nextBtn.focus();
  };

  function initStaticArt() {
    ["intro-logo", "tutorial-logo", "hud-logo", "final-logo", "result-logo"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = Art.renderLogo(id === "hud-logo" ? "logo-hud" : "");
    });

    document.getElementById("intro-geni").innerHTML = Art.renderGeni("wave", 365);
    document.getElementById("tutorial-geni").innerHTML = Art.renderGeni("guide", 92);
    document.getElementById("pause-geni").innerHTML = Art.renderGeni("guide", 104);
    document.getElementById("btn-pause").innerHTML = Art.renderSmallIcon("pause");

    document.getElementById("intro-copy").textContent = Data.introCopy;
    document.getElementById("intro-footnote").textContent = Config.brandNote;
    document.getElementById("tutorial-lead").textContent = Data.tutorialGeniLead;
    document.getElementById("result-footnote").textContent = Config.brandNote;
    document.getElementById("cta-primary").href = Config.productUrl;

    // Render 4 bước hướng dẫn ở Scene 02
    const stepsGrid = document.getElementById("tutorial-steps-grid");
    stepsGrid.innerHTML = Data.tutorialSteps
      .map(
        (st) => `
        <div class="tutorial-step-item">
          <span class="step-icon-badge">${Art.renderSmallIcon(st.icon)}</span>
          <div>
            <div class="step-title">${st.step}. ${st.title}</div>
            <div class="step-text">${st.text}</div>
          </div>
        </div>`
      )
      .join("");

    // Render bảng chú thích 8 màu ở dưới tranh hướng dẫn (giống prototype 23.jpg)
    const legend = document.getElementById("tutorial-color-legend");
    if (legend) {
      legend.innerHTML = Data.stations
        .map(
          (st) => `
          <div class="legend-chip" style="--chip-color:${st.gateColor};">
            <span class="legend-num" style="background:${st.gateColor};">${st.id}</span>
            <span class="legend-name">${st.colorName}</span>
          </div>`
        )
        .join("");
    }

    // Vẽ tranh phác thảo 8 vùng ở Scene 02
    const lineArtCanvas = document.getElementById("lineart-preview-canvas");
    window.CanvasComposer.drawLineArtPreview(lineArtCanvas);

    syncMuteButtons();
    updateBagHUD();
  }

  function initPhaser() {
    if (window.NativeRunner && window.NativeRunner.init) {
      window.NativeRunner.init();
    }
  }

  function goToIntro() {
    hideAllScreens();
    State.setScene("intro");
    if (window.SoundFX) window.SoundFX.setBGMMode("calm");
    screens.intro().classList.remove("hidden");

    const resumeBtn = document.getElementById("btn-resume-game");
    if (State.hasSavedProgress() && State.data.gameProgress > 0) {
      resumeBtn.classList.remove("hidden");
      resumeBtn.textContent =
        State.data.gameProgress >= 8
          ? "XEM TIẾP NGÃ BA & KẾT QUẢ"
          : `TIẾP TỤC TỪ TRẠM 0${State.data.currentStation}`;
    } else {
      resumeBtn.classList.add("hidden");
    }
  }

  function goToTutorial() {
    hideAllScreens();
    State.setScene("tutorial");
    screens.tutorial().classList.remove("hidden");
    const lineArtCanvas = document.getElementById("lineart-preview-canvas");
    window.CanvasComposer.drawLineArtPreview(lineArtCanvas);
  }

  function startStationRunner(stationId) {
    hideAllScreens();
    const clampedId = Math.min(8, Math.max(1, stationId));
    State.data.currentStation = clampedId;
    State.setScene("runner");
    if (window.SoundFX) window.SoundFX.stationEnter(clampedId);
    if (window.SoundFX) window.SoundFX.setBGMMode("run");
    updateBagHUD();

    document.getElementById("runner-hud").classList.remove("hidden");
    document.getElementById("runner-controls").classList.remove("hidden");

    const station = Data.stations[clampedId - 1];
    if (window.RunnerBridge) {
      window.RunnerBridge.startStationSegment(station);
    } else {
      document.getElementById("phaser-fallback").classList.remove("hidden");
      document.getElementById("btn-fallback-next-station").onclick = () => {
        document.getElementById("phaser-fallback").classList.add("hidden");
        window.onStationGateReached(station);
      };
    }
  }

  window.onStationGateReached = function (station) {
    if (window.RunnerBridge) window.RunnerBridge.pause();
    if (window.SoundFX) window.SoundFX.setBGMMode("calm");
    document.getElementById("runner-controls").classList.add("hidden");
    State.setScene("checkpoint");

    window.StationModals.openStationModal(station, () => {
      if (station.id < 8) {
        startStationRunner(station.id + 1);
      } else {
        goToFinalChoice();
      }
    });
  };

  function renderFinalEasel() {
    const canvas = document.getElementById("final-easel-canvas");
    if (!canvas) return;
    const draw = () => {
      window.CanvasComposer.drawCompletedPainting(canvas.getContext("2d"), canvas.width, canvas.height, State.data, {
        overlayAlpha: 0.75,
        showBadge: false,
      });
    };
    window.CanvasComposer.onPaintingReady(draw);

    const tray = document.getElementById("final-palette-tray");
    if (tray) {
      tray.innerHTML = Data.stations
        .map((st, idx) => {
          const hex = State.data.unlockedColors[idx] || st.gateColor;
          return `<span class="palette-dot" style="background:${hex};" title="${st.colorName}"></span>`;
        })
        .join("") + `<span class="palette-tray-text">${State.data.gameProgress}/8 gam màu đã thu thập</span>`;
    }
  }

  function goToFinalChoice() {
    hideAllScreens();
    State.setScene("finalChoice");
    updateBagHUD();
    if (window.RunnerBridge) window.RunnerBridge.pause();

    screens.finalChoice().classList.remove("hidden");
    document.getElementById("final-lead").textContent = Data.finalChoice.lead;
    document.getElementById("final-question").textContent = Data.finalChoice.question;
    document.getElementById("final-geni-hero").innerHTML = Art.renderGeni("wave", 170);

    renderFinalEasel();

    const gatesGrid = document.getElementById("final-gates-grid");
    const feedbackBox = document.getElementById("final-feedback-box");
    const feedbackText = document.getElementById("final-feedback-text");
    document.getElementById("final-geni-avatar").innerHTML = Art.renderGeni("cheer", 86);
    feedbackBox.classList.add("hidden");

    gatesGrid.innerHTML = Data.finalChoice.gates
      .map(
        (g) => `
        <button type="button" class="gate-card-row" data-gate="${g.id}" style="--gate-accent:${g.accentColor};--gate-soft:${g.accentSoft};">
          <div class="gate-row-icon">${Art.renderFutureGateSVG(g.id)}</div>
          <div class="gate-row-text">
            <div class="gate-title">${g.key}. ${g.subtitle}</div>
            <p class="gate-desc">${g.description}</p>
          </div>
        </button>`
      )
      .join("");

    gatesGrid.querySelectorAll(".gate-card-row").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gateId = btn.getAttribute("data-gate");
        const gate = Data.finalChoice.gates.find((g) => g.id === gateId);
        if (!gate) return;
        if (window.SoundFX) window.SoundFX.praisePop();
        State.setFutureDirection(gate);
        renderFinalEasel();

        gatesGrid.querySelectorAll(".gate-card-row").forEach((c) => c.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        feedbackText.textContent = `"${gate.feedback}"`;
        feedbackBox.classList.remove("hidden");
        feedbackBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });
  }

  function goToReveal() {
    hideAllScreens();
    State.setScene("reveal");
    screens.reveal().classList.remove("hidden");

    const stepPill = document.getElementById("reveal-step-pill");
    const caption = document.getElementById("reveal-caption");
    const fill = document.getElementById("reveal-progress-fill");
    const btnResult = document.getElementById("btn-go-result");
    const btnSkip = document.getElementById("btn-skip-reveal");
    const canvas = document.getElementById("reveal-canvas");

    btnResult.classList.add("hidden");
    btnSkip.classList.remove("hidden");

    const stepMessages = {
      1: "Hộp màu hoàn tất 8/8 – cả 8 sắc màu đang tỏa sáng!",
      2: "“Mỗi lựa chọn của bạn đều mang một sắc màu riêng. Khi kết hợp lại, chúng sẽ tạo nên điều gì?”",
      3: "Bức Tranh Ngày Mai đang mở ra trước mắt bạn...",
      4: "Cọ vẽ của Geni đang tô lần lượt 8 chi tiết theo đúng sắc độ bạn đã chọn!",
      5: "Từng gam màu hòa quyện vào bức tranh cuộc sống...",
      6: "Lớp khung màu nhấn từ Ngã ba tương lai nhẹ nhàng hoàn thiện viền tranh!",
      7: "Bức Tranh Sống Như Ý của bạn đã hoàn thiện!",
    };

    window.CanvasComposer.playRevealAnimation(
      canvas,
      State.data,
      (step) => {
        stepPill.textContent = `BƯỚC ${step}/7`;
        caption.textContent = stepMessages[step] || "";
        fill.style.width = `${Math.round((step / 7) * 100)}%`;
      },
      () => {
        btnResult.classList.remove("hidden");
        btnSkip.classList.add("hidden");
      }
    );

    btnSkip.onclick = () => {
      window.CanvasComposer.onPaintingReady(() => {
        window.CanvasComposer.drawCompletedPainting(canvas.getContext("2d"), canvas.width, canvas.height, State.data, {
          overlayAlpha: 1,
          showBadge: true,
        });
      });
      stepPill.textContent = "BƯỚC 7/7";
      caption.textContent = stepMessages[7];
      fill.style.width = "100%";
      btnResult.classList.remove("hidden");
      btnSkip.classList.add("hidden");
    };
  }

  function renderResultVisuals() {
    const gate =
      Data.finalChoice.gates.find((g) => g.id === State.data.futureDirection) ||
      Data.finalChoice.gates[2];

    const resultCanvas = document.getElementById("result-canvas");
    window.CanvasComposer.onPaintingReady(() => {
      window.CanvasComposer.drawCompletedPainting(
        resultCanvas.getContext("2d"),
        resultCanvas.width,
        resultCanvas.height,
        State.data,
        { overlayAlpha: 1, showBadge: true }
      );
    });

    document.getElementById("flip-gate-art").innerHTML = Art.renderFutureGateSVG(gate.id);
    document.getElementById("flip-front-title").textContent = gate.subtitle;
    document.getElementById("flip-back-message").textContent = `"${State.data.resultMessage || gate.flipMessage}"`;
    document.getElementById("flip-tagline").textContent = Data.resultCopy.tagline;

    const frameSwitch = document.getElementById("result-frame-switch");
    if (frameSwitch) {
      frameSwitch.innerHTML = Data.finalChoice.gates
        .map(
          (g) => `
          <button type="button" class="frame-switch-btn ${g.id === gate.id ? "is-active" : ""}" data-gate="${g.id}" style="--sw-color:${g.accentColor};">
            <span class="sw-dot" style="background:${g.accentColor};"></span>
            <span>${g.key}. ${g.id === "green" ? "Sắc xanh" : g.id === "red" ? "Sắc đỏ" : "Cân bằng"}</span>
          </button>`
        )
        .join("");

      frameSwitch.querySelectorAll(".frame-switch-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetGate = Data.finalChoice.gates.find((g) => g.id === btn.getAttribute("data-gate"));
          if (!targetGate) return;
          if (window.SoundFX) window.SoundFX.click();
          State.setFutureDirection(targetGate);
          renderResultVisuals();
        });
      });
    }
  }

  function goToResult() {
    hideAllScreens();
    State.setScene("result");
    updateStarCounters();
    screens.result().classList.remove("hidden");

    document.getElementById("result-progress-badge").textContent = `ĐÃ MỞ KHÓA ${State.data.gameProgress}/8 GAM MÀU`;
    document.getElementById("result-main-title").textContent = Data.resultCopy.subTitle;
    document.getElementById("result-lead-copy").textContent = Data.resultCopy.leadParagraph;
    document.getElementById("result-closing-copy").textContent = Data.resultCopy.closingParagraph;
    document.getElementById("result-geni").innerHTML = Art.renderGeni("cheer", 180);

    const swatches = document.getElementById("result-swatches");
    swatches.innerHTML = Data.stations
      .map((st, idx) => {
        const hex = State.data.unlockedColors[idx] || st.gateColor;
        return `<span class="result-swatch-item" style="background:${hex};" title="${st.colorName} (${hex})"></span>`;
      })
      .join("");

    renderResultVisuals();

    const flipBtn = document.getElementById("result-flip-card");
    flipBtn.classList.remove("is-flipped");
    flipBtn.setAttribute("aria-pressed", "false");
  }

  function bindUIEvents() {
    // Tự động mở khóa & phát nhạc nền ngay khi người chơi có tương tác đầu tiên
    const unlockOnce = () => {
      if (window.SoundFX && !window.SoundFX.isMuted()) {
        window.SoundFX.unlock();
      }
      syncMuteButtons();
      window.removeEventListener("pointerdown", unlockOnce);
      window.removeEventListener("keydown", unlockOnce);
    };
    window.addEventListener("pointerdown", unlockOnce, { passive: true });
    window.addEventListener("keydown", unlockOnce, { passive: true });

    document.getElementById("btn-mute").addEventListener("click", () => {
      window.SoundFX.toggleMute();
      syncMuteButtons();
    });
    document.querySelectorAll(".js-mute-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.toggleMute();
        syncMuteButtons();
      });
    });

    document.getElementById("btn-praise-next").addEventListener("click", () => {
      if (window.SoundFX) window.SoundFX.click();
      closePraisePopup();
    });

    // Scene 01
    document.getElementById("btn-start-game").addEventListener("click", () => {
      window.SoundFX.unlock();
      window.SoundFX.click();
      State.reset();
      updateBagHUD();
      goToTutorial();
    });

    document.getElementById("btn-intro-help").addEventListener("click", () => {
      window.SoundFX.unlock();
      window.SoundFX.click();
      goToTutorial();
    });

    document.getElementById("btn-resume-game").addEventListener("click", () => {
      window.SoundFX.unlock();
      window.SoundFX.click();
      if (State.data.gameProgress >= 8) {
        if (State.data.futureDirection) goToResult();
        else goToFinalChoice();
      } else {
        startStationRunner(State.data.currentStation);
      }
    });

    // Scene 02
    document.getElementById("btn-launch-runner").addEventListener("click", () => {
      window.SoundFX.unlock();
      window.SoundFX.click();
      startStationRunner(1);
    });

    // Scene 03 Runner controls
    const jumpBtn = document.getElementById("btn-jump");
    jumpBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (window.RunnerBridge) window.RunnerBridge.jump();
    });

    document.getElementById("btn-pause").addEventListener("click", () => {
      window.SoundFX.click();
      if (window.RunnerBridge) window.RunnerBridge.pause();
      document.getElementById("pause-overlay").classList.remove("hidden");
      document.getElementById("pause-overlay").setAttribute("aria-hidden", "false");
    });

    document.getElementById("btn-resume-pause").addEventListener("click", () => {
      window.SoundFX.click();
      document.getElementById("pause-overlay").classList.add("hidden");
      document.getElementById("pause-overlay").setAttribute("aria-hidden", "true");
      if (window.RunnerBridge) window.RunnerBridge.resume();
    });

    document.getElementById("btn-restart-from-pause").addEventListener("click", () => {
      window.SoundFX.click();
      State.reset();
      updateBagHUD();
      goToTutorial();
    });

    // Scene 06 → 07 → 08
    document.getElementById("btn-go-reveal").addEventListener("click", () => {
      window.SoundFX.click();
      goToReveal();
    });

    document.getElementById("btn-go-result").addEventListener("click", () => {
      window.SoundFX.click();
      goToResult();
    });

    // Flip Card 3D ở Scene 08
    document.getElementById("result-flip-card").addEventListener("click", function () {
      window.SoundFX.flipCard();
      const flipped = this.classList.toggle("is-flipped");
      this.setAttribute("aria-pressed", String(flipped));
    });

    // CTA Tải PNG thật từ Canvas
    document.getElementById("cta-download").addEventListener("click", () => {
      window.SoundFX.click();
      const res = window.CanvasComposer.exportPaintingPNG(State.data);
      if (res) {
        showToast("Đã tải Bức Tranh Sống Như Ý (PNG)!");
      } else {
        showToast("Trình duyệt đang chặn xuất ảnh từ file:// — hãy mở game qua HTTP server (localhost) để tải PNG!");
      }
    });

    // CTA Chia sẻ hành trình
    document.getElementById("cta-share").addEventListener("click", async () => {
      window.SoundFX.click();
      const shareText = `Mình vừa hoàn thành "Tô Màu Ngày Mai" cùng Geni và mở khóa đủ 8 gam màu! ${Config.tagline}`;
      const shareUrl = window.location.href;
      try {
        if (navigator.share) {
          await navigator.share({
            title: Config.gameTitle,
            text: shareText,
            url: shareUrl,
          });
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
          showToast("Đã sao chép lời nhắn & liên kết chia sẻ!");
        } else {
          showToast("Hãy sao chép đường dẫn trình duyệt để chia sẻ nhé!");
        }
      } catch (err) {
        // Người dùng đóng hộp thoại chia sẻ
      }
    });

    // Chơi lại từ Scene 08
    document.getElementById("btn-play-again").addEventListener("click", () => {
      window.SoundFX.click();
      State.reset();
      updateBagHUD();
      goToIntro();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initStaticArt();
    initPhaser();
    bindUIEvents();
    goToIntro();
  });
})();

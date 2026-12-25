/**
 * Quản lý trạng thái game (gameState) và đồng bộ thời gian thực với localStorage.
 */
(function () {
  const STORAGE_KEY = window.APP_CONFIG.storageKey;

  function createInitialState() {
    return {
      currentScene: "intro", // intro | tutorial | runner | checkpoint | finalChoice | reveal | result
      currentStation: 1, // 1..8
      selectedAnswers: [], // ['A', 'B', ...]
      unlockedColors: [], // ['#E5A52F', ...]
      unlockedElements: [], // ['sun_road', ...]
      futureDirection: null, // 'green' | 'red' | 'balanced'
      gameProgress: 0, // 0..8
      resultMessage: "",
      stars: 0,
      lastPraiseIndex: -1,
      muted: false,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      return Object.assign(createInitialState(), parsed);
    } catch (err) {
      return createInitialState();
    }
  }

  const state = loadState();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Bỏ qua nếu trình duyệt chặn localStorage (chế độ riêng tư nghiêm ngặt).
    }
  }

  function reset() {
    const keepMuted = state.muted;
    const fresh = createInitialState();
    fresh.muted = keepMuted;
    Object.keys(state).forEach((k) => {
      state[k] = fresh[k];
    });
    save();
  }

  function recordStationAnswer(station, option) {
    const idx = station.id - 1;
    state.selectedAnswers[idx] = option.key;
    state.unlockedColors[idx] = option.color;
    state.unlockedElements[idx] = station.elementId;
    state.gameProgress = state.unlockedElements.filter(Boolean).length;
    if (station.id < 8) {
      state.currentStation = station.id + 1;
    } else {
      state.currentStation = 8;
    }
    save();
  }

  function setFutureDirection(gate) {
    state.futureDirection = gate.id;
    state.resultMessage = gate.flipMessage;
    save();
  }

  function setScene(sceneName) {
    state.currentScene = sceneName;
    save();
  }

  function hasSavedProgress() {
    return (
      state.gameProgress > 0 ||
      state.currentScene === "runner" ||
      state.currentScene === "finalChoice" ||
      state.currentScene === "result"
    );
  }

  function addStars(amount) {
    state.stars = Math.max(0, (state.stars || 0) + (amount || 0));
    save();
  }

  function nextPraiseMessage() {
    const list = (window.APP_CONFIG && window.APP_CONFIG.praiseMessages) || [
      "Tuyệt vời!",
      "Làm tốt lắm!",
      "Quá đỉnh!",
      "Xuất sắc!",
      "Tuyệt cú mèo!",
    ];
    if (!list.length) return "Tuyệt vời!";
    let idx = Math.floor(Math.random() * list.length);
    if (list.length > 1 && idx === state.lastPraiseIndex) {
      idx = (idx + 1) % list.length;
    }
    state.lastPraiseIndex = idx;
    save();
    return list[idx];
  }

  window.GameState = {
    data: state,
    save,
    reset,
    recordStationAnswer,
    setFutureDirection,
    setScene,
    addStars,
    nextPraiseMessage,
    hasSavedProgress,
  };
})();

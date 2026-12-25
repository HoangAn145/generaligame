/**
 * Cấu hình trung tâm cho game "Tô Màu Ngày Mai" (Generali – VITA Sức Khỏe Như Ý).
 * Đã tích hợp logo Generali chính thức, bức tranh 8 gam màu và bộ mascot Geni có animation.
 */
window.APP_CONFIG = {
  gameTitle: "TÔ MÀU NGÀY MAI",
  bigIdea: "Vững vàng điểm tựa – Vẽ đời như ý.",
  tagline: "Chăm mình hôm nay, tô sắc ngày mai.",
  brandNote: "Sản phẩm học tập – Dự án truyền thông Generali",

  // TODO: Xác minh URL trang sản phẩm thực tế trước khi phát hành chính thức.
  productUrl: "https://generali.vn/san-pham/bao-hiem-suc-khoe-ca-nhan-2026",

  // URL tài liệu pháp lý chính thức bắt buộc hiển thị tại Trạm 07.
  termsUrl:
    "https://generali.vn/page/thu-vien-thong-tin/tai-lieu-bieu-mau/quy-tac-va-dieu-khoan-vita-suc-khoe-nhu-y",

  // Logo Generali chính thức do người dùng cung cấp
  logoUrl: "assets/logo-generali.png",
  logoPlaceholderText: "GENERALI",

  // Bộ tài nguyên hình ảnh chính thức (mascot Geni, bức tranh line-art 8 màu, nền màn hình chào)
  customAssets: {
    geniMascotUrl: "assets/sprites_v3/hit-4.png",
    geniRun1Url: "assets/sprites_v3/run-1.png",
    geniRun2Url: "assets/sprites_v3/run-2.png",
    geniJumpUrl: "assets/sprites_v3/jump-3.png",
    geniStumbleUrl: "assets/sprites_v3/hit-1.png",
    lineArtBaseUrl: "assets/painting-lineart.jpg",
    introBgUrl: "assets/bg-intro-meadow.jpg",
    elementOverrides: {},
  },

  // 5 câu khen ngợi của mascot Geni mỗi khi người chơi vượt qua 1 trạm
  praiseMessages: [
    "Tuyệt vời!",
    "Làm tốt lắm!",
    "Quá đỉnh!",
    "Xuất sắc!",
    "Tuyệt cú mèo!",
  ],

  // Thời lượng mỗi phân đoạn chạy runner (mili-giây) và tốc độ cơ bản
  runner: {
    segmentDurationMin: 8800,
    segmentDurationMax: 10800,
    baseSpeed: 290,
    stumbleSlowFactor: 0.45,
    stumbleDurationMs: 800,
    jumpVelocity: -720,
    gravity: 1480,
  },

  storageKey: "to_mau_ngay_mai_state_v1",
};

/**
 * BootScene của Phaser 3 — đăng ký toàn bộ texture đồ họa vẽ tay
 * trước khi khởi chạy RunnerScene (nhân vật Geni thật dùng DOM sprite sắc nét
 * trong RunnerScene để tránh lỗi CORS khi mở trực tiếp từ file://).
 */
(function () {
  class BootScene extends Phaser.Scene {
    constructor() {
      super({ key: "BootScene" });
    }

    create() {
      window.RunnerAssets.registerAll(this);
      this.scene.start("RunnerScene");
    }
  }

  window.BootScene = BootScene;
})();

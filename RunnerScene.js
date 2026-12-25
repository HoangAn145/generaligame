/**
 * RunnerScene (Scene 03) — Thế giới làng ven sông vẽ tay theo phong cách cartoon Spiritfarer:
 * - Bầu trời ngọc pastel dịu nhẹ, núi đồi sương mờ, cụm cây tán tròn viền nâu sepia #4B3A32
 * - Nhà gỗ khung chéo châu Âu (half-timbered), sạp chợ mái đỏ treo đèn lồng dây, giàn dây leo quả đỏ
 * - Tường đá cuội, hàng rào gỗ có ô trám, mặt nước phản chiếu lấp lánh cùng thuyền gỗ cong bồng bềnh
 * - Nhân vật Geni thật đồng bộ 60fps bằng DOM sprite sắc nét (chạy mượt cả trên file:// lẫn HTTP server!)
 * - Triết lý NO GAME OVER: vấp nhẹ chỉ chậm 0.8s rồi chạy tiếp vui vẻ.
 */
(function () {
  const INK = 0x4b3a32;

  const THEME_PALETTES = {
    morning: {
      skyTop: 0x8be2e6,
      skyMid: 0xc9f2f0,
      skyBot: 0xfff8e6,
      hillFar: 0x7ac7b8,
      hillNear: 0x88c29e,
      treeLight: 0x9acaa3,
      treeDark: 0x73a885,
      wallCream: 0xfbf6eb,
      wallPink: 0xf7e6e8,
      wallYellow: 0xfaf0cb,
      roofRed: 0xc75c4f,
      roofSlate: 0x9e8c86,
      timber: 0x6f4a43,
      stoneBase: 0x9ab2b7,
      stoneAlt: 0xb1c7cc,
      waterTop: 0x93cfd8,
      waterBot: 0x6eaec0,
      boatBody: 0xe9cfaf,
      boatAlt: 0xe8a890,
      sunColor: 0xfff1a8,
      lanternGlow: 0xffe07d,
      isRain: false,
      isFog: false,
    },
    morning_busy: {
      skyTop: 0x68d4cf,
      skyMid: 0xb2e9e2,
      skyBot: 0xf7f5df,
      hillFar: 0x6bbcb2,
      hillNear: 0x7cb593,
      treeLight: 0x94c99b,
      treeDark: 0x6aa37a,
      wallCream: 0xfaf4e8,
      wallPink: 0xf2e2df,
      wallYellow: 0xf7ebc0,
      roofRed: 0xd03b31,
      roofSlate: 0x8599a1,
      timber: 0x62433b,
      stoneBase: 0x92aab0,
      stoneAlt: 0xaabfc4,
      waterTop: 0x83c7d1,
      waterBot: 0x5ea1b2,
      boatBody: 0xe5c9a8,
      boatAlt: 0xd9a18e,
      sunColor: 0xffe99a,
      lanternGlow: 0xffd966,
      isRain: false,
      isFog: false,
    },
    fog: {
      skyTop: 0xa6cfd1,
      skyMid: 0xd1e2e1,
      skyBot: 0xedf0ea,
      hillFar: 0x9cb9b6,
      hillNear: 0x8ead9d,
      treeLight: 0x98b5a3,
      treeDark: 0x7b9687,
      wallCream: 0xedeae2,
      wallPink: 0xe7dee0,
      wallYellow: 0xeae5d3,
      roofRed: 0xa6746c,
      roofSlate: 0x7d8a8e,
      timber: 0x5f504a,
      stoneBase: 0x96a7aa,
      stoneAlt: 0xaab8ba,
      waterTop: 0xa0c2c7,
      waterBot: 0x7e9fa6,
      boatBody: 0xdccab4,
      boatAlt: 0xc9b4aa,
      sunColor: 0xf2f0dc,
      lanternGlow: 0xffe79e,
      isRain: false,
      isFog: true,
    },
    rain: {
      skyTop: 0x78aebf,
      skyMid: 0xaecfd8,
      skyBot: 0xdde9ed,
      hillFar: 0x7a9fa6,
      hillNear: 0x6e948c,
      treeLight: 0x7ea68f,
      treeDark: 0x5e8571,
      wallCream: 0xeae7e1,
      wallPink: 0xe6d8da,
      wallYellow: 0xe8e0cb,
      roofRed: 0xb85f4b,
      roofSlate: 0x6d7d88,
      timber: 0x54403a,
      stoneBase: 0x849aa1,
      stoneAlt: 0x99aeb5,
      waterTop: 0x7baab8,
      waterBot: 0x578796,
      boatBody: 0xd9bf9e,
      boatAlt: 0xcf9b86,
      sunColor: 0xdce6e8,
      lanternGlow: 0xffd263,
      isRain: true,
      isFog: false,
    },
    windy: {
      skyTop: 0x94d2d9,
      skyMid: 0xf5ddc8,
      skyBot: 0xfff2dc,
      hillFar: 0x96bfb0,
      hillNear: 0x8fb88e,
      treeLight: 0x9cc793,
      treeDark: 0x709e6d,
      wallCream: 0xfcf2e5,
      wallPink: 0xf8dce0,
      wallYellow: 0xfbe8be,
      roofRed: 0xc94a48,
      roofSlate: 0x9e8388,
      timber: 0x69423a,
      stoneBase: 0x9eb0b5,
      stoneAlt: 0xb5c6ca,
      waterTop: 0x91c4cf,
      waterBot: 0x6a9eaf,
      boatBody: 0xe8c7a3,
      boatAlt: 0xe39a8e,
      sunColor: 0xffdc8a,
      lanternGlow: 0xffd86b,
      isRain: false,
      isFog: false,
    },
    vita: {
      skyTop: 0x9ae0e0,
      skyMid: 0xffe4e4,
      skyBot: 0xfff9ec,
      hillFar: 0x9bc7bd,
      hillNear: 0x99c49e,
      treeLight: 0xa6d1a4,
      treeDark: 0x77a67b,
      wallCream: 0xfff8f2,
      wallPink: 0xfae1e6,
      wallYellow: 0xfcf0cd,
      roofRed: 0xc82b23,
      roofSlate: 0xa3858a,
      timber: 0x6e433d,
      stoneBase: 0x9eb5ba,
      stoneAlt: 0xb6cbcf,
      waterTop: 0x95d4d8,
      waterBot: 0x6eb0bd,
      boatBody: 0xebd1b2,
      boatAlt: 0xeb9eb0,
      sunColor: 0xffe594,
      lanternGlow: 0xffe17a,
      isRain: false,
      isFog: false,
    },
    library: {
      skyTop: 0x87c6d9,
      skyMid: 0xc5e4eb,
      skyBot: 0xf7f2e4,
      hillFar: 0x80afb8,
      hillNear: 0x83ab96,
      treeLight: 0x93bfa0,
      treeDark: 0x6a997a,
      wallCream: 0xf7f1e6,
      wallPink: 0xede0df,
      wallYellow: 0xf5ebd0,
      roofRed: 0x9c6158,
      roofSlate: 0x6d8499,
      timber: 0x5c463f,
      stoneBase: 0x8fa8b3,
      stoneAlt: 0xa6bcc7,
      waterTop: 0x86bfd1,
      waterBot: 0x6098ad,
      boatBody: 0xe3cab0,
      boatAlt: 0xcaa898,
      sunColor: 0xffeaa8,
      lanternGlow: 0xffe07f,
      isRain: false,
      isFog: false,
    },
    studio: {
      skyTop: 0x96cfde,
      skyMid: 0xe5d9f2,
      skyBot: 0xfff5e0,
      hillFar: 0x9fadc7,
      hillNear: 0x8cb89e,
      treeLight: 0x9acaa6,
      treeDark: 0x6fa37f,
      wallCream: 0xfbf6ef,
      wallPink: 0xf4e0eb,
      wallYellow: 0xfaf0cb,
      roofRed: 0xb84a55,
      roofSlate: 0x85789e,
      timber: 0x624347,
      stoneBase: 0x9ab0bd,
      stoneAlt: 0xb2c5d1,
      waterTop: 0x90c4d6,
      waterBot: 0x699fb5,
      boatBody: 0xe8cfb5,
      boatAlt: 0xc2a8d9,
      sunColor: 0xffe58c,
      lanternGlow: 0xffdf78,
      isRain: false,
      isFog: false,
    },
  };

  class RunnerScene extends Phaser.Scene {
    constructor() {
      super({ key: "RunnerScene" });
      this.activeSegment = false;
      this.pausedByUI = true;
      this.stumbleTimer = 0;
      this.stepSoundTimer = 0;
      this.segmentElapsed = 0;
      this.segmentDuration = 6500;
      this.currentStationObj = null;
      this.gateSpawned = false;
      this.gateReached = false;
      this.obstacles = [];
      this.stars = [];
      this.bgProps = [];
      this.lanternSpans = [];
      this.boats = [];
      this.rainDrops = [];
      this.obstacleQueue = [];
      this.starQueue = [];
      this.sparkleTimer = 0;
      this.scrollDist = 0;
      this.domSpriteEl = null;
      this.domShadowEl = null;
      this.domLayerEl = null;
      this.domSpriteFailed = false;
      this.currentPose = "run1";
      this.poseUrls = {
        run1: "assets/geni-run1.png",
        run2: "assets/geni-run2.png",
        jump: "assets/geni-jump.png",
        stumble: "assets/geni-stumble.png",
      };
    }

    initDomGeni() {
      this.domLayerEl = document.getElementById("geni-runner-layer");
      this.domSpriteEl = document.getElementById("geni-runner-sprite");
      this.domShadowEl = document.getElementById("geni-runner-shadow");
      if (this.domSpriteEl) {
        this.domSpriteEl.onerror = () => {
          this.domSpriteFailed = true;
          if (this.domLayerEl) this.domLayerEl.classList.add("hidden");
          if (this.player) this.player.setVisible(true);
        };
      }
      // Tải trước cả 4 ảnh PNG vào bộ nhớ trình duyệt để chuyển frame tức thời không giật!
      Object.values(this.poseUrls).forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }

    setGeniPose(pose) {
      this.currentPose = pose;
      if (this.domSpriteEl && !this.domSpriteFailed) {
        const url = this.poseUrls[pose] || this.poseUrls.run1;
        if (this.domSpriteEl.getAttribute("src") !== url) {
          this.domSpriteEl.setAttribute("src", url);
        }
      } else if (this.player) {
        this.player.setTexture(`geni_${pose}`);
      }
    }

    getGeniHeight() {
      return Math.round(Math.max(122, Math.min(206, this.scale.height * 0.255)));
    }

    syncDomGeni(scaleXMult, scaleYMult, rotRad) {
      if (!this.domLayerEl || !this.domSpriteEl || this.domSpriteFailed || !this.player) return;
      const show = this.activeSegment || this.domLayerVisibleForRunner;
      this.domLayerEl.classList.toggle("hidden", !show);
      if (!show) return;

      const h = this.getGeniHeight();
      const sx = scaleXMult || 1;
      const sy = scaleYMult || 1;
      const deg = ((rotRad || 0) * 180) / Math.PI;

      this.domSpriteEl.style.height = `${h}px`;
      this.domSpriteEl.style.width = "auto";
      this.domSpriteEl.style.transform = `translate(${this.player.x}px, ${this.player.y}px) translate(-50%, -100%) rotate(${deg.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;

      if (this.domShadowEl) {
        const air = Math.max(0, this.groundY - this.player.y);
        const sScale = Math.max(0.42, 1 - air / 260);
        this.domShadowEl.style.width = `${Math.round(h * 0.56)}px`;
        this.domShadowEl.style.transform = `translate(${this.player.x}px, ${this.groundY + 4}px) translate(-50%, -50%) scale(${sScale.toFixed(3)}, 1)`;
      }
    }

    computeMetrics() {
      const w = this.scale.width;
      const h = this.scale.height;
      // Bố cục Spiritfarer: bầu trời + phố làng + tường đá cuội mặt đường + mặt nước phản chiếu phía dưới
      this.waterY = Math.round(h * 0.85);
      this.groundY = Math.round(h * 0.725);
      this.wallBottomY = this.waterY;
      this.w = w;
      this.h = h;
    }

    create() {
      this.computeMetrics();
      this.initDomGeni();

      // Lớp 0: Bầu trời gradient + mặt trời dịu
      this.skyGfx = this.add.graphics().setDepth(0);
      this.sunHalo = this.add.circle(this.w * 0.44, this.h * 0.16, 78, 0xfff5c0, 0.25).setDepth(0);
      this.sunCircle = this.add.circle(this.w * 0.44, this.h * 0.16, 36, 0xfff3ad, 0.92).setDepth(0);

      // Lớp 1: Mây trắng, núi xa & rừng cây sương mờ
      this.clouds = [];
      this.cloudLayer = this.add.container(0, 0).setDepth(1);
      this.hillsGfx = this.add.graphics().setDepth(2);

      // Lớp 2: Phố làng châu Âu half-timbered + sạp chợ mái đỏ + cây cối
      this.townLayer = this.add.container(0, 0).setDepth(3);

      // Lớp 3: Cột gỗ cao treo dây đèn lồng lung linh
      this.lanternGfx = this.add.graphics().setDepth(4);
      this.lanternLayer = this.add.container(0, 0).setDepth(4);

      // Lớp 4: Hàng rào gỗ có ô trám + tường đá cuội (mặt đường chạy)
      this.fenceGfx = this.add.graphics().setDepth(5);
      this.wallGfx = this.add.graphics().setDepth(6);
      this.vineLayer = this.add.container(0, 0).setDepth(7);

      // Lớp 5: Mặt nước ven sông phản chiếu + thuyền gỗ Spiritfarer
      this.waterGfx = this.add.graphics().setDepth(8);
      this.boatLayer = this.add.container(0, 0).setDepth(9);
      this.rippleGfx = this.add.graphics().setDepth(10);

      // Màn sương (Trạm 03) & Mưa (Trạm 04)
      this.fogOverlay = this.add.rectangle(this.w / 2, this.h / 2, this.w, this.h, 0xe8f0ee, 0).setDepth(22);
      this.rainGfx = this.add.graphics().setDepth(23);

      // Nhân vật vật lý Phaser (ẩn khi DOM sprite thật đang hoạt động)
      this.player = this.physics.add
        .sprite(this.w * 0.22, this.groundY, "geni_run1")
        .setOrigin(0.5, 1)
        .setDepth(14);
      this.player.body.setGravityY(window.APP_CONFIG.runner.gravity);
      this.player.body.setSize(48, 92);
      this.player.body.setOffset(42, 34);
      if (!this.domSpriteFailed) {
        this.player.setVisible(false);
      }

      this.groundBody = this.add.rectangle(this.w / 2, this.groundY + 26, this.w * 2, 52, 0x000000, 0);
      this.physics.add.existing(this.groundBody, true);
      this.physics.add.collider(this.player, this.groundBody, () => {
        if (this.wasAirborne) {
          this.wasAirborne = false;
          this.emitPuff(this.player.x, this.groundY, 0xfff5e4, 7);
          this.squashTimer = 140;
          if (this.stumbleTimer <= 0) {
            this.setGeniPose("run1");
          }
        }
      });

      this.runAnimTimer = 0;
      this.runFrame = 1;
      this.wasAirborne = false;
      this.squashTimer = 0;
      this.jumpStretchTimer = 0;
      this.domLayerVisibleForRunner = false;

      // Điều khiển
      this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
      this.upKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP);
      this.input.on("pointerdown", () => {
        if (this.activeSegment && !this.pausedByUI) {
          this.triggerJump();
        }
      });

      // Hạt mưa
      for (let i = 0; i < 48; i++) {
        this.rainDrops.push({
          x: Math.random() * this.w,
          y: Math.random() * this.h,
          len: 12 + Math.random() * 14,
          spd: 310 + Math.random() * 160,
        });
      }

      this.scale.on("resize", () => this.handleResize());

      this.applyTheme("morning");

      window.RunnerBridge = {
        startStationSegment: (station) => this.startStationSegment(station),
        pause: () => this.setPaused(true),
        resume: () => this.setPaused(false),
        hideGeni: () => {
          this.domLayerVisibleForRunner = false;
          if (this.domLayerEl) this.domLayerEl.classList.add("hidden");
        },
        jump: () => this.triggerJump(),
        previewTheme: (theme) => this.applyTheme(theme),
      };
    }

    reducedMotion() {
      return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    handleResize() {
      this.computeMetrics();
      if (this.groundBody) {
        this.groundBody.setPosition(this.w / 2, this.groundY + 26);
        this.groundBody.setSize(this.w * 2, 52);
        this.groundBody.body.updateFromGameObject();
      }
      if (this.fogOverlay) {
        this.fogOverlay.setPosition(this.w / 2, this.h / 2);
        this.fogOverlay.setSize(this.w, this.h);
      }
      if (this.player) {
        this.player.setX(Math.round(this.w * 0.22));
        if (!this.wasAirborne) this.player.setY(this.groundY);
      }
      this.applyTheme(this.currentStationObj ? this.currentStationObj.theme : "morning");
      this.syncDomGeni(1, 1, 0);
    }

    // --- Các hàm vẽ kiến trúc Spiritfarer cartoon tinh tế ---
    drawFluffyTree(g, x, baseY, scale, pal) {
      g.fillStyle(0x9a7d6d, 1);
      g.lineStyle(2, INK, 0.72);
      g.fillRoundedRect(x - 6 * scale, baseY - 58 * scale, 12 * scale, 58 * scale, 4);
      g.strokeRoundedRect(x - 6 * scale, baseY - 58 * scale, 12 * scale, 58 * scale, 4);

      // Tán cây nhiều lớp mềm mại
      const puffs = [
        [-28, -56, 26],
        [28, -54, 24],
        [-14, -84, 30],
        [18, -82, 28],
        [0, -104, 28],
        [0, -68, 32],
      ];
      g.fillStyle(pal.treeDark, 1);
      puffs.forEach(([ox, oy, r]) => {
        g.beginPath();
        g.arc(x + ox * scale, baseY + (oy + 6) * scale, r * scale, 0, Math.PI * 2);
        g.fillPath();
      });
      g.fillStyle(pal.treeLight, 1);
      g.lineStyle(2.1, INK, 0.65);
      puffs.forEach(([ox, oy, r]) => {
        g.beginPath();
        g.arc(x + ox * scale, baseY + oy * scale, r * 0.94 * scale, 0, Math.PI * 2);
        g.fillPath();
        g.strokePath();
      });
    }

    drawBerryBush(g, x, y, scale) {
      const r = 13 * scale;
      g.fillStyle(0x526b68, 1);
      g.lineStyle(1.8, INK, 0.7);
      [[-12, 0, r], [0, -7, r * 1.15], [14, -1, r * 0.95]].forEach(([ox, oy, rad]) => {
        g.beginPath();
        g.arc(x + ox * scale, y + oy * scale, rad, 0, Math.PI * 2);
        g.fillPath();
        g.strokePath();
      });
      // Quả mọng đỏ tươi điểm xuyết đúng chất Spiritfarer!
      g.fillStyle(0xd93532, 1);
      [[-8, -2], [3, -10], [12, 0], [-2, 3], [8, -6]].forEach(([bx, by]) => {
        g.beginPath();
        g.arc(x + bx * scale, y + by * scale, 3.2 * scale, 0, Math.PI * 2);
        g.fillPath();
      });
    }

    drawHalfTimberHouse(g, w, h, wallColor, roofColor, pal, hasBalcony, hasVines) {
      const bw = w;
      const bh = h;
      const roofH = Math.round(h * 0.54);

      // Thân nhà tường kem/hồng/vàng
      g.fillStyle(wallColor, 1);
      g.lineStyle(2.4, INK, 0.85);
      g.fillRect(-bw / 2, -bh, bw, bh);
      g.strokeRect(-bw / 2, -bh, bw, bh);

      // Mái nhọn hình tam giác + ống khói
      g.fillStyle(roofColor, 1);
      g.fillRect(bw * 0.16, -bh - roofH * 0.92, 20, 42);
      g.strokeRect(bw * 0.16, -bh - roofH * 0.92, 20, 42);

      g.beginPath();
      g.moveTo(-bw / 2 - 14, -bh + 4);
      g.lineTo(0, -bh - roofH);
      g.lineTo(bw / 2 + 14, -bh + 4);
      g.closePath();
      g.fillPath();
      g.strokePath();

      // Mặt tam giác mái kem có khung gỗ chéo
      g.fillStyle(wallColor, 1);
      g.beginPath();
      g.moveTo(-bw / 2 + 8, -bh);
      g.lineTo(0, -bh - roofH + 16);
      g.lineTo(bw / 2 - 8, -bh);
      g.closePath();
      g.fillPath();
      g.strokePath();

      // Khung gỗ half-timbered đặc trưng
      g.lineStyle(5, pal.timber, 0.92);
      // Đường ngang chia tầng
      g.beginPath();
      g.moveTo(-bw / 2, -bh * 0.52);
      g.lineTo(bw / 2, -bh * 0.52);
      g.moveTo(-bw / 2, -bh);
      g.lineTo(bw / 2, -bh);
      // Cột dọc
      g.moveTo(-bw * 0.18, -bh);
      g.lineTo(-bw * 0.18, 0);
      g.moveTo(bw * 0.18, -bh);
      g.lineTo(bw * 0.18, 0);
      // Thanh chéo trên mái
      g.moveTo(-bw * 0.25, -bh);
      g.lineTo(0, -bh - roofH * 0.62);
      g.moveTo(bw * 0.25, -bh);
      g.lineTo(0, -bh - roofH * 0.62);
      g.moveTo(-bw * 0.18, -bh * 0.52);
      g.lineTo(-bw / 2, -bh);
      g.moveTo(bw * 0.18, -bh * 0.52);
      g.lineTo(bw / 2, -bh);
      g.strokePath();

      // Cửa sổ vòm tầng trên
      g.fillStyle(0x6d8e99, 0.82);
      g.lineStyle(2, INK, 0.85);
      [-bw * 0.3, 0, bw * 0.3].forEach((wx) => {
        if (hasBalcony) {
          g.beginPath();
          g.arc(wx, -bh * 0.72, 16, Math.PI, 0, false);
          g.lineTo(wx + 16, -bh * 0.55);
          g.lineTo(wx - 16, -bh * 0.55);
          g.closePath();
          g.fillPath();
          g.strokePath();
        } else {
          g.fillRoundedRect(wx - 13, -bh * 0.82, 26, 30, 5);
          g.strokeRoundedRect(wx - 13, -bh * 0.82, 26, 30, 5);
        }
        // Chấn song cửa
        g.lineStyle(1.4, 0xfaf6eb, 0.85);
        g.beginPath();
        g.moveTo(wx, -bh * 0.82);
        g.lineTo(wx, -bh * 0.55);
        g.strokePath();
        g.lineStyle(2, INK, 0.85);
      });

      // Cửa gỗ & cửa sổ tầng trệt
      g.fillStyle(0xffe9a8, 0.72);
      g.fillRoundedRect(-bw * 0.34, -bh * 0.34, 28, 32, 4);
      g.strokeRoundedRect(-bw * 0.34, -bh * 0.34, 28, 32, 4);
      g.fillStyle(0xb98262, 1);
      g.fillRoundedRect(bw * 0.08, -bh * 0.38, 30, bh * 0.38, 6);
      g.strokeRoundedRect(bw * 0.08, -bh * 0.38, 30, bh * 0.38, 6);

      // Dây leo lá xanh thẫm điểm quả đỏ rực!
      if (hasVines) {
        this.drawBerryBush(g, -bw * 0.25, -bh * 0.5, 0.9);
        this.drawBerryBush(g, 0, -bh * 0.42, 1.0);
        this.drawBerryBush(g, bw * 0.14, -bh * 0.22, 0.92);
        this.drawBerryBush(g, bw * 0.28, -bh * 0.08, 0.82);
      }
    }

    drawMarketStall(g, pal) {
      // Quầy chợ mái đỏ rực rỡ đúng mẫu hình 3!
      g.lineStyle(2.4, INK, 0.85);
      // Cột gỗ đỡ mái
      g.fillStyle(pal.timber, 1);
      g.fillRect(-76, -124, 10, 124);
      g.fillRect(66, -124, 10, 124);

      // Quầy gỗ + bao hàng ấm áp
      g.fillStyle(0x916346, 1);
      g.fillRoundedRect(-74, -46, 148, 46, 4);
      g.strokeRoundedRect(-74, -46, 148, 46, 4);

      // Bao bột / giỏ trái cây đầy màu sắc
      const sacks = [
        [-52, -52, 0xf2e3c2],
        [-28, -50, 0xbfd4b0],
        [-2, -54, 0xfae1b8],
        [24, -50, 0xf0a68e],
        [50, -52, 0xf5d68a],
      ];
      sacks.forEach(([sx, sy, col]) => {
        g.fillStyle(col, 1);
        g.fillRoundedRect(sx - 11, sy - 16, 22, 22, 7);
        g.strokeRoundedRect(sx - 11, sy - 16, 22, 22, 7);
      });

      // Mái bạt lều đỏ tươi có viền lượn sóng
      g.fillStyle(0xcf2e25, 1);
      g.beginPath();
      g.moveTo(-92, -108);
      g.lineTo(0, -162);
      g.lineTo(92, -108);
      g.lineTo(74, -96);
      g.lineTo(54, -108);
      g.lineTo(36, -96);
      g.lineTo(18, -108);
      g.lineTo(0, -96);
      g.lineTo(-18, -108);
      g.lineTo(-36, -96);
      g.lineTo(-54, -108);
      g.lineTo(-74, -96);
      g.closePath();
      g.fillPath();
      g.strokePath();

      // Biển hiệu vàng ấm ở giữa mái
      g.fillStyle(0xf5e2ad, 1);
      g.fillRoundedRect(-28, -126, 56, 24, 6);
      g.strokeRoundedRect(-28, -126, 56, 24, 6);
      g.fillStyle(0xc82b23, 1);
      g.fillCircle(0, -114, 6);
    }

    drawSpiritBoat(g, col) {
      g.lineStyle(2.2, INK, 0.8);
      g.fillStyle(col, 1);
      g.beginPath();
      g.moveTo(-88, -14);
      g.quadraticCurveTo(-50, 12, 0, 12);
      g.quadraticCurveTo(50, 12, 88, -18);
      g.quadraticCurveTo(58, -2, 0, -2);
      g.quadraticCurveTo(-58, -2, -88, -14);
      g.closePath();
      g.fillPath();
      g.strokePath();
      // Viền vàng ấm
      g.lineStyle(2.5, 0xf2d18c, 0.9);
      g.beginPath();
      g.moveTo(-76, -9);
      g.quadraticCurveTo(0, 6, 76, -12);
      g.strokePath();
    }

    applyTheme(themeKey) {
      const pal = THEME_PALETTES[themeKey] || THEME_PALETTES.morning;
      this.currentPalette = pal;
      const w = this.w;
      const h = this.h;

      // 1. Bầu trời gradient ngọc pastel → kem ấm
      this.skyGfx.clear();
      this.skyGfx.fillGradientStyle(pal.skyTop, pal.skyTop, pal.skyMid, pal.skyMid, 1);
      this.skyGfx.fillRect(0, 0, w, Math.round(h * 0.45));
      this.skyGfx.fillGradientStyle(pal.skyMid, pal.skyMid, pal.skyBot, pal.skyBot, 1);
      this.skyGfx.fillRect(0, Math.round(h * 0.45), w, Math.round(h * 0.55));

      this.sunCircle.setPosition(w * 0.44, h * 0.16).setFillStyle(pal.sunColor, 0.92);
      this.sunHalo.setPosition(w * 0.44, h * 0.16).setFillStyle(pal.sunColor, 0.25);

      // 2. Mây trắng mềm kiểu sách tranh
      this.cloudLayer.removeAll(true);
      this.clouds = [];
      for (let i = 0; i < 5; i++) {
        const cg = this.add.graphics();
        cg.fillStyle(pal.isRain ? 0xcad6dc : 0xffffff, 0.9);
        cg.beginPath();
        cg.arc(-28, 4, 18, Math.PI * 0.5, Math.PI * 1.5);
        cg.arc(-4, -8, 24, Math.PI * 0.95, Math.PI * 1.9);
        cg.arc(24, 0, 18, Math.PI * 1.15, Math.PI * 0.5);
        cg.closePath();
        cg.fillPath();
        cg.setPosition(90 + i * (w / 4.2), h * (0.1 + (i % 3) * 0.065));
        this.cloudLayer.add(cg);
        this.clouds.push(cg);
      }

      // 3. Núi đồi sương mờ phía xa
      this.hillsGfx.clear();
      this.hillsGfx.fillStyle(pal.hillFar, 0.85);
      this.hillsGfx.beginPath();
      this.hillsGfx.moveTo(0, this.groundY);
      for (let x = 0; x <= w + 120; x += 100) {
        const y = this.groundY - 190 - Math.sin(x * 0.0065) * 48 - Math.cos(x * 0.015) * 20;
        this.hillsGfx.lineTo(x, y);
      }
      this.hillsGfx.lineTo(w + 120, this.groundY);
      this.hillsGfx.closePath();
      this.hillsGfx.fillPath();

      this.hillsGfx.fillStyle(pal.hillNear, 0.92);
      this.hillsGfx.beginPath();
      this.hillsGfx.moveTo(0, this.groundY);
      for (let x = 0; x <= w + 90; x += 80) {
        const y = this.groundY - 115 - Math.cos(x * 0.011) * 28;
        this.hillsGfx.lineTo(x, y);
      }
      this.hillsGfx.lineTo(w + 90, this.groundY);
      this.hillsGfx.closePath();
      this.hillsGfx.fillPath();

      // 4. Phố làng châu Âu half-timbered + sạp chợ mái đỏ + cụm cây tán tròn
      this.townLayer.removeAll(true);
      this.bgProps = [];
      const spacing = 260;
      const count = Math.ceil(w / spacing) + 3;
      for (let i = 0; i < count; i++) {
        const c = this.add.container(i * spacing, this.groundY - 6);
        const g = this.add.graphics();
        const kind = i % 5;
        if (kind === 0) {
          this.drawFluffyTree(g, -65, 0, 1.05, pal);
          this.drawHalfTimberHouse(g, 165, 195, pal.wallCream, pal.roofSlate, pal, true, false);
        } else if (kind === 1) {
          this.drawFluffyTree(g, 72, 0, 0.92, pal);
          this.drawHalfTimberHouse(g, 136, 152, pal.wallPink, pal.roofSlate, pal, false, false);
        } else if (kind === 2) {
          this.drawMarketStall(g, pal);
        } else if (kind === 3) {
          this.drawHalfTimberHouse(g, 178, 185, pal.wallCream, pal.roofRed, pal, true, true);
        } else {
          this.drawFluffyTree(g, -48, 0, 1.15, pal);
          this.drawHalfTimberHouse(g, 148, 162, pal.wallYellow, pal.roofRed, pal, false, true);
        }
        c.add(g);
        this.townLayer.add(c);
        this.bgProps.push(c);
      }

      // 5. Cột gỗ & dây đèn lồng lung linh phía trên
      this.lanternLayer.removeAll(true);
      this.lanternSpans = [];
      const lSpan = 340;
      const lCount = Math.ceil(w / lSpan) + 3;
      for (let i = 0; i < lCount; i++) {
        const lc = this.add.container(i * lSpan, 0);
        const lg = this.add.graphics();
        // Cột gỗ mảnh vươn lên
        lg.fillStyle(pal.timber, 0.92);
        lg.fillRect(-3, 0, 6, this.groundY);
        // Dây đèn cong mềm nối sang cột kế
        lg.lineStyle(2, INK, 0.72);
        const yStart = this.h * 0.22;
        const sag = 52;
        lg.beginPath();
        for (let s = 0; s <= 12; s++) {
          const t = s / 12;
          const px = t * lSpan;
          const py = yStart + Math.sin(t * Math.PI) * sag;
          if (s === 0) lg.moveTo(px, py);
          else lg.lineTo(px, py);
        }
        lg.strokePath();

        // 5 chiếc đèn lồng thủy tinh hình thoi tỏa sáng ấm
        for (let k = 1; k <= 5; k++) {
          const t = k / 6;
          const lx = t * lSpan;
          const ly = yStart + Math.sin(t * Math.PI) * sag + 12;
          lg.fillStyle(pal.lanternGlow, 0.32);
          lg.fillCircle(lx, ly, 16);
          lg.fillStyle(pal.lanternGlow, 0.95);
          lg.lineStyle(1.8, INK, 0.8);
          lg.beginPath();
          lg.moveTo(lx, ly - 9);
          lg.lineTo(lx + 7, ly);
          lg.lineTo(lx, ly + 10);
          lg.lineTo(lx - 7, ly);
          lg.closePath();
          lg.fillPath();
          lg.strokePath();
        }
        lc.add(lg);
        this.lanternLayer.add(lc);
        this.lanternSpans.push(lc);
      }

      // 6. Tường đá cuội mặt đường (nền tĩnh, vạch đá cuộn trong update)
      this.wallGfx.clear();
      this.wallGfx.fillStyle(pal.stoneBase, 1);
      this.wallGfx.fillRect(0, this.groundY, w, this.waterY - this.groundY);
      this.wallGfx.lineStyle(3, INK, 0.8);
      this.wallGfx.beginPath();
      this.wallGfx.moveTo(0, this.groundY);
      this.wallGfx.lineTo(w, this.groundY);
      this.wallGfx.moveTo(0, this.waterY);
      this.wallGfx.lineTo(w, this.waterY);
      this.wallGfx.strokePath();

      // 7. Mặt nước phản chiếu pastel-aqua
      this.waterGfx.clear();
      this.waterGfx.fillGradientStyle(pal.waterTop, pal.waterTop, pal.waterBot, pal.waterBot, 1);
      this.waterGfx.fillRect(0, this.waterY, w, h - this.waterY);

      // 8. Thuyền gỗ cong Spiritfarer bồng bềnh dưới mặt nước
      this.boatLayer.removeAll(true);
      this.boats = [];
      for (let i = 0; i < 3; i++) {
        const bc = this.add.container(w * (0.2 + i * 0.36), this.waterY + (h - this.waterY) * (0.56 + (i % 2) * 0.14));
        const bg = this.add.graphics();
        this.drawSpiritBoat(bg, i % 2 === 0 ? pal.boatBody : pal.boatAlt);
        bc.add(bg);
        bc.baseY = bc.y;
        bc.phase = i * 2.1;
        this.boatLayer.add(bc);
        this.boats.push(bc);
      }

      // 9. Màn sương & hiệu ứng mưa
      this.fogOverlay.setAlpha(pal.isFog ? 0.28 : 0);
    }

    drawScrollingForeground(scrollX) {
      const w = this.w;
      const pal = this.currentPalette;
      if (!pal) return;

      // Hàng rào gỗ có ô trám nhỏ (giống hình Spiritfarer!)
      this.fenceGfx.clear();
      const postGap = 62;
      const offsetF = scrollX % postGap;
      this.fenceGfx.fillStyle(0x9a7562, 1);
      this.fenceGfx.lineStyle(2, INK, 0.72);
      // Thanh ngang
      this.fenceGfx.fillRect(0, this.groundY - 28, w, 6);
      this.fenceGfx.strokeRect(0, this.groundY - 28, w, 6);
      this.fenceGfx.fillRect(0, this.groundY - 11, w, 5);
      for (let x = -offsetF; x < w + postGap; x += postGap) {
        this.fenceGfx.fillRect(x, this.groundY - 34, 8, 34);
        this.fenceGfx.strokeRect(x, this.groundY - 34, 8, 34);
        // Nút trám nhỏ trên hàng rào
        this.fenceGfx.fillStyle(0xf5e8cf, 0.85);
        this.fenceGfx.fillCircle(x + postGap * 0.5, this.groundY - 25, 2.2);
        this.fenceGfx.fillStyle(0x9a7562, 1);
      }

      // Đá cuội bo tròn cuộn mượt theo bước chạy của Geni
      const stoneW = 54;
      const rowH = Math.max(20, Math.round((this.waterY - this.groundY) / 3));
      this.wallGfx.clear();
      this.wallGfx.fillStyle(pal.stoneBase, 1);
      this.wallGfx.fillRect(0, this.groundY, w, this.waterY - this.groundY);

      this.wallGfx.lineStyle(2, INK, 0.52);
      for (let r = 0; r < 3; r++) {
        const sy = this.groundY + r * rowH + 3;
        const shift = (scrollX + r * 27) % stoneW;
        for (let sx = -shift - stoneW; sx < w + stoneW; sx += stoneW) {
          this.wallGfx.fillStyle((Math.floor((sx + shift) / stoneW) + r) % 2 === 0 ? pal.stoneAlt : pal.stoneBase, 1);
          this.wallGfx.fillRoundedRect(sx + 2, sy, stoneW - 4, rowH - 5, 10);
          this.wallGfx.strokeRoundedRect(sx + 2, sy, stoneW - 4, rowH - 5, 10);
        }
      }
      this.wallGfx.lineStyle(3, INK, 0.82);
      this.wallGfx.beginPath();
      this.wallGfx.moveTo(0, this.groundY);
      this.wallGfx.lineTo(w, this.groundY);
      this.wallGfx.moveTo(0, this.waterY);
      this.wallGfx.lineTo(w, this.waterY);
      this.wallGfx.strokePath();

      // Vệt phản chiếu & gợn sóng lấp lánh trên mặt nước
      this.rippleGfx.clear();
      const waterH = this.h - this.waterY;
      this.rippleGfx.lineStyle(2, 0xffffff, 0.36);
      const ripGap = 110;
      const rOff = (scrollX * 0.4) % ripGap;
      for (let i = 0; i < 4; i++) {
        const ry = this.waterY + 12 + i * Math.max(16, waterH * 0.2);
        for (let rx = -rOff - ripGap; rx < w + ripGap; rx += ripGap) {
          const shiftX = rx + (i % 2) * 44;
          this.rippleGfx.beginPath();
          this.rippleGfx.moveTo(shiftX, ry);
          this.rippleGfx.lineTo(shiftX + 42, ry);
          this.rippleGfx.strokePath();
        }
      }
    }

    startStationSegment(station) {
      this.currentStationObj = station;
      this.applyTheme(station.theme);

      this.obstacles.forEach((o) => o.destroy());
      this.obstacles = [];
      this.stars.forEach((s) => s.destroy());
      this.stars = [];
      if (this.gateContainer) {
        this.gateContainer.destroy();
        this.gateContainer = null;
      }

      this.player.setPosition(Math.round(this.w * 0.22), this.groundY);
      this.player.body.setVelocity(0, 0);
      this.domLayerVisibleForRunner = true;
      this.setGeniPose("run1");
      this.syncDomGeni(1, 1, 0);

      this.segmentElapsed = 0;
      const cfg = window.APP_CONFIG.runner;
      this.segmentDuration =
        cfg.segmentDurationMin + Math.random() * (cfg.segmentDurationMax - cfg.segmentDurationMin);
      this.stumbleTimer = 0;
      this.gateSpawned = false;
      this.gateReached = false;
      this.activeSegment = true;
      this.pausedByUI = false;
      this.physics.world.resume();

      const count = station.id % 2 === 0 ? 3 : 2;
      this.obstacleQueue = [];
      const spacing = (this.segmentDuration - 2400) / count;
      for (let i = 0; i < count; i++) {
        this.obstacleQueue.push({
          triggerAt: 1100 + i * spacing,
          key: station.obstacles[i % station.obstacles.length],
          spawned: false,
        });
      }

      this.starQueue = [
        { triggerAt: 780, yOff: 108, spawned: false },
        { triggerAt: 2100, yOff: 146, spawned: false },
        { triggerAt: 3550, yOff: 112, spawned: false },
      ];
    }

    setPaused(flag) {
      this.pausedByUI = Boolean(flag);
      if (this.pausedByUI) {
        this.physics.world.pause();
      } else {
        this.physics.world.resume();
      }
    }

    triggerJump() {
      if (!this.activeSegment || this.pausedByUI) return;
      if (this.player.body.touching.down || this.player.body.blocked.down) {
        this.player.body.setVelocityY(window.APP_CONFIG.runner.jumpVelocity);
        this.setGeniPose("jump");
        this.wasAirborne = true;
        this.jumpStretchTimer = 190;
        if (window.SoundFX) window.SoundFX.jump();
        this.emitPuff(this.player.x - 10, this.groundY, 0xffe9aa, 7);
      }
    }

    spawnCollectStar(yOff) {
      const container = this.add.container(this.w + 48, this.groundY - (yOff || 110)).setDepth(13);
      const glow = this.add.circle(0, 2, 22, 0xffe594, 0.45);
      const star = this.add
        .text(0, 0, "★", {
          fontFamily: "'Baloo 2', Arial, sans-serif",
          fontSize: "38px",
          color: "#F6BE3D",
          stroke: "#4B3A32",
          strokeThickness: 4,
        })
        .setOrigin(0.5);
      container.add([glow, star]);
      container.collected = false;
      this.stars.push(container);
    }

    spawnObstacle(typeKey) {
      const texKey = `obs_${typeKey}`;
      const sprite = this.add.sprite(this.w + 68, this.groundY - 12, texKey).setDepth(12);
      sprite.obstacleKey = typeKey;
      sprite.hit = false;
      sprite.setScale(1.08);
      if (typeKey === "gray_cloud") {
        sprite.setY(this.groundY - 56);
      } else if (typeKey === "rain_puddle" || typeKey === "ink_puddle") {
        sprite.setY(this.groundY + 6);
      } else {
        sprite.setY(this.groundY - 18);
      }
      this.obstacles.push(sprite);
    }

    spawnStationGate() {
      const station = this.currentStationObj;
      const gateX = this.w + 130;
      const container = this.add.container(gateX, this.groundY - 108).setDepth(12);

      const arch = this.add.image(0, 0, "station_gate").setScale(1.12);
      const label = this.add
        .text(0, -76, `TRẠM ${station.code}`, {
          fontFamily: "'Baloo 2', Nunito, sans-serif",
          fontSize: "22px",
          fontStyle: "800",
          color: "#C82B23",
        })
        .setOrigin(0.5);

      const badge = this.add
        .circle(0, 14, 28, Phaser.Display.Color.HexStringToColor(station.gateColor).color, 0.95)
        .setStrokeStyle(3.5, INK);
      const badgeText = this.add
        .text(0, 14, station.code, {
          fontFamily: "'Baloo 2', Nunito, sans-serif",
          fontSize: "24px",
          fontStyle: "800",
          color: "#FFFFFF",
        })
        .setOrigin(0.5);

      container.add([arch, badge, badgeText, label]);
      this.gateContainer = container;

      if (!this.reducedMotion()) {
        this.tweens.add({
          targets: badge,
          scale: 1.14,
          duration: 580,
          yoyo: true,
          repeat: -1,
          ease: "Sine.easeInOut",
        });
      }
    }

    emitPuff(x, y, tint, count) {
      for (let i = 0; i < count; i++) {
        const p = this.add
          .image(x, y, "puff")
          .setTint(tint)
          .setScale(0.5 + Math.random() * 0.45)
          .setAlpha(0.88)
          .setDepth(16);
        this.tweens.add({
          targets: p,
          x: x + (Math.random() - 0.5) * 78,
          y: y - 16 - Math.random() * 52,
          alpha: 0,
          scale: 0.14,
          duration: 440 + Math.random() * 200,
          onComplete: () => p.destroy(),
        });
      }
    }

    triggerStumble() {
      this.stumbleTimer = window.APP_CONFIG.runner.stumbleDurationMs;
      this.setGeniPose("stumble");
      if (window.SoundFX) window.SoundFX.stumble();
      this.emitPuff(this.player.x + 12, this.player.y - 54, 0x8b9299, 8);
      if (!this.reducedMotion()) {
        this.cameras.main.shake(120, 0.004);
      }
    }

    update(time, delta) {
      const dt = Math.min(delta, 40) / 1000;

      // Nhẹ nhàng cho thuyền bồng bềnh & mây trôi cả ở màn chào!
      this.boats.forEach((b) => {
        b.y = b.baseY + Math.sin(time * 0.0018 + b.phase) * 4;
      });
      this.clouds.forEach((c) => {
        c.x -= (this.activeSegment && !this.pausedByUI ? 18 : 6) * dt;
        if (c.x < -100) c.x = this.w + 100;
      });

      if (!this.activeSegment || this.pausedByUI) {
        this.drawScrollingForeground(this.scrollDist);
        return;
      }

      const cfg = window.APP_CONFIG.runner;
      if (Phaser.Input.Keyboard.JustDown(this.spaceKey) || Phaser.Input.Keyboard.JustDown(this.upKey)) {
        this.triggerJump();
      }

      let speed = cfg.baseSpeed;
      if (this.stumbleTimer > 0) {
        this.stumbleTimer -= delta;
        speed *= cfg.stumbleSlowFactor;
        if (this.stumbleTimer <= 0 && !this.wasAirborne) {
          this.setGeniPose("run1");
        }
      }

      this.scrollDist += speed * dt;
      this.drawScrollingForeground(this.scrollDist);

      // Parallax phố làng & dây đèn lồng
      this.bgProps.forEach((p) => {
        p.x -= speed * 0.42 * dt;
        if (p.x < -220) {
          const maxX = this.bgProps.reduce((m, o) => Math.max(m, o.x), 0);
          p.x = Math.max(this.w + 180, maxX + 260);
        }
      });
      this.lanternSpans.forEach((l) => {
        l.x -= speed * 0.62 * dt;
        if (l.x < -360) {
          const maxX = this.lanternSpans.reduce((m, o) => Math.max(m, o.x), 0);
          l.x = Math.max(this.w + 40, maxX + 340);
        }
      });

      // Đếm tiến độ đoạn chạy
      this.segmentElapsed += delta;
      this.obstacleQueue.forEach((item) => {
        if (!item.spawned && this.segmentElapsed >= item.triggerAt) {
          item.spawned = true;
          this.spawnObstacle(item.key);
        }
      });
      this.starQueue.forEach((item) => {
        if (!item.spawned && this.segmentElapsed >= item.triggerAt) {
          item.spawned = true;
          this.spawnCollectStar(item.yOff);
        }
      });

      if (!this.gateSpawned && this.segmentElapsed >= this.segmentDuration - 1700) {
        this.gateSpawned = true;
        this.spawnStationGate();
      }

      // Mưa nhẹ cho Trạm 04
      this.rainGfx.clear();
      if (this.currentPalette && this.currentPalette.isRain) {
        this.rainGfx.lineStyle(2, 0xf2fbff, 0.72);
        this.rainDrops.forEach((d) => {
          d.x -= 95 * dt;
          d.y += d.spd * dt;
          if (d.y > this.h) {
            d.y = -20;
            d.x = Math.random() * (this.w + 120);
          }
          this.rainGfx.beginPath();
          this.rainGfx.moveTo(d.x, d.y);
          this.rainGfx.lineTo(d.x - 4, d.y + d.len);
          this.rainGfx.strokePath();
        });
      }

      // Chu kỳ animation Geni thật
      const onGround = this.player.body.touching.down || this.player.body.blocked.down;
      let sx = 1, sy = 1, rot = 0;
      if (this.stumbleTimer > 0) {
        rot = 0.08;
      } else if (this.jumpStretchTimer > 0) {
        this.jumpStretchTimer -= delta;
        sx = 0.92;
        sy = 1.09;
      } else if (this.squashTimer > 0) {
        this.squashTimer -= delta;
        sx = 1.1;
        sy = 0.88;
      } else if (onGround) {
        this.runAnimTimer += delta;
        if (this.runAnimTimer >= 165) {
          this.runAnimTimer = 0;
          this.runFrame = this.runFrame === 1 ? 2 : 1;
          this.setGeniPose(this.runFrame === 1 ? "run1" : "run2");
        }
        rot = this.runFrame === 1 ? 0.032 : -0.022;
        sy = this.runFrame === 1 ? 1.02 : 0.985;
        this.stepSoundTimer += delta;
        if (this.stepSoundTimer >= 260) {
          this.stepSoundTimer = 0;
          if (window.SoundFX) window.SoundFX.step();
        }
      }
      this.syncDomGeni(sx, sy, rot);

      // Vệt bụi màu pastel lấp lánh bay ra từ cọ vẽ Geni
      if (!this.reducedMotion()) {
        this.sparkleTimer += delta;
        if (this.sparkleTimer >= 115) {
          this.sparkleTimer = 0;
          const colors = [0xf5be4f, 0x6ca8be, 0x7ca96c, 0xe58d51, 0xc76069, 0x927db7];
          const col = colors[(this.currentStationObj ? this.currentStationObj.id : 1) % colors.length];
          const p = this.add
            .image(this.player.x + 36, this.player.y - this.getGeniHeight() * 0.62, "puff")
            .setTint(col)
            .setScale(0.36 + Math.random() * 0.28)
            .setAlpha(0.78)
            .setDepth(13);
          this.tweens.add({
            targets: p,
            x: p.x - 52,
            y: p.y + (Math.random() - 0.5) * 20,
            alpha: 0,
            scale: 0.08,
            duration: 400,
            onComplete: () => p.destroy(),
          });
        }
      }

      // Kiểm tra va chạm sao & chướng ngại vật
      const pBounds = new Phaser.Geom.Rectangle(
        this.player.x - 28,
        this.player.y - 106,
        56,
        100
      );

      for (let i = this.stars.length - 1; i >= 0; i--) {
        const st = this.stars[i];
        st.x -= speed * dt;
        st.y += Math.sin(time * 0.006 + i) * 0.4;
        if (st.x < -60) {
          st.destroy();
          this.stars.splice(i, 1);
          continue;
        }
        if (!st.collected) {
          const sBounds = new Phaser.Geom.Rectangle(st.x - 26, st.y - 26, 52, 52);
          if (Phaser.Geom.Intersects.RectangleToRectangle(pBounds, sBounds)) {
            st.collected = true;
            if (window.GameState) window.GameState.addStars(2);
            if (window.updateBagHUD) window.updateBagHUD();
            if (window.SoundFX) window.SoundFX.click();
            this.emitPuff(st.x, st.y, 0xffe066, 7);
            st.destroy();
            this.stars.splice(i, 1);
          }
        }
      }

      for (let i = this.obstacles.length - 1; i >= 0; i--) {
        const obs = this.obstacles[i];
        obs.x -= speed * dt;
        if (obs.x < -110) {
          obs.destroy();
          this.obstacles.splice(i, 1);
          continue;
        }
        if (!obs.hit && this.stumbleTimer <= 0) {
          const oBounds = new Phaser.Geom.Rectangle(obs.x - 24, obs.y - 18, 48, 36);
          if (Phaser.Geom.Intersects.RectangleToRectangle(pBounds, oBounds)) {
            obs.hit = true;
            this.triggerStumble();
          }
        }
      }

      if (this.gateContainer && !this.gateReached) {
        this.gateContainer.x -= speed * dt;
        if (this.gateContainer.x <= this.player.x + 34) {
          this.gateReached = true;
          this.activeSegment = false;
          this.pausedByUI = true;
          this.physics.world.pause();
          if (window.SoundFX) window.SoundFX.gate();
          this.emitPuff(this.gateContainer.x, this.groundY - 76, 0xf7d87c, 14);
          if (window.onStationGateReached) {
            window.onStationGateReached(this.currentStationObj);
          }
        }
      }
    }
  }

  window.RunnerScene = RunnerScene;
})();

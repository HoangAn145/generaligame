/**
 * Bộ tạo texture vẽ tay (Playful Hand-drawn / Children's Book Illustration)
 * đưa trực tiếp vào Phaser Texture Cache. Dùng nét viền nâu sẫm #4A3B32.
 */
(function () {
  const INK = "#4A3B32";

  function makeCanvas(w, h, drawFn) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    drawFn(ctx, w, h);
    return c;
  }

  function addTex(scene, key, w, h, drawFn) {
    if (scene.textures.exists(key)) return;
    const canvas = makeCanvas(w, h, drawFn);
    scene.textures.addCanvas(key, canvas);
  }

  function drawGeniFrame(ctx, frameType) {
    // frameType: 'run1' | 'run2' | 'jump' | 'stumble'
    const tilt =
      frameType === "jump" ? -0.14 : frameType === "stumble" ? 0.22 : frameType === "run1" ? 0.04 : -0.04;
    const leftLegAngle =
      frameType === "run1" ? 0.48 : frameType === "run2" ? -0.45 : frameType === "jump" ? 0.55 : -0.2;
    const rightLegAngle =
      frameType === "run1" ? -0.48 : frameType === "run2" ? 0.45 : frameType === "jump" ? -0.4 : 0.3;

    ctx.save();
    ctx.translate(64, 78);
    ctx.rotate(tilt);

    // Đuôi sư tử phất phới
    ctx.strokeStyle = "#F5C270";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-20, 18);
    ctx.quadraticCurveTo(-48, frameType === "run1" ? 10 : -4, -46, -12);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#C93B2B";
    ctx.beginPath();
    ctx.arc(-47, -14, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ba lô hộp màu + bút chì
    ctx.save();
    ctx.translate(-32, -8);
    ctx.rotate(-0.18);
    ctx.fillStyle = "#E5A52F";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.fillRect(4, -14, 5, 18);
    ctx.strokeRect(4, -14, 5, 18);
    ctx.fillStyle = "#6CA8BE";
    ctx.fillRect(11, -16, 5, 20);
    ctx.strokeRect(11, -16, 5, 20);
    ctx.fillStyle = "#C98A54";
    ctx.beginPath();
    ctx.roundRect(0, 0, 22, 32, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#E3AB72";
    ctx.beginPath();
    ctx.roundRect(3, 6, 16, 10, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Chân sau & chân trước
    const drawLeg = (ox, angle) => {
      ctx.save();
      ctx.translate(ox, 20);
      ctx.rotate(angle);
      ctx.fillStyle = "#9AA6B2";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(-7, 0, 14, 24, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#F6C87D";
      ctx.beginPath();
      ctx.ellipse(2, 24, 11, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };
    drawLeg(-8, leftLegAngle);
    drawLeg(10, rightLegAngle);

    // Thân áo đỏ Generali
    ctx.fillStyle = "#C9332B";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(-20, -8, 40, 32, 12);
    ctx.fill();
    ctx.stroke();

    // Quần ngắn xám
    ctx.fillStyle = "#9AA6B2";
    ctx.beginPath();
    ctx.roundRect(-18, 16, 36, 12, 6);
    ctx.fill();
    ctx.stroke();

    // Khăn choàng đỏ bay về sau
    ctx.fillStyle = "#DC3B31";
    ctx.beginPath();
    ctx.moveTo(-18, -6);
    ctx.quadraticCurveTo(0, 2, 18, -6);
    ctx.quadraticCurveTo(10, 6, -12, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#E94E43";
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.quadraticCurveTo(-36, frameType === "run1" ? 8 : 0, -42, frameType === "run1" ? 2 : -8);
    ctx.lineTo(-34, frameType === "run1" ? 12 : 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tay phải cầm cọ vẽ giơ về phía trước
    ctx.save();
    ctx.translate(14, 2);
    ctx.rotate(frameType === "jump" ? -0.95 : frameType === "stumble" ? 0.35 : -0.45);
    ctx.fillStyle = "#F6C87D";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(0, -6, 22, 11, 5);
    ctx.fill();
    ctx.stroke();
    // Cọ vẽ
    ctx.strokeStyle = "#8C5835";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(20, -2);
    ctx.lineTo(36, -24);
    ctx.stroke();
    ctx.fillStyle = "#E5A52F";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(39, -28, 6, 9, 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Bờm sư tử bông mềm
    ctx.fillStyle = "#DC5B35";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    const spikes = 10;
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i * Math.PI) / spikes - Math.PI / 2;
      const r = i % 2 === 0 ? 34 : 28;
      const px = Math.cos(a) * r;
      const py = -32 + Math.sin(a) * r * 0.96;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tai
    ctx.fillStyle = "#F4BC68";
    ctx.beginPath();
    ctx.arc(-18, -55, 8, 0, Math.PI * 2);
    ctx.arc(18, -55, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Khuôn mặt Geni
    ctx.fillStyle = "#FBD695";
    ctx.beginPath();
    ctx.ellipse(2, -31, 24, 21, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Chỏm tóc
    ctx.fillStyle = "#E77039";
    ctx.beginPath();
    ctx.ellipse(0, -50, 9, 5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Má hồng
    ctx.fillStyle = "rgba(242, 155, 146, 0.58)";
    ctx.beginPath();
    ctx.ellipse(-9, -24, 5, 3.2, 0, 0, Math.PI * 2);
    ctx.ellipse(17, -24, 5, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mắt
    if (frameType === "stumble") {
      // Mắt nhắm nhẹ hài hước khi vấp
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-8, -33);
      ctx.lineTo(-2, -31);
      ctx.lineTo(-8, -29);
      ctx.moveTo(14, -33);
      ctx.lineTo(8, -31);
      ctx.lineTo(14, -29);
      ctx.stroke();
    } else {
      ctx.fillStyle = "#FFFDF8";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(-3, -34, 4.5, 5.5, 0, 0, Math.PI * 2);
      ctx.ellipse(13, -34, 4.5, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#5D3A29";
      ctx.beginPath();
      ctx.arc(-1.8, -33.5, 2.8, 0, Math.PI * 2);
      ctx.arc(14.2, -33.5, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(-2.5, -35.5, 1.3, 0, Math.PI * 2);
      ctx.arc(13.5, -35.5, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mũi & miệng
    ctx.fillStyle = "#6D4033";
    ctx.beginPath();
    ctx.arc(6, -27, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    if (frameType === "stumble") {
      ctx.arc(6, -18, 4.5, 0, Math.PI * 2);
    } else {
      ctx.arc(6, -22, 8.5, 0.15, Math.PI - 0.15);
    }
    ctx.stroke();

    // Vệt màu xám nhẹ trên má khi vừa vấp
    if (frameType === "stumble") {
      ctx.fillStyle = "rgba(130, 136, 142, 0.55)";
      ctx.beginPath();
      ctx.arc(-10, -18, 6, 0, Math.PI * 2);
      ctx.arc(18, -14, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function registerAll(scene) {
    // 4 frame Geni
    ["run1", "run2", "jump", "stumble"].forEach((frame) => {
      addTex(scene, `geni_${frame}`, 132, 132, (ctx) => drawGeniFrame(ctx, frame));
    });

    // Hạt màu nước mềm
    addTex(scene, "puff", 32, 32, (ctx) => {
      const g = ctx.createRadialGradient(16, 16, 2, 16, 16, 14);
      g.addColorStop(0, "rgba(255,255,255,0.95)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(16, 16, 14, 0, Math.PI * 2);
      ctx.fill();
    });

    // Chướng ngại vật 1: Thùng sơn bị đổ
    addTex(scene, "obs_paint_bucket", 76, 60, (ctx) => {
      ctx.fillStyle = "#B5BCC2";
      ctx.beginPath();
      ctx.ellipse(52, 50, 22, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.translate(30, 34);
      ctx.rotate(1.18);
      ctx.fillStyle = "#E4DCD0";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-18, -22, 36, 40, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#C9CDD1";
      ctx.fillRect(-16, -24, 32, 10);
      ctx.strokeRect(-16, -24, 32, 10);
      ctx.restore();
      ctx.fillStyle = "#7D858C";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(53, 50, 15, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Mốc vẽ tay (easel marker)
    addTex(scene, "obs_easel_marker", 62, 68, (ctx) => {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.fillStyle = "#C48A5A";
      ctx.beginPath();
      ctx.moveTo(14, 62);
      ctx.lineTo(31, 12);
      ctx.lineTo(48, 62);
      ctx.lineTo(40, 62);
      ctx.lineTo(31, 32);
      ctx.lineTo(22, 62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#FFF7EB";
      ctx.beginPath();
      ctx.roundRect(10, 10, 42, 28, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#E5A52F";
      ctx.beginPath();
      ctx.arc(31, 24, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Đồng hồ báo thức rung lắc
    addTex(scene, "obs_alarm_clock", 64, 64, (ctx) => {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.fillStyle = "#E2836B";
      ctx.beginPath();
      ctx.arc(16, 16, 9, 0, Math.PI * 2);
      ctx.arc(48, 16, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#FFFDF6";
      ctx.beginPath();
      ctx.arc(32, 36, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(32, 24);
      ctx.lineTo(32, 36);
      ctx.lineTo(41, 41);
      ctx.stroke();
      ctx.strokeStyle = "#8C7868";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(5, 22);
      ctx.lineTo(9, 14);
      ctx.moveTo(59, 22);
      ctx.lineTo(55, 14);
      ctx.stroke();
    });

    // Chồng giấy tờ
    addTex(scene, "obs_paper_stack", 68, 58, (ctx) => {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      [0, 1, 2, 3].forEach((i) => {
        ctx.save();
        ctx.translate(34, 48 - i * 11);
        ctx.rotate((i % 2 === 0 ? -1 : 1) * 0.06);
        ctx.fillStyle = i % 2 === 0 ? "#FFFDF7" : "#F3EBDC";
        ctx.beginPath();
        ctx.roundRect(-26, -7, 52, 13, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });
    });

    // Vũng mực xám
    addTex(scene, "obs_ink_puddle", 86, 40, (ctx) => {
      ctx.fillStyle = "#7D858E";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(43, 25, 36, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#A5ADB5";
      ctx.beginPath();
      ctx.ellipse(32, 22, 12, 4, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#7D858E";
      ctx.beginPath();
      ctx.arc(14, 14, 5, 0, Math.PI * 2);
      ctx.arc(71, 13, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Cục tẩy lớn
    addTex(scene, "obs_big_eraser", 70, 56, (ctx) => {
      ctx.save();
      ctx.translate(35, 34);
      ctx.rotate(-0.18);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.fillStyle = "#F3A6A6";
      ctx.beginPath();
      ctx.roundRect(-28, -16, 36, 32, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#95B8D1";
      ctx.beginPath();
      ctx.roundRect(4, -16, 24, 32, 7);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Vũng nước mưa
    addTex(scene, "obs_rain_puddle", 88, 38, (ctx) => {
      ctx.fillStyle = "#91BBD1";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(44, 24, 38, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#E8F6FC";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(44, 23, 18, 5, 0, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Con lăn sơn
    addTex(scene, "obs_paint_roller", 72, 62, (ctx) => {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(16, 54);
      ctx.lineTo(36, 36);
      ctx.lineTo(36, 20);
      ctx.lineTo(54, 20);
      ctx.stroke();
      ctx.fillStyle = "#9A6C48";
      ctx.beginPath();
      ctx.roundRect(8, 44, 20, 12, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#D4DEE3";
      ctx.beginPath();
      ctx.roundRect(22, 8, 38, 22, 9);
      ctx.fill();
      ctx.stroke();
    });

    // Cuộn giấy vẽ
    addTex(scene, "obs_paper_scroll", 74, 52, (ctx) => {
      ctx.fillStyle = "#FBF3E2";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.roundRect(8, 14, 58, 28, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#E5D3B3";
      ctx.beginPath();
      ctx.ellipse(58, 28, 8, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(58, 28, 3.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#D96B5D";
      ctx.fillRect(30, 14, 8, 28);
      ctx.strokeRect(30, 14, 8, 28);
    });

    // Đám mây xám sà thấp
    addTex(scene, "obs_gray_cloud", 86, 56, (ctx) => {
      ctx.fillStyle = "#A2AAB2";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(24, 34, 16, Math.PI * 0.5, Math.PI * 1.6);
      ctx.arc(44, 22, 20, Math.PI * 1.0, Math.PI * 1.9);
      ctx.arc(64, 34, 15, Math.PI * 1.2, Math.PI * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#5D656D";
      ctx.beginPath();
      ctx.arc(36, 31, 2.5, 0, Math.PI * 2);
      ctx.arc(52, 31, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Lọ mực
    addTex(scene, "obs_ink_bottle", 58, 62, (ctx) => {
      ctx.fillStyle = "#8C6342";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.8;
      ctx.fillRect(21, 8, 16, 12);
      ctx.strokeRect(21, 8, 16, 12);
      ctx.fillStyle = "#6F88A1";
      ctx.beginPath();
      ctx.roundRect(10, 22, 38, 34, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#FFF9F0";
      ctx.beginPath();
      ctx.roundRect(17, 32, 24, 14, 4);
      ctx.fill();
      ctx.stroke();
    });

    // Cổng trạm phát sáng
    addTex(scene, "station_gate", 148, 220, (ctx) => {
      ctx.save();
      // Hào quang phát sáng nhẹ
      const glow = ctx.createRadialGradient(74, 120, 18, 74, 120, 74);
      glow.addColorStop(0, "rgba(255, 240, 185, 0.85)");
      glow.addColorStop(1, "rgba(255, 240, 185, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 148, 220);

      // Cột cổng
      ctx.fillStyle = "#FDF4E3";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(18, 72, 20, 138, 8);
      ctx.roundRect(110, 72, 20, 138, 8);
      ctx.fill();
      ctx.stroke();

      // Vòm cổng
      ctx.fillStyle = "#FFF9EC";
      ctx.beginPath();
      ctx.arc(74, 86, 56, Math.PI, 0, false);
      ctx.arc(74, 86, 36, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Bảng tên trên đỉnh cổng
      ctx.fillStyle = "#FFF6E3";
      ctx.beginPath();
      ctx.roundRect(22, 26, 104, 34, 14);
      ctx.fill();
      ctx.stroke();

      // Chân cỏ hoa mềm
      ctx.fillStyle = "#91BF7E";
      ctx.beginPath();
      ctx.ellipse(26, 208, 18, 8, 0, 0, Math.PI * 2);
      ctx.ellipse(122, 208, 18, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
  }

  window.RunnerAssets = { registerAll };
})();

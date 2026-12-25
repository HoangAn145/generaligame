/**
 * GeniChibi3D — Nhân vật sư tử họa sĩ GENI phong cách 3D Cartoon Chibi Illustration.
 * Giữ nguyên nhận diện nhân vật:
 * - Bờm sư tử đỏ cam bông xù 3D (có specular rim sáng ấm)
 * - Lông vàng kem, đôi mắt to long lanh 2 đốm sáng, má hồng, nụ cười tươi
 * - Khăn quàng đỏ & áo thun đỏ có biểu tượng Generali trắng
 * - Quần soóc xám xắn gấu, bàn chân vàng tròn có đệm thịt hồng
 * - Ba lô nâu phồng đựng bút chì màu, cọ vẽ, sổ phác thảo & tuýp sơn
 * - Đuôi dài có chỏm đỏ, tay cầm cây cọ gỗ đầu lông rực màu
 *
 * Hỗ trợ đầy đủ animation 60fps:
 * - 'run': đánh 2 chân & 2 tay ngược pha, gập gối, đuôi vẫy, khăn bay, nảy thân
 * - 'jump': bật nhảy co gối giơ cọ ăn mừng -> lơ lửng -> rơi tiếp đất
 * - 'fall': duỗi chân chuẩn bị đáp đất
 * - 'stumble': vấp nhẹ đáng yêu, mắt híp "oops!", miệng chữ O, tay giữ thăng bằng
 * - 'wave' | 'guide' | 'cheer' | 'idle': thở nhẹ, chớp mắt, vẫy cọ lấp lánh
 */
(function () {
  const INK = "#5A3322";

  function drawCapsuleLimb(ctx, x1, y1, x2, y2, r, gradTop, gradBot) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const ang = Math.atan2(dy, dx);
    const len = Math.hypot(dx, dy);

    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(ang);

    const g = ctx.createLinearGradient(0, -r, 0, r);
    g.addColorStop(0, gradTop);
    g.addColorStop(1, gradBot);

    ctx.fillStyle = g;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(len, -r);
    ctx.arc(len, 0, r, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(0, r);
    ctx.arc(0, 0, r, Math.PI / 2, -Math.PI / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rim highlight 3D mềm phía trên
    ctx.strokeStyle = "rgba(255, 248, 224, 0.45)";
    ctx.lineWidth = Math.max(1.8, r * 0.34);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(r * 0.3, -r * 0.45);
    ctx.lineTo(len - r * 0.3, -r * 0.45);
    ctx.stroke();
    ctx.restore();
  }

  function drawChibiPaw(ctx, x, y, rot, showPads) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    const pg = ctx.createRadialGradient(-4, -5, 2, 0, 0, 18);
    pg.addColorStop(0, "#FFE5A6");
    pg.addColorStop(0.65, "#F6C26B");
    pg.addColorStop(1, "#DC9742");
    ctx.fillStyle = pg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(2, 0, 15, 10.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Highlight 3D bóng mượt
    ctx.fillStyle = "rgba(255, 252, 232, 0.5)";
    ctx.beginPath();
    ctx.ellipse(-2, -4.5, 7, 3.2, -0.2, 0, Math.PI * 2);
    ctx.fill();

    if (showPads) {
      ctx.fillStyle = "#B86E56";
      ctx.beginPath();
      ctx.ellipse(4, 2, 5.2, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(10, -2.5, 2.5, 0, Math.PI * 2);
      ctx.arc(11.5, 2.5, 2.3, 0, Math.PI * 2);
      ctx.arc(9.5, 6.2, 2.0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Khe ngón chân tròn
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(10, -3);
      ctx.lineTo(13, -1);
      ctx.moveTo(10, 3);
      ctx.lineTo(13, 4);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawChibiLeg(ctx, hipX, hipY, thighAng, kneeAng, isBack) {
    const thighLen = 22;
    const shinLen = 18;
    const kneeX = hipX + Math.sin(thighAng) * thighLen;
    const kneeY = hipY + Math.cos(thighAng) * thighLen;
    const footX = kneeX + Math.sin(thighAng + kneeAng) * shinLen;
    const footY = kneeY + Math.cos(thighAng + kneeAng) * shinLen;

    const topCol = isBack ? "#95A2AC" : "#BAC5CD";
    const botCol = isBack ? "#6E7B85" : "#8D99A4";

    // Đùi quần soóc xám 3D
    drawCapsuleLimb(ctx, hipX, hipY, kneeX, kneeY, 11.5, topCol, botCol);

    // Cổ chân lông vàng ngắn
    drawCapsuleLimb(ctx, kneeX, kneeY, footX, footY - 2, 8.2, isBack ? "#E6B05A" : "#FAD180", isBack ? "#C98936" : "#DC9A44");

    // Gấu quần soóc xắn tròn ở đầu gối
    const cuffAng = Math.atan2(kneeY - hipY, kneeX - hipX);
    ctx.save();
    ctx.translate(kneeX, kneeY);
    ctx.rotate(cuffAng - Math.PI / 2);
    const cg = ctx.createLinearGradient(-13, -5, 13, 5);
    cg.addColorStop(0, isBack ? "#AAB6C0" : "#CED7DE");
    cg.addColorStop(1, isBack ? "#78858F" : "#9AA6B0");
    ctx.fillStyle = cg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(-13, -5.5, 26, 11, 5.5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Bàn chân tròn
    drawChibiPaw(ctx, footX + 4, footY + 2, (thighAng + kneeAng) * -0.35 + (isBack ? 0.1 : -0.15), thighAng + kneeAng < -0.55);
  }

  function drawBackpack(ctx, x, y, jiggle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.18 + jiggle);

    // Cuốn sổ phác thảo lò xo trắng nhô lên
    ctx.fillStyle = "#FFFDF6";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(2, -32, 26, 30, 5);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#8C7F74";
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(7 + i * 5.2, -31, 2.5, Math.PI, 0);
      ctx.stroke();
    }

    // Bút chì vàng, xanh & cọ vẽ trong ba lô
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    const tools = [
      { ox: 4, oy: -38, rot: -0.25, col: "#4BA3D6" },
      { ox: 12, oy: -42, rot: -0.05, col: "#F7C032" },
      { ox: 20, oy: -36, rot: 0.16, col: "#EA5B52" },
    ];
    tools.forEach((tl) => {
      ctx.save();
      ctx.translate(tl.ox, tl.oy + 22);
      ctx.rotate(tl.rot);
      ctx.fillStyle = tl.col;
      ctx.beginPath();
      ctx.roundRect(-3.8, -22, 7.6, 26, 3);
      ctx.fill();
      ctx.stroke();
      // Ngòi gỗ nhọn
      ctx.fillStyle = "#FFE0B2";
      ctx.beginPath();
      ctx.moveTo(-3.8, -22);
      ctx.lineTo(0, -31);
      ctx.lineTo(3.8, -22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Thân ba lô nâu 3D phồng
    const bg = ctx.createRadialGradient(-6, 8, 4, 12, 20, 34);
    bg.addColorStop(0, "#E0A86F");
    bg.addColorStop(0.65, "#B87A45");
    bg.addColorStop(1, "#8A5328");
    ctx.fillStyle = bg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(-4, -2, 34, 48, 13);
    ctx.fill();
    ctx.stroke();

    // Túi trước đựng 2 tuýp sơn đỏ & vàng
    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath();
    ctx.roundRect(1, 7, 9, 17, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#E53935";
    ctx.fillRect(2, 11, 7, 7);

    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath();
    ctx.roundRect(13, 8, 9, 16, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#F7BE2E";
    ctx.fillRect(14, 12, 7, 6);

    // Nắp túi ngoài bo tròn + khuy gỗ
    const pg = ctx.createLinearGradient(0, 18, 0, 40);
    pg.addColorStop(0, "#E6B47B");
    pg.addColorStop(1, "#A86C3A");
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.roundRect(-2, 19, 26, 22, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#FFE6BA";
    ctx.beginPath();
    ctx.arc(11, 29, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function drawPaintbrush(ctx, x, y, rot, tipColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    // Cán cọ gỗ 3D thuôn đẹp
    const hg = ctx.createLinearGradient(-5, 0, 5, 0);
    hg.addColorStop(0, "#C98D56");
    hg.addColorStop(0.4, "#9A6034");
    hg.addColorStop(1, "#6E3F1E");
    ctx.fillStyle = hg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-3.5, 22);
    ctx.lineTo(-5.8, -36);
    ctx.lineTo(5.8, -36);
    ctx.lineTo(3.5, 22);
    ctx.arc(0, 22, 3.5, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Khoen kim loại bóng 3D
    const fg = ctx.createLinearGradient(-7, -50, 7, -50);
    fg.addColorStop(0, "#B8C2CA");
    fg.addColorStop(0.45, "#F5F8FA");
    fg.addColorStop(1, "#7F8B94");
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.roundRect(-6.8, -50, 13.6, 16, 3);
    ctx.fill();
    ctx.stroke();

    // Lông cọ giọt nước rực rỡ màu sơn
    const brg = ctx.createRadialGradient(-3, -64, 2, 0, -64, 19);
    brg.addColorStop(0, "#FFE266");
    brg.addColorStop(0.48, tipColor || "#FF6D3B");
    brg.addColorStop(1, "#C82B23");
    ctx.fillStyle = brg;
    ctx.beginPath();
    ctx.moveTo(-7, -49);
    ctx.bezierCurveTo(-15, -62, -6, -79, 2, -84);
    ctx.bezierCurveTo(10, -76, 15, -60, 7, -49);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Điểm bóng kính trên đầu cọ
    ctx.fillStyle = "rgba(255, 255, 240, 0.72)";
    ctx.beginPath();
    ctx.ellipse(-2.5, -66, 3.2, 6.5, -0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawWingedLogoMark(ctx, cx, cy, scale) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.fillStyle = "#FFFDF8";
    // Cách điệu sư tử có cánh trắng tối giản của Generali trên ngực áo đỏ
    ctx.beginPath();
    ctx.ellipse(-3, 2, 9, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-11, -3, 4.2, 0, Math.PI * 2);
    ctx.fill();
    // Cánh
    ctx.beginPath();
    ctx.moveTo(-2, -1);
    ctx.lineTo(13, -8);
    ctx.lineTo(9, -3);
    ctx.lineTo(14, -2);
    ctx.lineTo(8, 2);
    ctx.closePath();
    ctx.fill();
    // Cuốn sách nhỏ
    ctx.fillRect(-19, -1, 6, 8);
    ctx.restore();
  }

  /**
   * Vẽ Geni 3D Cartoon Chibi vào bất kỳ Canvas context nào.
   * Điểm gốc (x, y) là GIỮA BÀN CHÂN chạm mặt đất.
   */
  function drawGeni(ctx, x, y, height, opts) {
    const o = opts || {};
    const state = o.state || "idle"; // run | jump | fall | stumble | wave | cheer | guide | idle
    const phase = o.phase || 0;
    const t = o.time || 0;
    const facing = o.facing || 1;
    const sx = o.squashX || 1;
    const sy = o.squashY || 1;
    const paintColor = o.paintColor || "#FF5F36";

    // Chuẩn hóa từ chiều cao vẽ nội bộ ~176px
    const baseScale = (height || 160) / 176;

    // Tính góc các khớp xương theo trạng thái animation
    let bob = 0;
    let bodyTilt = 0;
    let backThigh = -0.35;
    let backKnee = 0.28;
    let frontThigh = 0.42;
    let frontKnee = 0.16;
    let backArmAng = 0.4;
    let frontArmAng = -0.65;
    let brushRot = 0.22;
    let tailWag = Math.sin(t * 5) * 0.14;
    let scarfWave = Math.sin(t * 7) * 0.14;
    let maneBounce = 0;
    let backpackJiggle = 0;
    let blink = false;
    let mouthType = "happy"; // happy | excited | oops

    if (state === "run") {
      bob = -Math.abs(Math.sin(phase)) * 12;
      bodyTilt = 0.14 + Math.cos(phase * 2) * 0.035;
      backThigh = Math.sin(phase) * 0.85;
      backKnee = Math.max(0.08, -Math.cos(phase) * 0.72 + 0.35);
      frontThigh = -Math.sin(phase) * 0.85;
      frontKnee = Math.max(0.08, Math.cos(phase) * 0.72 + 0.35);
      backArmAng = Math.sin(phase) * 0.65;
      frontArmAng = -0.58 - Math.sin(phase) * 0.32;
      brushRot = 0.35 + Math.cos(phase) * 0.14;
      tailWag = Math.sin(phase * 1.1) * 0.24;
      scarfWave = Math.sin(phase * 2) * 0.25;
      maneBounce = Math.abs(Math.cos(phase)) * 0.05;
      backpackJiggle = Math.sin(phase * 2) * 0.07;
      mouthType = "happy";
    } else if (state === "jump") {
      bob = -4;
      bodyTilt = -0.1;
      backThigh = -0.75;
      backKnee = 0.95;
      frontThigh = 0.88;
      frontKnee = 0.55;
      backArmAng = -0.55;
      frontArmAng = -1.35;
      brushRot = -0.15;
      tailWag = -0.3;
      scarfWave = 0.42;
      maneBounce = 0.06;
      backpackJiggle = -0.1;
      mouthType = "excited";
    } else if (state === "fall") {
      bodyTilt = 0.12;
      backThigh = -0.32;
      backKnee = 0.35;
      frontThigh = 0.55;
      frontKnee = 0.18;
      backArmAng = -1.05;
      frontArmAng = -0.95;
      brushRot = -0.25;
      tailWag = -0.45;
      scarfWave = -0.35;
      maneBounce = 0.08;
      mouthType = "excited";
    } else if (state === "stumble") {
      bodyTilt = 0.28 + Math.sin(t * 22) * 0.04;
      backThigh = -0.6;
      backKnee = 0.25;
      frontThigh = 0.65;
      frontKnee = 0.12;
      backArmAng = -1.35;
      frontArmAng = -0.2 + Math.sin(t * 20) * 0.12;
      brushRot = 0.4;
      tailWag = 0.4;
      scarfWave = 0.5;
      blink = true;
      mouthType = "oops";
    } else if (state === "cheer") {
      bob = -Math.abs(Math.sin(t * 6.5)) * 18;
      bodyTilt = Math.sin(t * 6.5) * 0.05;
      backThigh = -0.38;
      backKnee = 0.55;
      frontThigh = 0.38;
      frontKnee = 0.55;
      backArmAng = -1.25 + Math.sin(t * 8) * 0.14;
      frontArmAng = -1.45 - Math.sin(t * 8) * 0.14;
      brushRot = -0.1;
      tailWag = Math.sin(t * 10) * 0.32;
      mouthType = "excited";
    } else if (state === "wave" || state === "guide") {
      bob = Math.sin(t * 2.8) * 4;
      bodyTilt = Math.sin(t * 1.8) * 0.025;
      backThigh = -0.14;
      backKnee = 0.08;
      frontThigh = 0.22;
      frontKnee = 0.12;
      backArmAng = 0.22;
      frontArmAng = state === "wave" ? -1.05 + Math.sin(t * 4.5) * 0.24 : -0.7 + Math.sin(t * 2.5) * 0.1;
      brushRot = 0.12 + Math.sin(t * 4.5) * 0.12;
      blink = Math.sin(t * 1.2) > 0.96;
      mouthType = "happy";
    } else {
      bob = Math.sin(t * 2.6) * 3;
      backThigh = -0.12;
      backKnee = 0.05;
      frontThigh = 0.18;
      frontKnee = 0.05;
      blink = Math.sin(t * 1.1) > 0.965;
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(facing * baseScale * sx, baseScale * sy);
    ctx.translate(0, -48 + bob);
    ctx.rotate(bodyTilt);

    // 1. Đuôi sư tử dài 3D có chỏm đỏ
    ctx.save();
    ctx.translate(-22, -4);
    ctx.rotate(tailWag);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-28, 6, -42, -16, -34, -38);
    ctx.stroke();

    ctx.strokeStyle = "#F5BA5C";
    ctx.lineWidth = 7.4;
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,244,200,0.45)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Chỏm đuôi đỏ cam bồng bềnh
    ctx.translate(-34, -40);
    ctx.rotate(-0.45 + tailWag * 0.6);
    const tg = ctx.createRadialGradient(-2, -6, 2, 0, -4, 15);
    tg.addColorStop(0, "#FF8A4C");
    tg.addColorStop(0.55, "#E0442B");
    tg.addColorStop(1, "#A62018");
    ctx.fillStyle = tg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-12, 2, -10, -14, 0, -19);
    ctx.bezierCurveTo(10, -14, 12, 2, 0, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 2. Ba lô họa sĩ đeo sau lưng
    drawBackpack(ctx, -40, -42, backpackJiggle);

    // 3. Chân sau
    drawChibiLeg(ctx, -9, 10, backThigh, backKnee, true);

    // 4. Tay sau
    const bAx = -18 + Math.sin(backArmAng) * 20;
    const bAy = -24 + Math.cos(backArmAng) * 20;
    drawCapsuleLimb(ctx, -15, -24, bAx, bAy, 8.8, "#F8CA74", "#D8933D");
    ctx.fillStyle = "#E03A31";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(-14, -26, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawChibiPaw(ctx, bAx, bAy, backArmAng * 0.5, false);

    // 5. Chân trước
    drawChibiLeg(ctx, 11, 10, frontThigh, frontKnee, false);

    // 6. Quần soóc xám 3D phần hông
    const shg = ctx.createLinearGradient(-22, -2, 22, 20);
    shg.addColorStop(0, "#BDC8D0");
    shg.addColorStop(1, "#7F8B96");
    ctx.fillStyle = shg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(-22, -2, 46, 20, 10);
    ctx.fill();
    ctx.stroke();

    // 7. Thân áo đỏ Generali 3D tròn mũm mĩm
    const ag = ctx.createRadialGradient(-8, -32, 6, 2, -16, 42);
    ag.addColorStop(0, "#F0564A");
    ag.addColorStop(0.55, "#CE2D24");
    ag.addColorStop(1, "#941A15");
    ctx.fillStyle = ag;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-22, -38);
    ctx.quadraticCurveTo(2, -45, 25, -38);
    ctx.quadraticCurveTo(29, -12, 27, 6);
    ctx.quadraticCurveTo(2, 13, -24, 6);
    ctx.quadraticCurveTo(-28, -12, -22, -38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Highlight sáng ấm trên ngực áo
    ctx.fillStyle = "rgba(255, 215, 200, 0.24)";
    ctx.beginPath();
    ctx.ellipse(-6, -24, 10, 14, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Biểu tượng sư tử có cánh + chữ GENERALI trên áo
    drawWingedLogoMark(ctx, 5, -18, 0.86);
    ctx.fillStyle = "#FFFDF8";
    ctx.font = "800 8.5px 'Nunito', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("GENERALI", 3, -4);

    // 8. Khăn choàng đỏ thương hiệu bay phía sau
    ctx.save();
    ctx.translate(-16, -34);
    ctx.rotate(scarfWave);
    const scg = ctx.createLinearGradient(0, -6, -32, 14);
    scg.addColorStop(0, "#E53D32");
    scg.addColorStop(1, "#A61E18");
    ctx.fillStyle = scg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.quadraticCurveTo(-18, -2, -30, 8);
    ctx.lineTo(-22, 18);
    ctx.quadraticCurveTo(-8, 12, 4, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Vòng khăn trước cổ
    const colG = ctx.createLinearGradient(-22, -44, 24, -26);
    colG.addColorStop(0, "#EE4A3F");
    colG.addColorStop(1, "#A81E18");
    ctx.fillStyle = colG;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-24, -42);
    ctx.quadraticCurveTo(2, -30, 26, -42);
    ctx.quadraticCurveTo(28, -26, 2, -23);
    ctx.quadraticCurveTo(-24, -26, -24, -42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 9. Tay trước cầm cây cọ vẽ lớn!
    const fShoulderX = 20;
    const fShoulderY = -28;
    const fHandX = fShoulderX + Math.cos(frontArmAng) * 26;
    const fHandY = fShoulderY + Math.sin(frontArmAng) * 26;
    drawCapsuleLimb(ctx, fShoulderX, fShoulderY, fHandX, fHandY, 8.8, "#FFE099", "#DC9A42");
    ctx.fillStyle = "#DC342B";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(fShoulderX, fShoulderY, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cọ vẽ gắn ngay bàn tay trước
    drawPaintbrush(ctx, fHandX + 4, fHandY + 4, brushRot, paintColor);
    drawChibiPaw(ctx, fHandX, fHandY, frontArmAng * 0.4, false);

    // 10. ĐẦU CHIBI TO TRÒN (Tỉ lệ Chibi 3D siêu đáng yêu!)
    ctx.save();
    ctx.translate(2, -76);
    ctx.scale(1 + maneBounce * 0.4, 1 - maneBounce * 0.35);

    // Bờm sư tử đỏ cam bông xù 3D có 11 múi mềm
    const mg = ctx.createRadialGradient(-10, -20, 8, 0, 0, 56);
    mg.addColorStop(0, "#FF8A45");
    mg.addColorStop(0.55, "#E04A2B");
    mg.addColorStop(1, "#A62216");
    ctx.fillStyle = mg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    const spikes = 11;
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i * Math.PI) / spikes - Math.PI / 2;
      const r = i % 2 === 0 ? 49 : 39;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r * 0.94 - 2;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.quadraticCurveTo(px * 1.04, py * 1.02, px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ánh sáng rim ấm trên đỉnh bờm
    ctx.strokeStyle = "rgba(255, 214, 148, 0.48)";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(-4, -4, 38, Math.PI * 1.15, Math.PI * 1.8);
    ctx.stroke();

    // Hai tai tròn chibi
    [-31, 31].forEach((ex, i) => {
      ctx.save();
      ctx.translate(ex, -27);
      const eg = ctx.createRadialGradient(i === 0 ? -3 : 3, -4, 2, 0, 0, 14);
      eg.addColorStop(0, "#FFE49F");
      eg.addColorStop(1, "#D8923A");
      ctx.fillStyle = eg;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#F09E88";
      ctx.beginPath();
      ctx.arc(0, 1, 6.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Khuôn mặt 3D tròn bầu bĩnh
    const fg = ctx.createRadialGradient(-8, -12, 6, 2, 2, 42);
    fg.addColorStop(0, "#FFECB5");
    fg.addColorStop(0.65, "#F7C572");
    fg.addColorStop(1, "#DC9740");
    ctx.fillStyle = fg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(2, 3, 35, 31, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Mõm trắng kem nổi khối 3D mềm
    const muzG = ctx.createRadialGradient(6, 12, 3, 8, 16, 20);
    muzG.addColorStop(0, "#FFFDF6");
    muzG.addColorStop(1, "#F4DFB8");
    ctx.fillStyle = muzG;
    ctx.beginPath();
    ctx.ellipse(8, 15, 19, 13.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Má hồng pastel dễ thương
    ctx.fillStyle = "rgba(242, 134, 130, 0.45)";
    ctx.beginPath();
    ctx.ellipse(-18, 11, 8, 5, 0, 0, Math.PI * 2);
    ctx.ellipse(27, 10, 7.5, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Đôi mắt to tròn glossy 3D
    if (blink) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      [-8, 20].forEach((ex) => {
        ctx.beginPath();
        ctx.arc(ex, 0, 7.5, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      });
    } else {
      [-8, 20].forEach((ex, i) => {
        const erx = i === 0 ? 8.2 : 7.8;
        const ery = 9.5;
        ctx.fillStyle = "#FFFDFB";
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(ex, -2, erx, ery, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Tròng nâu hổ phách gradient 3D
        const ig = ctx.createRadialGradient(ex + 1, -2, 1, ex + 1, 0, 7);
        ig.addColorStop(0, "#8B5233");
        ig.addColorStop(0.55, "#4E2A19");
        ig.addColorStop(1, "#2A150B");
        ctx.fillStyle = ig;
        ctx.beginPath();
        ctx.ellipse(ex + 1.4, -1, 5.6, 6.8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Đốm sáng bóng kính kép
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(ex - 0.8, -4.4, 2.5, 0, Math.PI * 2);
        ctx.arc(ex + 3.2, 2.2, 1.3, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Lông mày vui tươi
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-16, -13);
    ctx.quadraticCurveTo(-8, mouthType === "excited" ? -20 : -17, -1, -13);
    ctx.moveTo(12, -13);
    ctx.quadraticCurveTo(20, mouthType === "excited" ? -20 : -17, 27, -12);
    ctx.stroke();

    // Mũi nâu tam giác bóng mượt
    ctx.fillStyle = "#6F3E28";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(1, 8);
    ctx.quadraticCurveTo(8, 5, 15, 8);
    ctx.quadraticCurveTo(12, 14, 8, 14.5);
    ctx.quadraticCurveTo(4, 14, 1, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath();
    ctx.ellipse(6, 8.2, 2.8, 1.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Râu mèo mảnh tinh tế
    ctx.strokeStyle = "rgba(90, 51, 34, 0.55)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-9, 13); ctx.lineTo(-24, 10);
    ctx.moveTo(-10, 17); ctx.lineTo(-24, 18);
    ctx.moveTo(24, 13); ctx.lineTo(38, 10);
    ctx.moveTo(24, 17); ctx.lineTo(38, 18);
    ctx.stroke();

    // Biểu cảm miệng
    if (mouthType === "oops") {
      ctx.fillStyle = "#A93B36";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.ellipse(8, 22, 5.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#F58D88";
      ctx.beginPath();
      ctx.ellipse(8, 25, 3.2, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = "#9C2F2B";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      const mh = mouthType === "excited" ? 13 : 9.5;
      ctx.moveTo(-4, 17.5);
      ctx.quadraticCurveTo(8, 21, 20, 17);
      ctx.quadraticCurveTo(18, 18 + mh, 8, 18 + mh);
      ctx.quadraticCurveTo(-2, 18 + mh, -4, 17.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Lưỡi hồng nhỏ
      ctx.fillStyle = "#F58D88";
      ctx.beginPath();
      ctx.ellipse(8, 16.5 + mh * 0.72, 6.8, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hai răng nanh nhỏ đáng yêu
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath();
      ctx.moveTo(0, 18.5); ctx.lineTo(2.6, 22.5); ctx.lineTo(4.6, 18.8);
      ctx.moveTo(11.4, 18.8); ctx.lineTo(13.6, 22.2); ctx.lineTo(16, 18);
      ctx.fill();
    }

    // Chỏm tóc trán đỏ cam 3D
    const ftg = ctx.createLinearGradient(-4, -36, 16, -18);
    ftg.addColorStop(0, "#FF994D");
    ftg.addColorStop(1, "#D83F26");
    ctx.fillStyle = ftg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-12, -26);
    ctx.quadraticCurveTo(-4, -44, 6, -34);
    ctx.quadraticCurveTo(16, -42, 18, -24);
    ctx.quadraticCurveTo(4, -29, -12, -26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore(); // kết thúc đầu
    ctx.restore(); // kết thúc nhân vật
  }

  // Tạo live canvas animation cho mascot ở tất cả các màn UI (Intro, Hướng dẫn, Modal, Popup chúc mừng...)
  const activePortraits = new Map();
  let portraitRaf = null;
  let portraitSeq = 0;

  function renderPortraitMarkup(pose, size) {
    const id = `geni-3d-cv-${++portraitSeq}`;
    const w = Math.round(size || 160);
    const h = Math.round(w * 1.12);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const mapped =
      pose === "cheer" || pose === "reward" || pose === "celebrate"
        ? "cheer"
        : pose === "wave" || pose === "intro"
          ? "wave"
          : pose === "guide"
            ? "guide"
            : pose === "jump"
              ? "jump"
              : pose === "run"
                ? "run"
                : pose === "stumble"
                  ? "stumble"
                  : "idle";

    // Đăng ký sau khi HTML được chèn vào DOM
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        activePortraits.set(id, { canvas: el, pose: mapped, w, h, dpr });
        ensurePortraitLoop();
      }
    }, 0);

    return `<canvas id="${id}" class="geni-3d-canvas" width="${Math.round(w * dpr)}" height="${Math.round(h * dpr)}" style="width:${w}px;height:${h}px;" aria-label="Mascot Geni 3D Cartoon Chibi"></canvas>`;
  }

  function ensurePortraitLoop() {
    if (portraitRaf) return;
    const tick = (now) => {
      const t = now / 1000;
      for (const [id, item] of activePortraits.entries()) {
        if (!document.body.contains(item.canvas)) {
          activePortraits.delete(id);
          continue;
        }
        const c = item.canvas.getContext("2d");
        c.setTransform(item.dpr, 0, 0, item.dpr, 0, 0);
        c.clearRect(0, 0, item.w, item.h);

        // Bóng mềm dưới chân
        c.save();
        c.fillStyle = "rgba(74, 52, 36, 0.2)";
        c.beginPath();
        c.ellipse(item.w * 0.5, item.h * 0.91, item.w * 0.28, item.h * 0.045, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();

        drawGeni(c, item.w * 0.5, item.h * 0.9, item.h * 0.78, {
          state: item.pose,
          phase: t * 8,
          time: t,
          facing: 1,
        });
      }
      if (activePortraits.size > 0) {
        portraitRaf = requestAnimationFrame(tick);
      } else {
        portraitRaf = null;
      }
    };
    portraitRaf = requestAnimationFrame(tick);
  }

  window.GeniChibi3D = {
    drawGeni,
    renderPortraitMarkup,
  };
})();

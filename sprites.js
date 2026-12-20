// Реалистичная отрисовка зимнего мира и персонажей (Женя и Ульяна)
window.WinterArt = (() => {
  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawBackdrop(ctx, w, h, time, isMobile) {
    const horizonY = isMobile ? h * 0.14 : h * 0.24;

    const sky = ctx.createLinearGradient(0, 0, 0, horizonY + 80);
    sky.addColorStop(0, '#071124');
    sky.addColorStop(0.55, '#112647');
    sky.addColorStop(1, '#1d3b66');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, horizonY + 80);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const auroraX = w * (0.35 + Math.sin(time * 0.00025) * 0.08);
    const aurora = ctx.createRadialGradient(auroraX, horizonY * 0.45, 10, auroraX, horizonY * 0.45, w * 0.48);
    aurora.addColorStop(0, 'rgba(92, 232, 198, 0.16)');
    aurora.addColorStop(0.45, 'rgba(92, 165, 255, 0.10)');
    aurora.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aurora;
    ctx.fillRect(0, 0, w, horizonY + 50);
    ctx.restore();

    const starCount = isMobile ? 42 : 70;
    for (let i = 0; i < starCount; i++) {
      const sx = ((i * 197.3) % 1) * w;
      const sy = ((i * 83.7) % 1) * (horizonY * 0.88);
      const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(time * 0.0014 + i * 1.9));
      const r = (i % 5 === 0) ? 1.7 : 1.0;
      ctx.fillStyle = `rgba(235, 245, 255, ${twinkle * 0.85})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const moonX = w * 0.84;
    const moonY = Math.max(36, horizonY * 0.42);
    const moonGlow = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 72);
    moonGlow.addColorStop(0, 'rgba(255, 246, 212, 0.42)');
    moonGlow.addColorStop(0.4, 'rgba(180, 215, 255, 0.14)');
    moonGlow.addColorStop(1, 'rgba(180, 215, 255, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 72, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff6dc';
    ctx.beginPath();
    ctx.arc(moonX, moonY, isMobile ? 16 : 21, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#25426c';
    ctx.beginPath();
    ctx.moveTo(0, horizonY + 12);
    for (let x = 0; x <= w; x += 20) {
      const y = horizonY - 12 - Math.sin(x * 0.009 + 0.8) * 18 - Math.cos(x * 0.021) * 7;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    const snowGrad = ctx.createLinearGradient(0, horizonY, 0, h);
    snowGrad.addColorStop(0, '#c8dbf2');
    snowGrad.addColorStop(0.28, '#dce9f9');
    snowGrad.addColorStop(0.7, '#d0e2f7');
    snowGrad.addColorStop(1, '#bdd4f0');

    ctx.fillStyle = snowGrad;
    ctx.beginPath();
    ctx.moveTo(0, horizonY + 6);
    for (let x = 0; x <= w; x += 24) {
      const y = horizonY + Math.sin(x * 0.008) * 10 + Math.cos(x * 0.017) * 5;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
    for (let i = 0; i < 6; i++) {
      const dx = ((i * 0.21 + 0.08) % 1) * w;
      const dy = horizonY + 70 + ((i * 0.17) % 0.78) * (h - horizonY - 90);
      ctx.beginPath();
      ctx.ellipse(dx, dy, isMobile ? 95 : 165, isMobile ? 28 : 42, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCabin(ctx, x, y, scale, time) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgba(25, 50, 88, 0.24)';
    ctx.beginPath();
    ctx.ellipse(0, 14, 34, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 4; i++) {
      const t = ((time * 0.0005 + i * 0.25) % 1);
      const sx = 14 + Math.sin(t * 5 + i) * 6;
      const sy = -36 - t * 34;
      ctx.fillStyle = `rgba(235, 244, 255, ${(1 - t) * 0.35})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 4 + t * 7, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#5c4038';
    ctx.fillRect(10, -36, 8, 16);

    ctx.fillStyle = '#5a3a2c';
    ctx.fillRect(-24, -14, 48, 28);
    ctx.fillStyle = '#472d22';
    ctx.fillRect(-24, -14, 16, 28);

    ctx.fillStyle = '#314461';
    ctx.beginPath();
    ctx.moveTo(-30, -12);
    ctx.lineTo(0, -34);
    ctx.lineTo(30, -12);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#f4f9ff';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-29, -12);
    ctx.lineTo(0, -34);
    ctx.lineTo(29, -12);
    ctx.stroke();

    const glow = ctx.createRadialGradient(4, 0, 2, 4, 4, 36);
    glow.addColorStop(0, 'rgba(255, 206, 112, 0.55)');
    glow.addColorStop(1, 'rgba(255, 190, 90, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(4, 2, 36, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffd57a';
    ctx.fillRect(-4, -6, 10, 10);
    ctx.fillRect(10, -6, 8, 10);
    ctx.strokeStyle = '#472d22';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(-4, -6, 10, 10);
    ctx.strokeRect(10, -6, 8, 10);

    ctx.restore();
  }

  function drawTree(ctx, x, y, scale, seed, time) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const sway = Math.sin(time * 0.001 + seed) * 1.1;

    ctx.fillStyle = 'rgba(32, 60, 102, 0.22)';
    ctx.beginPath();
    ctx.ellipse(4, 4, 20, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4a3328';
    ctx.fillRect(-3.5, -6, 7, 11);

    const tiers = [
      { y: -6, w: 22, h: 20, c1: '#174038', c2: '#1f5449' },
      { y: -19, w: 17, h: 19, c1: '#1a4a40', c2: '#246355' },
      { y: -31, w: 12, h: 17, c1: '#1e564a', c2: '#2b7363' }
    ];

    tiers.forEach((t, idx) => {
      const s = sway * (idx + 1) * 0.45;
      ctx.fillStyle = t.c1;
      ctx.beginPath();
      ctx.moveTo(s, t.y - t.h);
      ctx.lineTo(-t.w, t.y);
      ctx.lineTo(0, t.y + 3);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = t.c2;
      ctx.beginPath();
      ctx.moveTo(s, t.y - t.h);
      ctx.lineTo(t.w, t.y);
      ctx.lineTo(0, t.y + 3);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#edf5ff';
      ctx.beginPath();
      ctx.moveTo(s, t.y - t.h);
      ctx.lineTo(-t.w * 0.62, t.y - t.h * 0.36);
      ctx.quadraticCurveTo(-t.w * 0.25, t.y - t.h * 0.2, s * 0.4, t.y - t.h * 0.42);
      ctx.quadraticCurveTo(t.w * 0.3, t.y - t.h * 0.18, t.w * 0.64, t.y - t.h * 0.36);
      ctx.closePath();
      ctx.fill();
    });

    ctx.restore();
  }

  function drawLamp(ctx, x, y, scale, time) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const pulse = 0.92 + 0.08 * Math.sin(time * 0.004 + x);

    const snowLight = ctx.createRadialGradient(0, 2, 2, 0, 2, 42 * pulse);
    snowLight.addColorStop(0, 'rgba(255, 212, 128, 0.38)');
    snowLight.addColorStop(0.55, 'rgba(255, 195, 100, 0.12)');
    snowLight.addColorStop(1, 'rgba(255, 195, 100, 0)');
    ctx.fillStyle = snowLight;
    ctx.beginPath();
    ctx.ellipse(0, 2, 42 * pulse, 18 * pulse, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#222b3d';
    ctx.fillRect(-2, -36, 4, 38);
    ctx.fillRect(-5, -2, 10, 4);

    const halo = ctx.createRadialGradient(0, -39, 2, 0, -39, 34 * pulse);
    halo.addColorStop(0, 'rgba(255, 232, 165, 0.85)');
    halo.addColorStop(0.4, 'rgba(255, 196, 95, 0.28)');
    halo.addColorStop(1, 'rgba(255, 180, 75, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, -39, 34 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff2c4';
    ctx.beginPath();
    ctx.moveTo(-4, -34);
    ctx.lineTo(-5.5, -43);
    ctx.lineTo(5.5, -43);
    ctx.lineTo(4, -34);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#1b2333';
    ctx.beginPath();
    ctx.moveTo(-7, -43);
    ctx.lineTo(0, -49);
    ctx.lineTo(7, -43);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f2f7ff';
    ctx.beginPath();
    ctx.arc(0, -47.5, 3, Math.PI, 0);
    ctx.fill();

    ctx.restore();
  }

  function drawSnowman(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgba(30, 56, 96, 0.2)';
    ctx.beginPath();
    ctx.ellipse(2, 3, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    const bodyGrad = ctx.createRadialGradient(-3, -10, 2, 0, -8, 13);
    bodyGrad.addColorStop(0, '#ffffff');
    bodyGrad.addColorStop(1, '#bdd3ee');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(0, -8, 10.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, -21, 7.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#d9445c';
    drawRoundedRect(ctx, -6.5, -16, 13, 3.6, 2);
    ctx.fill();
    ctx.fillRect(2, -15, 3.2, 8);

    ctx.fillStyle = '#1b2434';
    ctx.beginPath();
    ctx.arc(-2.5, -22.5, 1.1, 0, Math.PI * 2);
    ctx.arc(2.5, -22.5, 1.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f58231';
    ctx.beginPath();
    ctx.moveTo(0, -21);
    ctx.lineTo(7, -19.5);
    ctx.lineTo(0, -19);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawSnowTrail(ctx, samples) {
    if (!samples || samples.length < 2) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 34;
    ctx.beginPath();
    samples.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.stroke();

    ctx.strokeStyle = '#9bb8db';
    ctx.lineWidth = 24;
    ctx.beginPath();
    samples.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.stroke();

    ctx.strokeStyle = 'rgba(220, 236, 255, 0.52)';
    ctx.lineWidth = 14;
    ctx.setLineDash([12, 16]);
    ctx.beginPath();
    samples.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.stroke();

    ctx.restore();
  }

  function drawCheckpoint(ctx, node, state, time) {
    const { x, y, shortName, index } = node;
    const { visited, current, hovered, isNext, photoCount = 0, hasVoice = false, isReal = false } = state;

    ctx.save();
    ctx.translate(x, y);

    if (visited || current || isNext || hovered) {
      const pulse = 0.85 + 0.15 * Math.sin(time * 0.005 + index);
      const color = current
        ? 'rgba(255, 107, 139, 0.45)'
        : visited
          ? 'rgba(255, 212, 121, 0.36)'
          : 'rgba(130, 200, 255, 0.42)';
      const r = hovered ? 32 : 26 * pulse;
      const g = ctx.createRadialGradient(0, 0, 2, 0, 0, r);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, 2, r, r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(20, 42, 78, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 5, 15, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    const bounce = hovered ? -3 : (isNext ? Math.sin(time * 0.005) * 2 : 0);
    ctx.translate(0, bounce);

    const boxColor = visited ? '#d94c6a' : (current ? '#ff6584' : (isReal ? '#2c6e78' : '#335382'));
    const lidColor = visited ? '#ef5d7c' : (current ? '#ff7c97' : (isReal ? '#388a96' : '#43699e'));
    const ribbonColor = visited || current || isReal ? '#ffd87a' : '#b7d4f5';

    ctx.fillStyle = boxColor;
    drawRoundedRect(ctx, -11, -12, 22, 16, 3);
    ctx.fill();

    ctx.fillStyle = lidColor;
    drawRoundedRect(ctx, -12.5, -16, 25, 6, 2.5);
    ctx.fill();

    ctx.fillStyle = ribbonColor;
    ctx.fillRect(-2.2, -16, 4.4, 20);
    ctx.beginPath();
    ctx.ellipse(-4, -18, 4.2, 2.5, -0.35, 0, Math.PI * 2);
    ctx.ellipse(4, -18, 4.2, 2.5, 0.35, 0, Math.PI * 2);
    ctx.fill();

    if (visited) {
      ctx.fillStyle = '#2ecc71';
      ctx.beginPath();
      ctx.arc(11, -15, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(8.6, -15);
      ctx.lineTo(10.4, -13.2);
      ctx.lineTo(13.6, -16.8);
      ctx.stroke();
    } else if (photoCount > 0 && isReal) {
      const txt = photoCount > 99 ? '99+' : String(photoCount);
      ctx.font = '800 9px Nunito, sans-serif';
      const bw = Math.max(13, ctx.measureText(txt).width + 6);
      ctx.fillStyle = '#ffd479';
      drawRoundedRect(ctx, 11 - bw / 2, -21, bw, 12, 6);
      ctx.fill();
      ctx.fillStyle = '#182438';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, 11, -14.7);
    }

    if (hasVoice) {
      ctx.fillStyle = '#4ee8c2';
      ctx.beginPath();
      ctx.arc(-11, -15, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0e1d36';
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    ctx.translate(0, -bounce);
    ctx.font = '800 11px Nunito, sans-serif';
    const label = shortName;
    const tw = ctx.measureText(label).width;
    const pw = tw + 14;
    ctx.fillStyle = current ? 'rgba(255, 93, 132, 0.94)' : 'rgba(13, 25, 48, 0.86)';
    drawRoundedRect(ctx, -pw / 2, 10, pw, 18, 9);
    ctx.fill();
    ctx.strokeStyle = visited ? 'rgba(255, 212, 121, 0.6)' : (isReal ? 'rgba(100, 224, 214, 0.6)' : 'rgba(255, 255, 255, 0.18)');
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, 19.5);

    ctx.restore();
  }

  function drawFinalGift(ctx, node, unlocked, hovered, time) {
    const { x, y } = node;
    ctx.save();
    ctx.translate(x, y);

    const pulse = 0.88 + 0.12 * Math.sin(time * 0.004);
    const glow = ctx.createRadialGradient(0, -6, 4, 0, -6, unlocked ? 44 * pulse : 28);
    glow.addColorStop(0, unlocked ? 'rgba(255, 110, 145, 0.65)' : 'rgba(155, 185, 230, 0.25)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -6, unlocked ? 44 * pulse : 28, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(20, 38, 70, 0.3)';
    ctx.beginPath();
    ctx.ellipse(0, 7, 20, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    const lift = hovered ? -4 : Math.sin(time * 0.004) * 2;
    ctx.translate(0, lift);

    ctx.fillStyle = unlocked ? '#e63963' : '#4a5c7a';
    drawRoundedRect(ctx, -16, -18, 32, 23, 4);
    ctx.fill();

    ctx.fillStyle = unlocked ? '#ff547d' : '#5e7396';
    drawRoundedRect(ctx, -18, -24, 36, 8, 3);
    ctx.fill();

    ctx.fillStyle = '#ffd978';
    ctx.fillRect(-3, -24, 6, 29);
    ctx.fillRect(-16, -10, 32, 4.5);
    ctx.beginPath();
    ctx.ellipse(-6, -27, 6.5, 3.6, -0.35, 0, Math.PI * 2);
    ctx.ellipse(6, -27, 6.5, 3.6, 0.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, -lift);
    ctx.font = '800 11px Nunito, sans-serif';
    const label = unlocked ? '❤️ Финал' : '🔒 Финал';
    const pw = ctx.measureText(label).width + 16;
    ctx.fillStyle = unlocked ? 'rgba(230, 57, 99, 0.94)' : 'rgba(15, 25, 45, 0.85)';
    drawRoundedRect(ctx, -pw / 2, 12, pw, 19, 9.5);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, 22);

    if (unlocked) {
      for (let i = 0; i < 4; i++) {
        const ang = time * 0.0018 + (i * Math.PI) / 2;
        const sx = Math.cos(ang) * 28;
        const sy = -10 + Math.sin(ang) * 14;
        const alpha = 0.45 + 0.55 * Math.abs(Math.sin(time * 0.004 + i));
        ctx.fillStyle = `rgba(255, 228, 138, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawCharacter(ctx, person, x, y, dir, walkPhase, isWalking, time, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    const charScale = (person === 'ulyana' ? 0.94 : 1.02) * scale;
    ctx.scale(charScale, charScale);

    const bob = isWalking ? Math.abs(Math.sin(walkPhase)) * -3.2 : Math.sin(time * 0.0035 + (person === 'ulyana' ? 1.2 : 0)) * 0.8;
    const legSwing = isWalking ? Math.sin(walkPhase) * 4.5 : 0;
    const armSwing = isWalking ? -Math.sin(walkPhase) * 3.5 : 0;
    const blink = (Math.floor((time + (person === 'ulyana' ? 1700 : 0)) / 3600) !== Math.floor((time + (person === 'ulyana' ? 1700 : 0) + 120) / 3600));

    ctx.fillStyle = 'rgba(22, 44, 80, 0.3)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 12, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(0, bob);
    if (dir < 0) ctx.scale(-1, 1);

    ctx.strokeStyle = '#1b2230';
    ctx.lineWidth = 4.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-3.5, -13);
    ctx.lineTo(-3.5 - legSwing * 0.7, -2);
    ctx.moveTo(3.5, -13);
    ctx.lineTo(3.5 + legSwing * 0.7, -2);
    ctx.stroke();

    ctx.fillStyle = '#12161f';
    ctx.beginPath();
    ctx.ellipse(-3.5 - legSwing * 0.7 + 1, -1, 4.2, 2.3, 0, 0, Math.PI * 2);
    ctx.ellipse(3.5 + legSwing * 0.7 + 1, -1, 4.2, 2.3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#141821';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(5, -24);
    ctx.lineTo(7 + armSwing * 0.8, -15);
    ctx.stroke();

    const jacketGrad = ctx.createLinearGradient(-9, -28, 9, -11);
    jacketGrad.addColorStop(0, '#2a303d');
    jacketGrad.addColorStop(0.5, '#191d26');
    jacketGrad.addColorStop(1, '#10131a');
    ctx.fillStyle = jacketGrad;
    drawRoundedRect(ctx, -9.5, -28, 19, 17, 6);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-8.5, -22);
    ctx.lineTo(8.5, -22);
    ctx.moveTo(-8.5, -16.5);
    ctx.lineTo(8.5, -16.5);
    ctx.stroke();

    ctx.fillStyle = '#171b24';
    drawRoundedRect(ctx, -8.5, -31, 17, 6, 3);
    ctx.fill();

    if (person === 'ulyana') {
      const scarfSway = Math.sin(time * 0.005 + walkPhase * 0.5) * 1.6;
      ctx.fillStyle = '#7e8896';
      drawRoundedRect(ctx, -8.5, -30, 17, 5.2, 2.5);
      ctx.fill();
      ctx.fillStyle = '#8b95a3';
      drawRoundedRect(ctx, -6.5 + scarfSway * 0.3, -26, 4.8, 11, 1.5);
      ctx.fill();
      drawRoundedRect(ctx, 2.2 + scarfSway * 0.5, -26, 4.5, 9.5, 1.5);
      ctx.fill();
      ctx.strokeStyle = 'rgba(240, 246, 255, 0.72)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-6, -28); ctx.lineTo(6, -28);
      ctx.moveTo(-4, -26); ctx.lineTo(-4 + scarfSway * 0.3, -16);
      ctx.moveTo(4.2, -26); ctx.lineTo(4.2 + scarfSway * 0.5, -17);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(38, 46, 60, 0.5)';
      ctx.beginPath();
      ctx.moveTo(-6.5, -21); ctx.lineTo(-1.8, -21);
      ctx.moveTo(2.2, -21); ctx.lineTo(6.6, -21);
      ctx.stroke();
    }

    ctx.strokeStyle = '#1d222e';
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.moveTo(-6, -24);
    ctx.lineTo(-7.5 - armSwing * 0.8, -15);
    ctx.stroke();

    ctx.fillStyle = '#f2cbb7';
    ctx.beginPath();
    ctx.arc(-7.5 - armSwing * 0.8, -14.2, 2, 0, Math.PI * 2);
    ctx.fill();

    if (person === 'ulyana') {
      ctx.fillStyle = '#73543d';
      ctx.beginPath();
      ctx.moveTo(-10, -41);
      ctx.quadraticCurveTo(-11.5, -31, -9.5, -24);
      ctx.lineTo(9.5, -24);
      ctx.quadraticCurveTo(11.5, -31, 10, -41);
      ctx.closePath();
      ctx.fill();
    }

    const faceGrad = ctx.createRadialGradient(-2, -41, 2, 0, -39, 10.5);
    faceGrad.addColorStop(0, '#ffe3d3');
    faceGrad.addColorStop(1, '#ecc1ab');
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.ellipse(0, -39, 9.2, 9.8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 128, 148, 0.34)';
    ctx.beginPath();
    ctx.ellipse(-4.6, -36.5, 2.3, 1.3, 0, 0, Math.PI * 2);
    ctx.ellipse(4.8, -36.5, 2.3, 1.3, 0, 0, Math.PI * 2);
    ctx.fill();

    const eyeY = -39.2;
    const eyeColor = person === 'ulyana' ? '#4a3222' : '#3a463d';
    if (blink) {
      ctx.strokeStyle = '#3c2a24';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-4.8, eyeY); ctx.lineTo(-1.8, eyeY);
      ctx.moveTo(2.0, eyeY); ctx.lineTo(5.0, eyeY);
      ctx.stroke();
    } else {
      ctx.fillStyle = eyeColor;
      ctx.beginPath();
      ctx.arc(-3.2, eyeY, 1.5, 0, Math.PI * 2);
      ctx.arc(3.5, eyeY, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(-2.7, eyeY - 0.5, 0.55, 0, Math.PI * 2);
      ctx.arc(4.0, eyeY - 0.5, 0.55, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = '#9c5a52';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0.3, -35.8, 2.4, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    if (person === 'zhenya') {
      const hairGrad = ctx.createLinearGradient(-10, -51, 10, -39);
      hairGrad.addColorStop(0, '#9a7554');
      hairGrad.addColorStop(0.55, '#7e5c40');
      hairGrad.addColorStop(1, '#5d422d');
      ctx.fillStyle = hairGrad;

      ctx.beginPath();
      ctx.arc(0, -41.5, 10.2, Math.PI * 0.92, Math.PI * 2.08);
      ctx.lineTo(10, -39);
      ctx.lineTo(6.5, -42.5);
      ctx.lineTo(4.2, -39.2);
      ctx.lineTo(1.2, -42.6);
      ctx.lineTo(-1.5, -39.0);
      ctx.lineTo(-4.8, -42.2);
      ctx.lineTo(-7.5, -39.4);
      ctx.lineTo(-10.2, -41);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(-2, -49.5, 6.2, 3.2, -0.15, 0, Math.PI * 2);
      ctx.ellipse(3.5, -49.2, 5.2, 2.8, 0.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const hairGrad = ctx.createLinearGradient(-10, -50, 10, -28);
      hairGrad.addColorStop(0, '#9c7758');
      hairGrad.addColorStop(0.5, '#7f5d42');
      hairGrad.addColorStop(1, '#634631');
      ctx.fillStyle = hairGrad;

      ctx.beginPath();
      ctx.arc(0, -41.5, 10.2, Math.PI * 0.96, Math.PI * 2.04);
      ctx.quadraticCurveTo(10.6, -33, 8.6, -24.5);
      ctx.lineTo(6.0, -25.5);
      ctx.quadraticCurveTo(7.4, -34, 5.2, -42.2);
      ctx.quadraticCurveTo(0.8, -44.8, -0.4, -46.8);
      ctx.quadraticCurveTo(-2.5, -44.2, -6.2, -42.0);
      ctx.quadraticCurveTo(-7.6, -34, -6.2, -25.5);
      ctx.lineTo(-9.0, -24.5);
      ctx.quadraticCurveTo(-10.8, -33, -10.2, -41.5);
      ctx.closePath();
      ctx.fill();
    }

    const breathCycle = ((time * 0.001 + (person === 'ulyana' ? 2.1 : 0)) % 4.2);
    if (breathCycle < 1.1) {
      const bt = breathCycle / 1.1;
      ctx.fillStyle = `rgba(240, 248, 255, ${(1 - bt) * 0.45})`;
      ctx.beginPath();
      ctx.arc(4 + bt * 7, -35 - bt * 5, 2.2 + bt * 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    const name = person === 'ulyana' ? 'Ульяна' : 'Женя';
    ctx.font = '800 10.5px Nunito, sans-serif';
    const nw = ctx.measureText(name).width + 12;
    ctx.fillStyle = 'rgba(10, 20, 40, 0.78)';
    drawRoundedRect(ctx, -nw / 2, -68 + bob, nw, 16, 8);
    ctx.fill();
    ctx.fillStyle = person === 'ulyana' ? '#ffd5e0' : '#d2e7ff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name, 0, -59.5 + bob);

    ctx.restore();
  }

  return {
    drawBackdrop,
    drawCabin,
    drawTree,
    drawLamp,
    drawSnowman,
    drawSnowTrail,
    drawCheckpoint,
    drawFinalGift,
    drawCharacter
  };
})();

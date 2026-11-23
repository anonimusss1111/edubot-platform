/**
 * EDUBOT PLATFORM - ULTRA-REALISTIC CELESTIAL STARFIELD & COSMOS ENGINE
 * Professional 60fps canvas engine with multi-depth stellar populations,
 * optical diffraction spikes, stellar scintillation, ethereal nebula clouds,
 * and high-velocity meteor shooting stars.
 */

// Navigation helper preserved for backward compatibility
function btmGo(page, btnId) {
  document.querySelectorAll('.btm-btn').forEach(function (b) { b.classList.remove('on'); });
  var el = document.getElementById(btnId);
  if (el) el.classList.add('on');
  if (typeof showPage === 'function') showPage(page, null);
}

(function () {
  'use strict';

  var canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  var W = 0, H = 0, dpr = 1;
  var distantStars = [];
  var midStars = [];
  var brightStars = [];
  var nebulae = [];
  var meteors = [];
  var sparks = [];

  var mouseX = 0, mouseY = 0, targetMouseX = 0, targetMouseY = 0;
  var lastTime = performance.now();
  var meteorTimer = 0;
  var nextMeteorInterval = 2200; // ms
  var isVisible = true;

  // Realistic spectral stellar colors (Harvard spectral classification)
  var SPECTRAL_COLORS = [
    { r: 255, g: 255, b: 255, name: 'A-type Diamond' },
    { r: 215, g: 230, b: 255, name: 'B-type Blue-White' },
    { r: 180, g: 215, b: 255, name: 'O-type Deep Cyan-Blue' },
    { r: 255, g: 244, b: 214, name: 'F-type Soft White' },
    { r: 255, g: 228, b: 165, name: 'G-type Solar Gold' },
    { r: 255, g: 200, b: 130, name: 'K-type Warm Topaz' }
  ];

  function randomSpectralColor() {
    var pick = Math.random();
    if (pick < 0.45) return SPECTRAL_COLORS[0]; // Diamond white is most common
    if (pick < 0.70) return SPECTRAL_COLORS[1]; // Blue-white
    if (pick < 0.85) return SPECTRAL_COLORS[2]; // Deep cyan-blue
    if (pick < 0.93) return SPECTRAL_COLORS[4]; // Solar gold
    return SPECTRAL_COLORS[5]; // Warm topaz
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    initCosmos();
  }

  function initCosmos() {
    // 1. Distant Micro Stars (Deep Field)
    distantStars = [];
    var distantCount = Math.floor((W * H) / 3800);
    for (var i = 0; i < distantCount; i++) {
      distantStars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 0.55 + 0.25,
        alphaBase: Math.random() * 0.4 + 0.15,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.015 + 0.005,
        color: randomSpectralColor(),
        driftX: (Math.random() - 0.5) * 0.03,
        driftY: (Math.random() - 0.5) * 0.03
      });
    }

    // 2. Mid-Field Stellar Population
    midStars = [];
    var midCount = Math.floor((W * H) / 9500);
    for (var j = 0; j < midCount; j++) {
      midStars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 0.75 + 0.65,
        alphaBase: Math.random() * 0.45 + 0.35,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.03 + 0.012,
        color: randomSpectralColor(),
        driftX: (Math.random() - 0.5) * 0.06,
        driftY: (Math.random() - 0.5) * 0.06
      });
    }

    // 3. Bright Major Stars (Alpha/Beta Stars with Diffraction Spikes & Flare)
    brightStars = [];
    var brightCount = Math.max(12, Math.floor((W * H) / 38000));
    for (var k = 0; k < brightCount; k++) {
      brightStars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 0.8 + 1.4,
        glowR: Math.random() * 12 + 10,
        spikeLen: Math.random() * 10 + 9,
        alphaBase: Math.random() * 0.3 + 0.65,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.04 + 0.018,
        color: randomSpectralColor(),
        spikeAngle: (Math.random() - 0.5) * 0.3, // slight natural orientation tilt
        driftX: (Math.random() - 0.5) * 0.09,
        driftY: (Math.random() - 0.5) * 0.09
      });
    }

    // 4. Ethereal Cosmic Nebulae
    nebulae = [
      {
        x: W * 0.22,
        y: H * 0.28,
        rx: W * 0.38,
        ry: H * 0.32,
        color: '99, 102, 241', // Deep Indigo Nebula
        maxAlpha: 0.048,
        phase: 0,
        speed: 0.0006
      },
      {
        x: W * 0.78,
        y: H * 0.68,
        rx: W * 0.42,
        ry: H * 0.36,
        color: '147, 51, 234', // Cosmic Violet Nebula
        maxAlpha: 0.042,
        phase: 2.1,
        speed: 0.0005
      },
      {
        x: W * 0.50,
        y: H * 0.12,
        rx: W * 0.35,
        ry: H * 0.25,
        color: '6, 182, 212', // Cyan Stellar Cradle
        maxAlpha: 0.032,
        phase: 4.2,
        speed: 0.0007
      }
    ];
  }

  // Meteor Spawner
  function spawnMeteor() {
    var startFromTop = Math.random() < 0.65;
    var startX = startFromTop ? Math.random() * (W * 0.85) : -30;
    var startY = startFromTop ? -20 : Math.random() * (H * 0.45);

    var angle = (Math.PI / 180) * (Math.random() * 14 + 28); // 28° to 42° realistic meteor trajectory
    var speed = Math.random() * 11 + 13; // fast astronomical entry speed
    var length = Math.random() * 110 + 130; // tail length
    var thickness = Math.random() * 1.6 + 1.2;

    var colorPick = Math.random();
    var color = colorPick < 0.5
      ? '255, 255, 255'
      : colorPick < 0.8
        ? '180, 230, 255'
        : '255, 220, 150';

    meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: length,
      thickness: thickness,
      color: color,
      life: 1.0,
      decay: Math.random() * 0.012 + 0.014
    });
  }

  // Draw 4-point optical diffraction cross spikes
  function drawDiffractionSpikes(x, y, len, width, color, alpha, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    var c = color.r + ',' + color.g + ',' + color.b;

    // Horizontal Spike
    var gradH = ctx.createLinearGradient(-len, 0, len, 0);
    gradH.addColorStop(0, 'rgba(' + c + ',0)');
    gradH.addColorStop(0.5, 'rgba(' + c + ',' + alpha + ')');
    gradH.addColorStop(1, 'rgba(' + c + ',0)');
    ctx.fillStyle = gradH;
    ctx.fillRect(-len, -width * 0.5, len * 2, width);

    // Vertical Spike
    var gradV = ctx.createLinearGradient(0, -len, 0, len);
    gradV.addColorStop(0, 'rgba(' + c + ',0)');
    gradV.addColorStop(0.5, 'rgba(' + c + ',' + alpha + ')');
    gradV.addColorStop(1, 'rgba(' + c + ',0)');
    ctx.fillStyle = gradV;
    ctx.fillRect(-width * 0.5, -len, width, len * 2);

    ctx.restore();
  }

  // Main Render Frame
  function render(now) {
    if (!isVisible) {
      requestAnimationFrame(render);
      return;
    }

    var dt = Math.min(now - lastTime, 64);
    lastTime = now;

    // Smooth Parallax Interpolation
    mouseX += (targetMouseX - mouseX) * 0.04;
    mouseY += (targetMouseY - mouseY) * 0.04;

    ctx.clearRect(0, 0, W, H);

    // 1. Render Cosmic Nebulae
    for (var n = 0; n < nebulae.length; n++) {
      var neb = nebulae[n];
      neb.phase += neb.speed * dt;
      var currentAlpha = neb.maxAlpha * (0.85 + 0.15 * Math.sin(neb.phase));

      var grad = ctx.createRadialGradient(
        neb.x + mouseX * 0.015,
        neb.y + mouseY * 0.015,
        0,
        neb.x + mouseX * 0.015,
        neb.y + mouseY * 0.015,
        Math.max(neb.rx, neb.ry)
      );
      grad.addColorStop(0, 'rgba(' + neb.color + ',' + currentAlpha + ')');
      grad.addColorStop(0.5, 'rgba(' + neb.color + ',' + (currentAlpha * 0.45) + ')');
      grad.addColorStop(1, 'rgba(' + neb.color + ',0)');

      ctx.save();
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(
        neb.x + mouseX * 0.015,
        neb.y + mouseY * 0.015,
        neb.rx,
        neb.ry,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.restore();
    }

    // 2. Render Distant Micro-Stars
    var paraDistX = mouseX * 0.008;
    var paraDistY = mouseY * 0.008;
    for (var i = 0; i < distantStars.length; i++) {
      var s = distantStars[i];
      s.twinklePhase += s.twinkleSpeed;
      s.x += s.driftX;
      s.y += s.driftY;
      if (s.x < -4) s.x = W + 4; else if (s.x > W + 4) s.x = -4;
      if (s.y < -4) s.y = H + 4; else if (s.y > H + 4) s.y = -4;

      var alpha = s.alphaBase * (0.7 + 0.3 * Math.sin(s.twinklePhase));
      ctx.fillStyle = 'rgba(' + s.color.r + ',' + s.color.g + ',' + s.color.b + ',' + alpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(s.x + paraDistX, s.y + paraDistY, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Render Mid-Field Stars
    var paraMidX = mouseX * 0.02;
    var paraMidY = mouseY * 0.02;
    for (var j = 0; j < midStars.length; j++) {
      var m = midStars[j];
      m.twinklePhase += m.twinkleSpeed;
      m.x += m.driftX;
      m.y += m.driftY;
      if (m.x < -4) m.x = W + 4; else if (m.x > W + 4) m.x = -4;
      if (m.y < -4) m.y = H + 4; else if (m.y > H + 4) m.y = -4;

      var mAlpha = m.alphaBase * (0.6 + 0.4 * Math.sin(m.twinklePhase));
      var cr = m.color.r, cg = m.color.g, cb = m.color.b;

      // Soft tiny halo
      ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + (mAlpha * 0.25).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(m.x + paraMidX, m.y + paraMidY, m.r * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Sharp core
      ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb + ',' + mAlpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(m.x + paraMidX, m.y + paraMidY, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Render Bright Major Stars with Optical Diffraction Spikes & Volumetric Aura
    var paraBrightX = mouseX * 0.045;
    var paraBrightY = mouseY * 0.045;
    for (var k = 0; k < brightStars.length; k++) {
      var b = brightStars[k];
      b.twinklePhase += b.twinkleSpeed;
      b.x += b.driftX;
      b.y += b.driftY;
      if (b.x < -8) b.x = W + 8; else if (b.x > W + 8) b.x = -8;
      if (b.y < -8) b.y = H + 8; else if (b.y > H + 8) b.y = -8;

      var bTwinkle = 0.55 + 0.45 * Math.sin(b.twinklePhase);
      var bAlpha = b.alphaBase * bTwinkle;
      var bx = b.x + paraBrightX;
      var by = b.y + paraBrightY;
      var col = b.color;
      var rgb = col.r + ',' + col.g + ',' + col.b;

      // Volumetric Glow Aura
      var auraGrad = ctx.createRadialGradient(bx, by, 0, bx, by, b.glowR);
      auraGrad.addColorStop(0, 'rgba(' + rgb + ',' + (bAlpha * 0.85).toFixed(3) + ')');
      auraGrad.addColorStop(0.3, 'rgba(' + rgb + ',' + (bAlpha * 0.35).toFixed(3) + ')');
      auraGrad.addColorStop(1, 'rgba(' + rgb + ',0)');

      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(bx, by, b.glowR, 0, Math.PI * 2);
      ctx.fill();

      // Diffraction Cross Spikes
      var spikeLenNow = b.spikeLen * (0.8 + 0.2 * bTwinkle);
      drawDiffractionSpikes(bx, by, spikeLenNow, 1.2, col, bAlpha * 0.65, b.spikeAngle);

      // Star Core (White-hot Center)
      ctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, bAlpha * 1.3).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Update & Render Meteors (Shooting Stars)
    meteorTimer += dt;
    if (meteorTimer > nextMeteorInterval) {
      meteorTimer = 0;
      nextMeteorInterval = Math.random() * 2600 + 1800; // 1.8s to 4.4s interval
      spawnMeteor();
    }

    for (var mIdx = meteors.length - 1; mIdx >= 0; mIdx--) {
      var met = meteors[mIdx];
      met.x += met.vx;
      met.y += met.vy;
      met.life -= met.decay;

      // Occasional trailing spark
      if (Math.random() < 0.35 && met.life > 0.2) {
        sparks.push({
          x: met.x + (Math.random() - 0.5) * 4,
          y: met.y + (Math.random() - 0.5) * 4,
          r: Math.random() * 1.2 + 0.4,
          color: met.color,
          alpha: met.life * 0.8,
          decay: Math.random() * 0.04 + 0.03
        });
      }

      if (met.life <= 0 || met.x > W + 200 || met.y > H + 200) {
        meteors.splice(mIdx, 1);
        continue;
      }

      var speedMag = Math.sqrt(met.vx * met.vx + met.vy * met.vy);
      var dirX = met.vx / speedMag;
      var dirY = met.vy / speedMag;
      var tailX = met.x - dirX * met.length;
      var tailY = met.y - dirY * met.length;

      var metGrad = ctx.createLinearGradient(tailX, tailY, met.x, met.y);
      metGrad.addColorStop(0, 'rgba(' + met.color + ',0)');
      metGrad.addColorStop(0.7, 'rgba(' + met.color + ',' + (met.life * 0.4).toFixed(3) + ')');
      metGrad.addColorStop(1, 'rgba(255,255,255,' + (met.life * 0.95).toFixed(3) + ')');

      ctx.save();
      ctx.strokeStyle = metGrad;
      ctx.lineWidth = met.thickness * met.life;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(met.x, met.y);
      ctx.stroke();

      // Meteor Head Flare
      var headGrad = ctx.createRadialGradient(met.x, met.y, 0, met.x, met.y, 6);
      headGrad.addColorStop(0, 'rgba(255,255,255,' + met.life.toFixed(3) + ')');
      headGrad.addColorStop(0.4, 'rgba(' + met.color + ',' + (met.life * 0.7).toFixed(3) + ')');
      headGrad.addColorStop(1, 'rgba(' + met.color + ',0)');
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.arc(met.x, met.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 6. Trailing Sparks from Meteors
    for (var sIdx = sparks.length - 1; sIdx >= 0; sIdx--) {
      var sp = sparks[sIdx];
      sp.alpha -= sp.decay;
      if (sp.alpha <= 0) {
        sparks.splice(sIdx, 1);
        continue;
      }
      ctx.fillStyle = 'rgba(' + sp.color + ',' + sp.alpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(render);
  }

  // Interactive mouse tracking
  window.addEventListener('mousemove', function (e) {
    targetMouseX = (e.clientX - W * 0.5);
    targetMouseY = (e.clientY - H * 0.5);
  }, { passive: true });

  window.addEventListener('resize', resize);

  document.addEventListener('visibilitychange', function () {
    isVisible = !document.hidden;
    if (isVisible) lastTime = performance.now();
  });

  // Start engine
  resize();
  requestAnimationFrame(render);
})();

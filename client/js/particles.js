/**
 * EDUBOT PLATFORM - ULTRA-REALISTIC CELESTIAL NIGHT SKY & GALAXY ENGINE
 * Masterpiece canvas engine:
 * - 600+ crisp pinpoint micro-stars (sub-pixel, Harvard spectral classification)
 * - Authentic atmospheric scintillation (individual sine-phase twinkling)
 * - Only 7-9 prominent anchor stars with delicate, hairline optical glints (no ugly blurry blobs)
 * - Subtle astronomical constellation geometry
 * - Deep-space ethereal cosmic nebula mist (smooth organic gradients)
 * - Razor-sharp, needle-thin shooting stars (meteors) with authentic tapered ion trails
 * - Smooth physics-damped 3D cursor parallax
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
  var microStars = [];
  var midStars = [];
  var focalStars = [];
  var constellations = [];
  var nebulae = [];
  var meteors = [];
  var sparks = [];

  var mouseX = 0, mouseY = 0, targetMouseX = 0, targetMouseY = 0;
  var lastTime = performance.now();
  var meteorTimer = 0;
  var nextMeteorInterval = 3800; // ms between shooting stars
  var isVisible = true;

  // Real Harvard spectral colors (temperature & luminosity)
  var SPECTRAL = [
    { r: 255, g: 255, b: 255 }, // Pure Diamond White (A-type)
    { r: 215, g: 232, b: 255 }, // Icy Blue / Sirius (B-type)
    { r: 190, g: 220, b: 255 }, // Deep Cyan Blue (O-type)
    { r: 255, g: 246, b: 220 }, // Soft Sunlit White (F-type)
    { r: 255, g: 232, b: 185 }, // Solar Gold (G-type)
    { r: 255, g: 210, b: 160 }  // Warm Amber / Betelgeuse (K-type)
  ];

  function getSpectralColor() {
    var p = Math.random();
    if (p < 0.45) return SPECTRAL[0]; // Diamond white
    if (p < 0.70) return SPECTRAL[1]; // Icy blue
    if (p < 0.83) return SPECTRAL[2]; // Cyan blue
    if (p < 0.92) return SPECTRAL[3]; // Soft white
    if (p < 0.97) return SPECTRAL[4]; // Solar gold
    return SPECTRAL[5];              // Warm amber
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
    var area = W * H;

    // 1. Deep Galactic Micro-Star Field (Point stars - crisp, sub-pixel, rich)
    microStars = [];
    var microCount = Math.floor(area / 1800); // ~500 to 800 stars
    for (var i = 0; i < microCount; i++) {
      microStars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 0.45 + 0.35, // 0.35px - 0.8px (needle sharp)
        baseAlpha: Math.random() * 0.5 + 0.15,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.02 + 0.006,
        color: getSpectralColor(),
        dx: (Math.random() - 0.5) * 0.02,
        dy: (Math.random() - 0.5) * 0.02
      });
    }

    // 2. Mid Stellar Population (Real sparkling stars)
    midStars = [];
    var midCount = Math.floor(area / 6500); // ~140 to 200 stars
    for (var j = 0; j < midCount; j++) {
      midStars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 0.45 + 0.75, // 0.75px - 1.2px
        baseAlpha: Math.random() * 0.45 + 0.45,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.035 + 0.012,
        color: getSpectralColor(),
        dx: (Math.random() - 0.5) * 0.04,
        dy: (Math.random() - 0.5) * 0.04
      });
    }

    // 3. Focal Major Stars (Only 7-9 prominent stars across entire screen)
    focalStars = [];
    var focalCount = Math.min(9, Math.max(6, Math.floor(area / 90000)));
    for (var k = 0; k < focalCount; k++) {
      focalStars.push({
        x: Math.random() * (W * 0.9) + (W * 0.05),
        y: Math.random() * (H * 0.85) + (H * 0.05),
        r: Math.random() * 0.3 + 1.25, // 1.25px - 1.55px core
        haloR: Math.random() * 2 + 4.5, // Subtle 4.5px - 6.5px halo (NO big blurry blobs!)
        spikeLen: Math.random() * 3 + 6.5, // 6.5px - 9.5px hairline glint
        baseAlpha: Math.random() * 0.25 + 0.70,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.04 + 0.02,
        color: getSpectralColor(),
        angle: (Math.random() - 0.5) * 0.25,
        dx: (Math.random() - 0.5) * 0.05,
        dy: (Math.random() - 0.5) * 0.05
      });
    }

    // 4. Subtle Astronomical Constellation Lines (Pairs among focal & mid stars)
    constellations = [];
    var pool = focalStars.concat(midStars.slice(0, 15));
    for (var a = 0; a < pool.length; a++) {
      for (var b = a + 1; b < pool.length; b++) {
        var distSq = (pool[a].x - pool[b].x) * (pool[a].x - pool[b].x) +
                     (pool[a].y - pool[b].y) * (pool[a].y - pool[b].y);
        // Connect only close natural pairs (between 80px and 170px)
        if (distSq > 6400 && distSq < 28900 && constellations.length < 8) {
          constellations.push({
            p1: pool[a],
            p2: pool[b],
            alpha: Math.random() * 0.06 + 0.05
          });
        }
      }
    }

    // 5. Deep Space Organic Cosmic Nebulae (Silky, ethereal ambient dust)
    nebulae = [
      {
        x: W * 0.25,
        y: H * 0.30,
        rx: W * 0.40,
        ry: H * 0.32,
        color: '99, 102, 241', // Deep interstellar violet
        maxAlpha: 0.035,
        phase: 0,
        speed: 0.0004
      },
      {
        x: W * 0.75,
        y: H * 0.65,
        rx: W * 0.42,
        ry: H * 0.35,
        color: '147, 51, 234', // Cosmic purple
        maxAlpha: 0.028,
        phase: 2.3,
        speed: 0.00035
      },
      {
        x: W * 0.52,
        y: H * 0.15,
        rx: W * 0.32,
        ry: H * 0.22,
        color: '6, 182, 212',  // Cyan stardust cradle
        maxAlpha: 0.022,
        phase: 4.1,
        speed: 0.00045
      }
    ];
  }

  // Realistic Meteor Spawner
  function spawnMeteor() {
    var startTop = Math.random() < 0.60;
    var sx = startTop ? Math.random() * (W * 0.8) : -20;
    var sy = startTop ? -20 : Math.random() * (H * 0.4);

    // Natural entry trajectory: 28° to 38°
    var angle = (Math.PI / 180) * (Math.random() * 10 + 28);
    var speed = Math.random() * 8 + 18; // Fast, realistic speed (18-26 px/frame)
    var length = Math.random() * 80 + 130; // 130px - 210px needle streak

    var cPick = Math.random();
    var color = cPick < 0.55
      ? '255, 255, 255'
      : cPick < 0.82
        ? '195, 230, 255'
        : '255, 235, 180';

    meteors.push({
      x: sx,
      y: sy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: length,
      color: color,
      life: 1.0,
      decay: Math.random() * 0.018 + 0.022 // vanishes cleanly in ~0.5s
    });
  }

  // Delicate Hairline Glint for Focal Stars (0.5px line width, no blocky rectangles!)
  function drawDelicateGlint(x, y, len, col, alpha, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    var c = col.r + ',' + col.g + ',' + col.b;

    ctx.lineWidth = 0.5;
    ctx.lineCap = 'round';

    // Horizontal Glint Line
    var gradH = ctx.createLinearGradient(-len, 0, len, 0);
    gradH.addColorStop(0, 'rgba(' + c + ',0)');
    gradH.addColorStop(0.5, 'rgba(' + c + ',' + (alpha * 0.55).toFixed(3) + ')');
    gradH.addColorStop(1, 'rgba(' + c + ',0)');
    ctx.strokeStyle = gradH;
    ctx.beginPath();
    ctx.moveTo(-len, 0);
    ctx.lineTo(len, 0);
    ctx.stroke();

    // Vertical Glint Line
    var gradV = ctx.createLinearGradient(0, -len, 0, len);
    gradV.addColorStop(0, 'rgba(' + c + ',0)');
    gradV.addColorStop(0.5, 'rgba(' + c + ',' + (alpha * 0.55).toFixed(3) + ')');
    gradV.addColorStop(1, 'rgba(' + c + ',0)');
    ctx.strokeStyle = gradV;
    ctx.beginPath();
    ctx.moveTo(0, -len);
    ctx.lineTo(0, len);
    ctx.stroke();

    ctx.restore();
  }

  // Master Render Loop
  function render(now) {
    if (!isVisible) {
      requestAnimationFrame(render);
      return;
    }

    var dt = Math.min(now - lastTime, 64);
    lastTime = now;

    // Smooth inertia-damped mouse parallax
    mouseX += (targetMouseX - mouseX) * 0.04;
    mouseY += (targetMouseY - mouseY) * 0.04;

    ctx.clearRect(0, 0, W, H);

    // 1. Cosmic Nebulae (Deep space ethereal dust)
    for (var n = 0; n < nebulae.length; n++) {
      var neb = nebulae[n];
      neb.phase += neb.speed * dt;
      var curAlpha = neb.maxAlpha * (0.85 + 0.15 * Math.sin(neb.phase));
      var nx = neb.x + mouseX * 0.01;
      var ny = neb.y + mouseY * 0.01;
      var maxR = Math.max(neb.rx, neb.ry);

      var nGrad = ctx.createRadialGradient(nx, ny, 0, nx, ny, maxR);
      nGrad.addColorStop(0, 'rgba(' + neb.color + ',' + curAlpha.toFixed(4) + ')');
      nGrad.addColorStop(0.55, 'rgba(' + neb.color + ',' + (curAlpha * 0.35).toFixed(4) + ')');
      nGrad.addColorStop(1, 'rgba(' + neb.color + ',0)');

      ctx.save();
      ctx.fillStyle = nGrad;
      ctx.beginPath();
      ctx.ellipse(nx, ny, neb.rx, neb.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Astronomical Constellation Lines
    ctx.save();
    ctx.lineWidth = 0.5;
    for (var cIdx = 0; cIdx < constellations.length; cIdx++) {
      var line = constellations[cIdx];
      var lx1 = line.p1.x + mouseX * 0.025;
      var ly1 = line.p1.y + mouseY * 0.025;
      var lx2 = line.p2.x + mouseX * 0.025;
      var ly2 = line.p2.y + mouseY * 0.025;

      ctx.strokeStyle = 'rgba(147, 197, 253,' + line.alpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.moveTo(lx1, ly1);
      ctx.lineTo(lx2, ly2);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Deep Galactic Micro-Star Field (Distant layer: crisp, sub-pixel dots)
    var pDistX = mouseX * 0.006;
    var pDistY = mouseY * 0.006;
    for (var i = 0; i < microStars.length; i++) {
      var s = microStars[i];
      s.twinklePhase += s.twinkleSpeed;
      s.x += s.dx;
      s.y += s.dy;
      if (s.x < -2) s.x = W + 2; else if (s.x > W + 2) s.x = -2;
      if (s.y < -2) s.y = H + 2; else if (s.y > H + 2) s.y = -2;

      // Subtle, pleasant twinkle
      var sAlpha = s.baseAlpha * (0.75 + 0.25 * Math.sin(s.twinklePhase));
      ctx.fillStyle = 'rgba(' + s.color.r + ',' + s.color.g + ',' + s.color.b + ',' + sAlpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(s.x + pDistX, s.y + pDistY, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Mid Stellar Population (Sparkling celestial diamonds)
    var pMidX = mouseX * 0.016;
    var pMidY = mouseY * 0.016;
    for (var j = 0; j < midStars.length; j++) {
      var m = midStars[j];
      m.twinklePhase += m.twinkleSpeed;
      m.x += m.dx;
      m.y += m.dy;
      if (m.x < -3) m.x = W + 3; else if (m.x > W + 3) m.x = -3;
      if (m.y < -3) m.y = H + 3; else if (m.y > H + 3) m.y = -3;

      var mTwinkle = 0.65 + 0.35 * Math.sin(m.twinklePhase);
      var mAlpha = m.baseAlpha * mTwinkle;
      var mx = m.x + pMidX;
      var my = m.y + pMidY;
      var col = m.color;

      // Crisp pinpoint core
      ctx.fillStyle = 'rgba(' + col.r + ',' + col.g + ',' + col.b + ',' + mAlpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Focal Major Stars (Only 7-9 stars with subtle halo & delicate glint)
    var pFocalX = mouseX * 0.032;
    var pFocalY = mouseY * 0.032;
    for (var k = 0; k < focalStars.length; k++) {
      var f = focalStars[k];
      f.twinklePhase += f.twinkleSpeed;
      f.x += f.dx;
      f.y += f.dy;
      if (f.x < -6) f.x = W + 6; else if (f.x > W + 6) f.x = -6;
      if (f.y < -6) f.y = H + 6; else if (f.y > H + 6) f.y = -6;

      var fTwinkle = 0.60 + 0.40 * Math.sin(f.twinklePhase);
      var fAlpha = f.baseAlpha * fTwinkle;
      var fx = f.x + pFocalX;
      var fy = f.y + pFocalY;
      var fCol = f.color;
      var rgb = fCol.r + ',' + fCol.g + ',' + fCol.b;

      // Soft, small realistic halo (ONLY 4.5px - 6.5px, NOT 22px!)
      var haloGrad = ctx.createRadialGradient(fx, fy, 0, fx, fy, f.haloR);
      haloGrad.addColorStop(0, 'rgba(' + rgb + ',' + (fAlpha * 0.28).toFixed(3) + ')');
      haloGrad.addColorStop(0.6, 'rgba(' + rgb + ',' + (fAlpha * 0.08).toFixed(3) + ')');
      haloGrad.addColorStop(1, 'rgba(' + rgb + ',0)');

      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(fx, fy, f.haloR, 0, Math.PI * 2);
      ctx.fill();

      // Sharp, glowing star core
      ctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, fAlpha * 1.15).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(fx, fy, f.r, 0, Math.PI * 2);
      ctx.fill();

      // Hairline optical glint (delicate, only when star shines bright)
      if (fTwinkle > 0.72) {
        var glintAlpha = (fTwinkle - 0.72) / 0.28 * fAlpha;
        drawDelicateGlint(fx, fy, f.spikeLen, fCol, glintAlpha, f.angle);
      }
    }

    // 6. Meteors (Needle-thin, fast shooting stars)
    meteorTimer += dt;
    if (meteorTimer > nextMeteorInterval) {
      meteorTimer = 0;
      nextMeteorInterval = Math.random() * 3200 + 2600; // every 2.6s - 5.8s
      spawnMeteor();
    }

    for (var mIdx = meteors.length - 1; mIdx >= 0; mIdx--) {
      var met = meteors[mIdx];
      met.x += met.vx;
      met.y += met.vy;
      met.life -= met.decay;

      // Faint stardust ember
      if (Math.random() < 0.25 && met.life > 0.25) {
        sparks.push({
          x: met.x + (Math.random() - 0.5) * 2,
          y: met.y + (Math.random() - 0.5) * 2,
          r: Math.random() * 0.6 + 0.3,
          color: met.color,
          alpha: met.life * 0.6,
          decay: Math.random() * 0.05 + 0.04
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

      // Needle-thin gradient streak
      var metGrad = ctx.createLinearGradient(tailX, tailY, met.x, met.y);
      metGrad.addColorStop(0, 'rgba(' + met.color + ',0)');
      metGrad.addColorStop(0.75, 'rgba(' + met.color + ',' + (met.life * 0.35).toFixed(3) + ')');
      metGrad.addColorStop(1, 'rgba(255,255,255,' + (met.life * 0.90).toFixed(3) + ')');

      ctx.save();
      ctx.strokeStyle = metGrad;
      ctx.lineWidth = 1.0 * met.life; // Needle thin (1px)
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(met.x, met.y);
      ctx.stroke();

      // Tiny blazing head
      ctx.fillStyle = 'rgba(255,255,255,' + (met.life * 0.95).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(met.x, met.y, 1.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 7. Trailing Sparks from Meteors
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

  // Smooth mouse move listener
  window.addEventListener('mousemove', function (e) {
    targetMouseX = (e.clientX - W * 0.5);
    targetMouseY = (e.clientY - H * 0.5);
  }, { passive: true });

  window.addEventListener('resize', resize);

  document.addEventListener('visibilitychange', function () {
    isVisible = !document.hidden;
    if (isVisible) lastTime = performance.now();
  });

  // Launch engine
  resize();
  requestAnimationFrame(render);
})();

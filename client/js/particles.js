/**
 * EDUBOT PLATFORM - PRO AI NEURAL PLEXUS & QUANTUM AURORA ENGINE
 * Cutting-edge Silicon Valley tech aesthetic:
 * - Fluid Lissajous Quantum Aurora Mesh (Electric Violet, Cyber Cyan, Royal Indigo, Emerald)
 * - 3D Interactive AI Neural Synapse Network (floating nodes, dynamic vector links)
 * - Synaptic Data Pulses traveling along neural connections (live AI brain firing)
 * - Interactive Magnetic Cursor Gravity Field with dynamic cyber tentacles
 * - Ambient Quantum Data Sparks with Brownian motion
 * - Pure 60fps canvas performance with Retina DPR scaling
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
  var nodes = [];
  var pulses = [];
  var sparks = [];
  var mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false, radius: 210 };
  var lastTime = performance.now();
  var isVisible = true;

  // Modern AI Cyber Color Palette
  var PALETTE = [
    { r: 99, g: 102, b: 241, hex: '#6366f1' },  // Indigo Synapse
    { r: 6, g: 182, b: 212, hex: '#06b6d4' },   // Cyber Cyan
    { r: 168, g: 85, b: 247, hex: '#a855f7' },  // Electric Violet
    { r: 16, g: 185, b: 129, hex: '#10b981' }   // Quantum Emerald
  ];

  // Quantum Aurora Fluid Orbs
  var auroraOrbs = [
    { x: 0.25, y: 0.30, rx: 0.42, ry: 0.34, r: 99, g: 102, b: 241, alpha: 0.055, speedX: 0.00035, speedY: 0.00045, pX: 0, pY: 1.2 },
    { x: 0.75, y: 0.65, rx: 0.45, ry: 0.38, r: 168, g: 85, b: 247, alpha: 0.048, speedX: 0.00040, speedY: 0.00030, pX: 2.1, pY: 0.5 },
    { x: 0.50, y: 0.15, rx: 0.35, ry: 0.28, r: 6, g: 182, b: 212, alpha: 0.038, speedX: 0.00048, speedY: 0.00038, pX: 4.3, pY: 3.1 },
    { x: 0.82, y: 0.22, rx: 0.30, ry: 0.25, r: 16, g: 185, b: 129, alpha: 0.028, speedX: 0.00032, speedY: 0.00050, pX: 1.5, pY: 2.7 }
  ];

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

    initPlexus();
  }

  function initPlexus() {
    nodes = [];
    pulses = [];
    sparks = [];

    // Optimal density for premium clean AI look
    var count = Math.min(130, Math.max(65, Math.floor((W * H) / 13500)));

    for (var i = 0; i < count; i++) {
      var col = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      var z = Math.random() * 0.8 + 0.6; // 3D depth layer
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        ox: 0,
        oy: 0,
        vx: (Math.random() - 0.5) * 0.45 * z,
        vy: (Math.random() - 0.5) * 0.45 * z,
        baseR: (Math.random() * 1.2 + 1.2) * z,
        z: z,
        color: col,
        pulseVal: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.035 + 0.015,
        energy: 0
      });
    }

    // Floating Quantum Sparks
    var sparkCount = Math.floor(count * 0.4);
    for (var s = 0; s < sparkCount; s++) {
      sparks.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -Math.random() * 0.35 - 0.15,
        r: Math.random() * 1.0 + 0.5,
        alpha: Math.random() * 0.45 + 0.2,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)]
      });
    }
  }

  // Spawn dynamic data pulse between two connected nodes
  function triggerPulse(n1, n2) {
    if (pulses.length > 25) return;
    pulses.push({
      n1: n1,
      n2: n2,
      t: 0,
      speed: Math.random() * 0.03 + 0.02,
      color: n1.color
    });
  }

  function render(now) {
    if (!isVisible) {
      requestAnimationFrame(render);
      return;
    }

    var dt = Math.min(now - lastTime, 64);
    lastTime = now;

    // Smooth cursor interpolation
    if (mouse.active) {
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
    }

    ctx.clearRect(0, 0, W, H);

    // ==========================================
    // 1. QUANTUM AURORA FLUID MESH
    // ==========================================
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (var a = 0; a < auroraOrbs.length; a++) {
      var orb = auroraOrbs[a];
      orb.pX += orb.speedX * dt;
      orb.pY += orb.speedY * dt;

      var ox = (orb.x + Math.sin(orb.pX) * 0.14) * W;
      var oy = (orb.y + Math.cos(orb.pY) * 0.14) * H;
      var orx = orb.rx * W;
      var ory = orb.ry * H;
      var maxOr = Math.max(orx, ory);

      var aGrad = ctx.createRadialGradient(ox, oy, 0, ox, oy, maxOr);
      var rgb = orb.r + ',' + orb.g + ',' + orb.b;
      var curAlpha = orb.alpha * (0.85 + 0.15 * Math.sin(orb.pX * 1.5));

      aGrad.addColorStop(0, 'rgba(' + rgb + ',' + curAlpha.toFixed(4) + ')');
      aGrad.addColorStop(0.5, 'rgba(' + rgb + ',' + (curAlpha * 0.38).toFixed(4) + ')');
      aGrad.addColorStop(1, 'rgba(' + rgb + ',0)');

      ctx.fillStyle = aGrad;
      ctx.beginPath();
      ctx.ellipse(ox, oy, orx, ory, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // ==========================================
    // 2. UPDATE & DRAW QUANTUM SPARKS
    // ==========================================
    for (var sIdx = 0; sIdx < sparks.length; sIdx++) {
      var sp = sparks[sIdx];
      sp.x += sp.vx;
      sp.y += sp.vy;
      if (sp.y < -5) {
        sp.y = H + 5;
        sp.x = Math.random() * W;
      }
      if (sp.x < -5) sp.x = W + 5; else if (sp.x > W + 5) sp.x = -5;

      ctx.fillStyle = 'rgba(' + sp.color.r + ',' + sp.color.g + ',' + sp.color.b + ',' + sp.alpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // ==========================================
    // 3. UPDATE NODES & PHYSICS
    // ==========================================
    var connectDist = 135;
    var connectDistSq = connectDist * connectDist;

    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      // Gentle bounds bounce
      if (n.x < 10) { n.x = 10; n.vx *= -1; }
      else if (n.x > W - 10) { n.x = W - 10; n.vx *= -1; }
      if (n.y < 10) { n.y = 10; n.vy *= -1; }
      else if (n.y > H - 10) { n.y = H - 10; n.vy *= -1; }

      // Mouse interactive magnetic attraction
      if (mouse.active) {
        var mdx = mouse.x - n.x;
        var mdy = mouse.y - n.y;
        var mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < mouse.radius && mdist > 1) {
          var mFactor = (1 - mdist / mouse.radius) * 0.45;
          n.x += (mdx / mdist) * mFactor * 2.2;
          n.y += (mdy / mdist) * mFactor * 2.2;
          n.energy = Math.min(1, n.energy + 0.08);
        }
      }

      n.energy *= 0.95; // decay energy
      n.pulseVal += n.pulseSpeed;
    }

    // ==========================================
    // 4. DRAW SYNAPTIC CONNECTION WEB
    // ==========================================
    for (var aIdx = 0; aIdx < nodes.length; aIdx++) {
      var na = nodes[aIdx];
      for (var bIdx = aIdx + 1; bIdx < nodes.length; bIdx++) {
        var nb = nodes[bIdx];
        var dx = na.x - nb.x;
        var dy = na.y - nb.y;
        var dSq = dx * dx + dy * dy;

        if (dSq < connectDistSq) {
          var dist = Math.sqrt(dSq);
          var lineRatio = 1 - dist / connectDist;
          var lineAlpha = lineRatio * 0.22 * (na.z + nb.z) * 0.5;

          // If nodes have active energy, glow brighter
          if (na.energy > 0.1 || nb.energy > 0.1) {
            lineAlpha += (na.energy + nb.energy) * 0.25;
          }

          var lineGrad = ctx.createLinearGradient(na.x, na.y, nb.x, nb.y);
          lineGrad.addColorStop(0, 'rgba(' + na.color.r + ',' + na.color.g + ',' + na.color.b + ',' + lineAlpha.toFixed(3) + ')');
          lineGrad.addColorStop(1, 'rgba(' + nb.color.r + ',' + nb.color.g + ',' + nb.color.b + ',' + lineAlpha.toFixed(3) + ')');

          ctx.strokeStyle = lineGrad;
          ctx.lineWidth = lineRatio * 1.1;
          ctx.beginPath();
          ctx.moveTo(na.x, na.y);
          ctx.lineTo(nb.x, nb.y);
          ctx.stroke();

          // Spontaneous synaptic data pulse
          if (Math.random() < 0.0006 && lineRatio > 0.55) {
            triggerPulse(na, nb);
          }
        }
      }

      // Mouse-to-node magnetic web connections
      if (mouse.active) {
        var cdx = mouse.x - na.x;
        var cdy = mouse.y - na.y;
        var cdist = Math.sqrt(cdx * cdx + cdy * cdy);
        if (cdist < mouse.radius) {
          var cRatio = 1 - cdist / mouse.radius;
          ctx.strokeStyle = 'rgba(6, 182, 212,' + (cRatio * 0.32).toFixed(3) + ')';
          ctx.lineWidth = cRatio * 1.3;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(na.x, na.y);
          ctx.stroke();
        }
      }
    }

    // ==========================================
    // 5. UPDATE & DRAW SYNAPTIC DATA PULSES
    // ==========================================
    for (var pIdx = pulses.length - 1; pIdx >= 0; pIdx--) {
      var pulse = pulses[pIdx];
      pulse.t += pulse.speed;
      if (pulse.t >= 1) {
        pulses.splice(pIdx, 1);
        continue;
      }

      var px = pulse.n1.x + (pulse.n2.x - pulse.n1.x) * pulse.t;
      var py = pulse.n1.y + (pulse.n2.y - pulse.n1.y) * pulse.t;
      var pCol = pulse.color;
      var pAlpha = Math.sin(pulse.t * Math.PI) * 0.95;

      // Pulse Glow
      var pGrad = ctx.createRadialGradient(px, py, 0, px, py, 6);
      pGrad.addColorStop(0, 'rgba(255,255,255,' + pAlpha.toFixed(3) + ')');
      pGrad.addColorStop(0.4, 'rgba(' + pCol.r + ',' + pCol.g + ',' + pCol.b + ',' + (pAlpha * 0.8).toFixed(3) + ')');
      pGrad.addColorStop(1, 'rgba(' + pCol.r + ',' + pCol.g + ',' + pCol.b + ',0)');

      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();

      // Sharp pulse core
      ctx.fillStyle = 'rgba(255,255,255,' + pAlpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(px, py, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // ==========================================
    // 6. DRAW NEURAL NODES (BEADS OF AI INTELLIGENCE)
    // ==========================================
    for (var k = 0; k < nodes.length; k++) {
      var node = nodes[k];
      var pulseMod = 0.85 + 0.15 * Math.sin(node.pulseVal);
      var curR = (node.baseR + node.energy * 1.5) * pulseMod;
      var nRgb = node.color.r + ',' + node.color.g + ',' + node.color.b;
      var nodeAlpha = (0.55 + node.energy * 0.45) * node.z;

      // Soft Luminous Glow
      var glowRad = curR * 3.8;
      var nGlow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, glowRad);
      nGlow.addColorStop(0, 'rgba(' + nRgb + ',' + (nodeAlpha * 0.75).toFixed(3) + ')');
      nGlow.addColorStop(0.4, 'rgba(' + nRgb + ',' + (nodeAlpha * 0.25).toFixed(3) + ')');
      nGlow.addColorStop(1, 'rgba(' + nRgb + ',0)');

      ctx.fillStyle = nGlow;
      ctx.beginPath();
      ctx.arc(node.x, node.y, glowRad, 0, Math.PI * 2);
      ctx.fill();

      // Core Node Bead
      ctx.fillStyle = 'rgba(' + nRgb + ',' + Math.min(1, nodeAlpha * 1.2).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(node.x, node.y, curR, 0, Math.PI * 2);
      ctx.fill();

      // White-hot center for 3D glassy realism
      ctx.fillStyle = 'rgba(255,255,255,' + (nodeAlpha * 0.85).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(node.x, node.y, curR * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(render);
  }

  // Interactive mouse events
  window.addEventListener('mousemove', function (e) {
    mouse.active = true;
    mouse.tx = e.clientX;
    mouse.ty = e.clientY;
    if (mouse.x < 0) {
      mouse.x = mouse.tx;
      mouse.y = mouse.ty;
    }
  }, { passive: true });

  window.addEventListener('mouseleave', function () {
    mouse.active = false;
    mouse.tx = -9999;
    mouse.ty = -9999;
  });

  window.addEventListener('click', function (e) {
    // Rippling shockwave to nearby nodes on click
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var d = Math.sqrt((e.clientX - n.x) * (e.clientX - n.x) + (e.clientY - n.y) * (e.clientY - n.y));
      if (d < 250) {
        n.energy = 1.0;
        var angle = Math.atan2(n.y - e.clientY, n.x - e.clientX);
        n.vx += Math.cos(angle) * 1.5;
        n.vy += Math.sin(angle) * 1.5;
      }
    }
  });

  window.addEventListener('resize', resize);

  document.addEventListener('visibilitychange', function () {
    isVisible = !document.hidden;
    if (isVisible) lastTime = performance.now();
  });

  // Launch engine
  resize();
  requestAnimationFrame(render);
})();

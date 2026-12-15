/* ==========================================================
   Haji Collection
   1. Image fallback if a logo image fails to load
   2. (removed)
   3. Gold spotlight that follows the pointer on cards
   4. Call rows: copy the number on desktop, dial on phones
   5. Logo leans toward the pointer (desktop only); tap the logo to set the hanger swinging again
   6. Canvas: gold dust, needle-and-thread cursor trail, tap sparks
   ========================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- 1. Image fallback ---------- */
  function showFallback(img) {
    if (img.dataset.failed) return;
    img.dataset.failed = "true";

    var label = img.getAttribute("data-fallback") || "";
    if (!label) {
      img.style.display = "none";
      return;
    }

    var box = document.createElement("div");
    box.className = "img-fallback " + img.className;
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", img.alt);
    box.textContent = label;
    img.replaceWith(box);
  }

  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    img.addEventListener("error", function () {
      showFallback(img);
    });
    if (img.complete && img.naturalWidth === 0) {
      showFallback(img);
    }
  });

  var cards = document.querySelectorAll(".link-card");

  /* ---------- 3. Spotlight on cards ---------- */
  if (finePointer) {
    cards.forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  /* ---------- 4. Call rows ---------- */
  document.querySelectorAll("[data-call]").forEach(function (row) {
    var label = row.querySelector(".num");
    var original = label.textContent;
    var timer = null;

    row.addEventListener("click", function (e) {
      if (!finePointer) return; // phones: let tel: open the dialer

      e.preventDefault(); // desktops can't place calls, so copy instead
      var number = row.getAttribute("data-call");

      function done() {
        label.textContent = "Number copied";
        clearTimeout(timer);
        timer = setTimeout(function () {
          label.textContent = original;
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(number).then(done, function () {
          window.location.href = row.href;
        });
      } else {
        window.location.href = row.href;
      }
    });
  });

  /* ---------- 5. Monogram tilt ---------- */
  var crest = document.getElementById("crest");
  if (crest && finePointer && !reduceMotion) {
    var ticking = false;
    window.addEventListener("pointermove", function (e) {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
        var y = (e.clientY / window.innerHeight - 0.5) * 2;
        crest.style.transform = "rotateY(" + x * 10 + "deg) rotateX(" + -y * 7 + "deg)";
        ticking = false;
      });
    });
    document.addEventListener("pointerleave", function () {
      crest.style.transform = "";
    });
  }

  /* ---------- 5b. Tap the logo: the hanger swings again ---------- */
  var swing = document.querySelector(".swing");
  if (crest && swing && !reduceMotion) {
    crest.style.cursor = "pointer";
    crest.addEventListener("pointerdown", function () {
      swing.style.animation = "none";
      void swing.offsetWidth; // restart the animation
      swing.style.animation = "hang 2.4s ease-out both, idle 8s ease-in-out 2.4s infinite";
    });
  }

  /* ---------- 6. Canvas effects ---------- */
  var canvas = document.getElementById("fx");
  if (!canvas || reduceMotion) return;

  var ctx = canvas.getContext("2d");
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w = 0;
  var h = 0;
  var specks = [];
  var COUNT = window.innerWidth < 640 ? 24 : 38;
  var raf = null;

  // cursor thread
  var TRAIL_MAX = 24;
  var trail = [];
  var head = null;
  var target = null;
  var lastMove = 0;

  // sparks from taps
  var sparks = [];

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeSpeck(startAnywhere) {
    return {
      x: Math.random() * w,
      y: startAnywhere ? Math.random() * h : h + 10,
      r: 0.8 + Math.random() * 1.9,
      vy: 0.12 + Math.random() * 0.3,
      sway: 8 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.8,
      tw: Math.random() * Math.PI * 2,
      star: Math.random() < 0.16
    };
  }

  function init() {
    resize();
    specks = [];
    for (var i = 0; i < COUNT; i++) specks.push(makeSpeck(true));
  }

  // four-point star, the shape of the sparkle in the logo
  function drawStar(x, y, r) {
    var k = r * 0.28;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x + k, y - k, x + r, y);
    ctx.quadraticCurveTo(x + k, y + k, x, y + r);
    ctx.quadraticCurveTo(x - k, y + k, x - r, y);
    ctx.quadraticCurveTo(x - k, y - k, x, y - r);
    ctx.fill();
  }

  function burst(x, y) {
    for (var i = 0; i < 12; i++) {
      var a = Math.random() * Math.PI * 2;
      var s = 1.2 + Math.random() * 2.6;
      sparks.push({
        x: x,
        y: y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 0.6,
        life: 1,
        r: 2 + Math.random() * 3
      });
    }
  }

  function frame(t) {
    ctx.clearRect(0, 0, w, h);
    var s = t / 1000;
    var i;

    /* gold dust */
    ctx.shadowColor = "rgba(239, 208, 138, 0.9)";
    ctx.shadowBlur = 6;
    for (i = 0; i < specks.length; i++) {
      var p = specks[i];
      p.y -= p.vy;
      if (p.y < -10) specks[i] = p = makeSpeck(false);

      var x = p.x + Math.sin(s * p.speed + p.phase) * p.sway;
      var a = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(s * 1.6 + p.tw));
      ctx.fillStyle = "rgba(214, 177, 100, " + a.toFixed(3) + ")";

      if (p.star) {
        drawStar(x, p.y, p.r * 2.6);
      } else {
        ctx.beginPath();
        ctx.arc(x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* needle-and-thread trail */
    if (target) {
      if (!head) head = { x: target.x, y: target.y };
      head.x += (target.x - head.x) * 0.32;
      head.y += (target.y - head.y) * 0.32;
    }
    var moving = t - lastMove < 120;
    if (head && moving) {
      trail.push({ x: head.x, y: head.y });
      if (trail.length > TRAIL_MAX) trail.shift();
    } else if (trail.length) {
      trail.shift();
    }

    if (trail.length > 2) {
      ctx.shadowBlur = 8;
      ctx.lineCap = "round";
      for (i = 1; i < trail.length; i++) {
        var f = i / trail.length;
        ctx.strokeStyle = "rgba(239, 208, 138, " + (f * 0.7).toFixed(3) + ")";
        ctx.lineWidth = 0.6 + f * 2;
        ctx.beginPath();
        ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
        ctx.lineTo(trail[i].x, trail[i].y);
        ctx.stroke();
      }
      // the needle tip
      var tip = trail[trail.length - 1];
      ctx.fillStyle = "rgba(255, 241, 201, 0.95)";
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    /* sparks */
    ctx.shadowBlur = 8;
    for (i = sparks.length - 1; i >= 0; i--) {
      var sp = sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vx *= 0.96;
      sp.vy = sp.vy * 0.96 + 0.04;
      sp.life -= 0.022;
      if (sp.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.fillStyle = "rgba(255, 232, 170, " + sp.life.toFixed(3) + ")";
      drawStar(sp.x, sp.y, sp.r * (0.6 + sp.life));
    }

    raf = window.requestAnimationFrame(frame);
  }

  function start() {
    if (!raf) raf = window.requestAnimationFrame(frame);
  }

  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = null;
  }

  if (finePointer) {
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      target = { x: e.clientX, y: e.clientY };
      lastMove = performance.now();
    });
  }

  cards.forEach(function (card) {
    card.addEventListener("pointerdown", function (e) {
      burst(e.clientX, e.clientY);
    });
  });
  if (crest) {
    crest.addEventListener("pointerdown", function (e) {
      burst(e.clientX, e.clientY);
    });
  }

  init();
  start();

  window.addEventListener("resize", init);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });
})();

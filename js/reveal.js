/* ============================================================
   THE HEARTSPACE — Reveal & Effects (reveal.js)
   ------------------------------------------------------------
   Gentle, intentional motion (per the brand's design language):
     • scroll-reveal        — fade/rise elements as they enter view
     • parallax             — soft depth on [data-parallax] images
     • image fallback       — if a photo 404s, show a brand gradient
     • count-up             — animate stat numbers
   All motion is disabled automatically for users who prefer
   reduced motion.
   ============================================================ */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Scroll reveal ---------- */
  HS.initReveal = function () {
    var els = document.querySelectorAll("[data-reveal]");
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-revealed"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = entry.target.getAttribute("data-reveal-delay") || 0;
          entry.target.style.transitionDelay = delay + "ms";
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  };

  /* ---------- Parallax ---------- */
  HS.initParallax = function () {
    if (reduce) return;
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    if (!items.length) return;
    var ticking = false;
    function update() {
      var vh = window.innerHeight;
      items.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0.15;
        var offset = (rect.top - vh / 2) * speed;
        el.style.transform = "translate3d(0," + offset.toFixed(1) + "px,0)";
      });
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  };

  /* ---------- Image fallback ----------
     Any <img data-fallback> that fails to load is replaced by a
     soft plum→gold gradient so the composition never collapses. */
  HS.applyImageFallbacks = function (scope) {
    (scope || document).querySelectorAll("img[data-fallback]").forEach(function (img) {
      if (img.__fbBound) return;
      img.__fbBound = true;
      var fail = function () {
        var host = img.parentElement;
        if (host) host.classList.add("img-failed");
        img.style.visibility = "hidden";
      };
      if (img.complete && img.naturalWidth === 0) fail();
      img.addEventListener("error", fail);
    });
  };

  /* ---------- Count-up numbers ---------- */
  HS.initCountUp = function () {
    var nums = document.querySelectorAll("[data-count]");
    if (!nums.length) return;
    if (reduce || !("IntersectionObserver" in window)) {
      nums.forEach(function (n) { n.textContent = n.getAttribute("data-count"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseFloat(el.getAttribute("data-count"));
        var suffix = el.getAttribute("data-count-suffix") || "";
        var dur = 1400, start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(eased * target).toLocaleString("en-IN") + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { io.observe(n); });
  };
})();

/* ============================================================
   THE HEARTSPACE — Global Search (search.js)
   ------------------------------------------------------------
   A site-wide search opened from the header's magnifier icon.
   It searches across programmes, wellness products and journal
   posts (all from HS.data) and shows grouped, clickable results.
   Entirely client-side for Phase 1; swap the source arrays for
   an API call later.

   Depends on: data.js, layout.js (HS.icon)
   ============================================================ */
(function () {
  "use strict";

  var overlay, input, resultsEl;

  function root() { return document.body.getAttribute("data-root") || "./"; }

  function build() {
    overlay = document.createElement("div");
    overlay.className = "search-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Search The HeartSpace");
    overlay.innerHTML =
      '<div class="search-panel">' +
        '<div class="search-bar">' +
          HS.icon("search") +
          '<input class="search-input" type="search" placeholder="Search programmes, products, journal…" aria-label="Search" />' +
          '<button class="search-close" aria-label="Close search">' + HS.icon("close") + '</button>' +
        '</div>' +
        '<div class="search-results" aria-live="polite"></div>' +
      '</div>';
    document.body.appendChild(overlay);

    input = overlay.querySelector(".search-input");
    resultsEl = overlay.querySelector(".search-results");

    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    overlay.querySelector(".search-close").addEventListener("click", close);
    input.addEventListener("input", function () { run(input.value.trim().toLowerCase()); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    emptyState();
  }

  function open() {
    overlay.classList.add("is-open");
    document.body.classList.add("no-scroll");
    setTimeout(function () { input.focus(); }, 60);
  }
  function close() {
    overlay.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  }

  function emptyState() {
    resultsEl.innerHTML =
      '<p class="search-hint">Try “retreat”, “breathwork”, “mat” or “meditation”.</p>';
  }

  function run(q) {
    if (!q) { emptyState(); return; }

    var progs = HS.data.programmes.filter(function (p) {
      return (p.title + " " + p.type + " " + p.blurb + " " + p.location).toLowerCase().indexOf(q) > -1;
    });
    var prods = HS.data.products.filter(function (p) {
      return (p.name + " " + p.category + " " + p.blurb).toLowerCase().indexOf(q) > -1;
    });
    var posts = HS.data.blog.filter(function (b) {
      return (b.title + " " + b.category + " " + b.excerpt).toLowerCase().indexOf(q) > -1;
    });

    var total = progs.length + prods.length + posts.length;
    if (!total) {
      resultsEl.innerHTML = '<p class="search-hint">No matches for “' + q + '”. Try another word.</p>';
      return;
    }

    var html = "";
    if (progs.length) html += group("Programmes", progs.map(function (p) {
      return item(root() + "programme-detail.html?p=" + p.slug, p.title, cap(p.type) + " · " + p.location, p.img);
    }));
    if (prods.length) html += group("Wellness Essentials", prods.map(function (p) {
      return item(root() + "product-detail.html?id=" + p.slug, p.name, p.category, p.img);
    }));
    if (posts.length) html += group("Blog", posts.map(function (b) {
      return item(root() + "blog-post.html?post=" + b.slug, b.title, b.category, b.img);
    }));
    resultsEl.innerHTML = html;
    HS.applyImageFallbacks(resultsEl);
  }

  function group(title, rows) {
    return '<div class="search-group"><h4>' + title + '</h4>' + rows.join("") + '</div>';
  }
  function item(href, title, meta, img) {
    return '<a class="search-item" href="' + href + '">' +
      '<img src="' + HS.img(img, 120) + '" alt="" data-fallback>' +
      '<span><strong>' + title + '</strong><small>' + meta + '</small></span>' +
    '</a>';
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  HS.initSearch = function () {
    build();
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-search-open]")) { e.preventDefault(); open(); }
    });
  };
})();

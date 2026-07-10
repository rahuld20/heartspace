/* ============================================================
   THE HEARTSPACE — Layout (layout.js)
   ------------------------------------------------------------
   Builds the shared HEADER and FOOTER once and injects them into
   every page. This is why you won't find the <nav> copy-pasted
   into each HTML file — it is defined here a single time.

   Each page tells this script two things via <body> attributes:
     data-root  = "./"  (home)  or  "../" (pages in //)
     data-page  = "home" | "programmes" | "shop" | ...  (for active link)
     data-header= "on-dark"  (optional — white nav over a dark hero)

   Depends on: data.js
   ============================================================ */
(function () {
  "use strict";

  var root = document.body.getAttribute("data-root") || "./";
  var page = document.body.getAttribute("data-page") || "";

  /* Primary navigation — edit links in ONE place.
     About leads, per request; Book a Demo is a CTA in the actions row. */
  var NAV = [
    { key: "about",      label: "About Us",            href: "about.html" },
    { key: "programmes", label: "Programmes",          href: "programmes.html" },
    { key: "shop",       label: "Wellness Essentials", href: "shop.html" },
    { key: "past",       label: "Past Experiences",    href: "past-experiences.html" },
    { key: "blog",       label: "Blog",             href: "blog.html" },
    { key: "contact",    label: "Contact",             href: "contact.html" }
  ];

  function url(path) { return root + path; }

  /* ---------- Brand mark (an abstract lotus/heart in gold) ---------- */
  var brandMark =
    '<svg class="brand__mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">' +
    '<circle cx="20" cy="20" r="19" fill="var(--green-700)"/>' +
    '<path d="M20 30c-6 0-11-3.5-12.5-8 3 0 4.7.8 6.3 1.8-.2-4.4-1.8-7.5-4.8-10.3 4.7-.3 8 1.8 11 5.6 3-3.8 6.3-5.9 11-5.6-3 2.8-4.6 5.9-4.8 10.3 1.6-1 3.3-1.8 6.3-1.8C31 26.5 26 30 20 30z" fill="var(--coral-400)"/>' +
    '</svg>';

  var brandHTML =
    '<a class="brand" href="' + url("index.html") + '" aria-label="The HeartSpace — home">' +
    '<img class="brand__logo" src="' + url("assets/images/brand-logo.png") + '" alt="The HeartSpace" />' +
    '</a>';

  /* ---------- HEADER ---------- */
  function buildHeader() {
    var links = NAV.map(function (item) {
      var active = item.key === page ? ' aria-current="page"' : "";
      return '<a href="' + url(item.href) + '"' + active + '>' + item.label + '</a>';
    }).join("");

    var cur = HS.currency ? HS.currency.code : "INR";
    var curFlag = HS.currency ? HS.currency.flag : "🇮🇳";
    var loggedIn = HS.auth && HS.auth.isIn();

    var header = document.createElement("header");
    header.className = "site-header";
    if (document.body.getAttribute("data-header") === "on-dark") {
      header.classList.add("header--on-dark");
    }
    header.innerHTML =
      '<nav class="nav container container--wide" aria-label="Primary">' +
        brandHTML +
        '<div class="nav__links">' + links + '</div>' +
        '<div class="nav__actions">' +
          '<a class="btn btn--gold btn--sm nav-cta" href="' + url("book-demo.html") + '">Book a Demo</a>' +
          '<button class="icon-btn nav-search" data-search-open aria-label="Search">' + HS.icon("search") + '</button>' +
          '<div class="currency nav-currency" data-open="false">' +
            '<button class="currency__btn" aria-haspopup="true" aria-expanded="false">' +
              '<span class="currency__flag">' + curFlag + '</span><span class="currency__code">' + cur + '</span>' +
              HS.icon("chevron") +
            '</button>' +
            '<div class="currency__menu" role="menu">' +
              HS.data.currencies.map(function (c) {
                return '<button role="menuitemradio" data-code="' + c.code + '" ' +
                  'aria-selected="' + (c.code === cur) + '">' +
                  '<span>' + c.flag + '</span><span>' + c.code + '</span>' +
                  '<span class="muted">' + c.name + '</span></button>';
              }).join("") +
            '</div>' +
          '</div>' +
          '<a class="icon-btn nav-wishlist" href="' + url("wishlist.html") + '" aria-label="Wishlist">' +
            HS.icon("heart") +
            '<span class="wish-count" aria-hidden="true">0</span>' +
          '</a>' +
          '<button class="icon-btn" data-cart-open aria-label="Open cart">' +
            HS.icon("cart") +
            '<span class="cart-count" aria-hidden="true">0</span>' +
          '</button>' +
          '<a class="icon-btn nav-account' + (loggedIn ? " is-authed" : "") + '" href="' +
            url(loggedIn ? "dashboard.html" : "login.html") + '" aria-label="' +
            (loggedIn ? "My dashboard" : "Sign in") + '">' +
            HS.icon("user") +
          '</a>' +
          '<button class="nav__toggle" aria-label="Open menu" aria-expanded="false"><span></span></button>' +
        '</div>' +
      '</nav>';

    document.body.prepend(header);

    /* Mobile overlay menu */
    var overlay = document.createElement("div");
    overlay.className = "mobile-nav";
    overlay.innerHTML =
      '<button class="mobile-nav__close" aria-label="Close menu">&times;</button>' +
      NAV.map(function (i) { return '<a href="' + url(i.href) + '">' + i.label + '</a>'; }).join("") +
      '<a href="' + url("wishlist.html") + '">Wishlist</a>' +
      (loggedIn
        ? '<a href="' + url("dashboard.html") + '">My Dashboard</a><a href="#" data-signout>Sign Out</a>'
        : '<a href="' + url("login.html") + '">Sign In</a>') +
      '<a href="' + url("book-demo.html") + '" class="mobile-nav__cta">Book a Free Demo</a>';
    document.body.appendChild(overlay);

    wireHeader(header, overlay);
  }

  /* ---------- HEADER behaviour ---------- */
  function wireHeader(header, overlay) {
    /* Solid background after scrolling a little */
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* Mobile menu open/close */
    var toggle = header.querySelector(".nav__toggle");
    var close = overlay.querySelector(".mobile-nav__close");
    var openMenu = function () {
      overlay.classList.add("is-open");
      document.body.classList.add("no-scroll");
      toggle.setAttribute("aria-expanded", "true");
    };
    var closeMenu = function () {
      overlay.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", openMenu);
    close.addEventListener("click", closeMenu);
    overlay.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });

    /* Currency dropdown */
    var currency = header.querySelector(".currency");
    var curBtn = currency.querySelector(".currency__btn");
    curBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = currency.getAttribute("data-open") === "true";
      currency.setAttribute("data-open", String(!open));
      curBtn.setAttribute("aria-expanded", String(!open));
    });
    currency.querySelectorAll(".currency__menu button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        HS.setCurrency(btn.getAttribute("data-code"));
        currency.setAttribute("data-open", "false");
      });
    });
    document.addEventListener("click", function () {
      currency.setAttribute("data-open", "false");
    });
  }

  /* ---------- FOOTER ---------- */
  function buildFooter() {
    var socials = [
      ["whatsapp", "https://wa.me/910000000000", "WhatsApp Community"],
      ["instagram", "https://instagram.com/theheartspace", "Instagram"],
      ["facebook", "https://facebook.com", "Facebook"],
      ["pinterest", "https://pinterest.com", "Pinterest"],
      ["youtube", "https://youtube.com", "YouTube"],
      ["linkedin", "https://linkedin.com", "LinkedIn"]
    ].map(function (s) {
      return '<a href="' + s[1] + '" target="_blank" rel="noopener" aria-label="' + s[2] + '">' +
        HS.icon(s[0]) + '</a>';
    }).join("");

    var footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="container container--wide">' +
        '<div class="footer__grid">' +
          '<div class="footer__brand">' +
            brandHTML +
            '<p>A sanctuary for yoga, meditation and breathwork — online and in person. ' +
            'Come home to yourself.</p>' +
            '<div class="footer__social">' + socials + '</div>' +
          '</div>' +
          '<div class="footer__col">' +
            '<h4>Explore</h4>' +
            '<ul>' +
              '<li><a href="' + url("about.html") + '">About</a></li>' +
              '<li><a href="' + url("programmes.html") + '">Programmes</a></li>' +
              '<li><a href="' + url("shop.html") + '">Shop</a></li>' +
              '<li><a href="' + url("blog.html") + '">Blog</a></li>' +
              '<li><a href="' + url("faq.html") + '">FAQs</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer__col">' +
            '<h4>Care</h4>' +
            '<ul>' +
              '<li><a href="' + url("contact.html") + '">Contact</a></li>' +
              '<li><a href="' + url("teach.html") + '">Teach With Us</a></li>' +
              '<li><a href="' + url("refund.html") + '">Refund Policy</a></li>' +
              '<li><a href="' + url("privacy.html") + '">Privacy Policy</a></li>' +
              '<li><a href="' + url("terms.html") + '">Terms of Service</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer__col footer__subscribe">' +
            '<h4>Stay Connected</h4>' +
            '<p style="font-size:var(--step--1);margin-bottom:1rem">Gentle notes, new retreats and quiet inspiration — never noise.</p>' +
            '<form class="stack" data-newsletter novalidate>' +
              '<div class="field"><input class="input" type="text" placeholder="First name" aria-label="First name" required></div>' +
              '<div class="field"><input class="input" type="email" placeholder="Email address" aria-label="Email address" required></div>' +
              '<button class="btn btn--gold btn--block" type="submit">Stay Connected</button>' +
            '</form>' +
          '</div>' +
        '</div>' +
        '<div class="footer__bottom">' +
          '<span>© 2026 The HeartSpace · All rights reserved.</span>' +
          '<span>GSTIN 27ABCDE1234F1Z5</span>' +
          '<span class="love">Made with love in India 🤍</span>' +
        '</div>' +
      '</div>';

    document.body.appendChild(footer);
  }

  /* ---------- Luxury: brand preloader (once per session) ---------- */
  function buildPreloader() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || sessionStorage.getItem("hs_intro")) return;
    sessionStorage.setItem("hs_intro", "1");

    var pre = document.createElement("div");
    pre.className = "preloader";
    pre.innerHTML =
      '<img class="preloader__logo" src="' + url("assets/images/brand-logo.png") + '" alt="The HeartSpace" />' +
      '<div class="preloader__bar"><span></span></div>';
    document.body.appendChild(pre);
    document.body.classList.add("is-loading");

    var hidden = false;
    function hide() {
      if (hidden) return; hidden = true;
      pre.classList.add("is-done");
      document.body.classList.remove("is-loading");
      setTimeout(function () { pre.remove(); }, 900);
    }
    window.addEventListener("load", function () { setTimeout(hide, 550); });
    setTimeout(hide, 2400); /* safety fallback */
  }

  /* ---------- Luxury: back-to-top button ---------- */
  function buildBackToTop() {
    var btn = document.createElement("button");
    btn.className = "to-top";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = HS.icon("arrowDown");
    document.body.appendChild(btn);
    window.addEventListener("scroll", function () {
      btn.classList.toggle("is-visible", window.scrollY > 700);
    }, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Expose so main.js can call after currency is ready.
     Pages with data-layout="bare" (e.g. login/register) skip the
     shared header + footer and stand on their own. */
  HS.buildLayout = function () {
    buildPreloader();
    if (document.body.getAttribute("data-layout") === "bare") return;
    buildHeader();
    buildFooter();
    buildBackToTop();
  };
})();

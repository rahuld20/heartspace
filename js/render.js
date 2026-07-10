/* ============================================================
   THE HEARTSPACE — Render helpers (render.js)
   ------------------------------------------------------------
   Small, reusable builders for the repetitive card grids
   (programmes, products, teachers, testimonials, blog, faq).
   Each page leaves an empty container with a known id; this
   file fills it. That keeps the HTML files short and readable
   while all the "list rendering" lives in one predictable place.

   HS.renderPage() runs on boot (called by main.js) and only
   touches the containers that exist on the current page.

   Depends on: data.js, main.js (HS.formatPrice), layout.js (HS.icon)
   ============================================================ */
(function () {
  "use strict";

  function root() { return document.body.getAttribute("data-root") || "./"; }
  function teacherById(id) { return HS.data.teachers.find(function (t) { return t.id === id; }); }

  function stars(rating) {
    var full = Math.round(rating);
    var out = "";
    for (var i = 0; i < 5; i++) out += HS.icon("star", i < full ? "" : "star--empty");
    return '<span class="stars" aria-label="' + rating + ' out of 5">' + out + '</span>';
  }

  var TYPE_LABEL = { session: "Session", workshop: "Workshop", retreat: "Retreat", online: "Online", event: "Event" };

  /* ---------- Programme card ---------- */
  HS.programmeCard = function (p) {
    var teacher = teacherById(p.teacher);
    var href = root() + "programme-detail.html?p=" + p.slug;
    var price = p.price === 0
      ? '<span class="card__price">Free</span>'
      : '<span class="card__price">' + (p.earlyBird ? '<del>' + HS.formatPrice(Math.round(p.price * 1.25), Math.round(p.priceUSD * 1.25)) + '</del>' : "") + HS.formatPrice(p.price, p.priceUSD) + '</span>';

    return '' +
    '<article class="card" data-reveal>' +
      '<a href="' + href + '" class="card__media">' +
        '<img src="' + HS.img(p.img, 700) + '" alt="' + p.title + '" loading="lazy" data-fallback>' +
        '<div class="card__badges">' +
          '<span class="badge badge--' + p.type + '">' + TYPE_LABEL[p.type] + '</span>' +
          (p.earlyBird ? '<span class="badge">Early Bird</span>' : "") +
          (p.spots <= 5 ? '<span class="badge badge--dark">' + p.spots + ' spots left</span>' : "") +
        '</div>' +
      '</a>' +
      '<div class="card__body">' +
        '<div class="card__meta">' + HS.icon("calendar") + '<span>' + p.date + '</span></div>' +
        '<h3 class="card__title"><a href="' + href + '">' + p.title + '</a></h3>' +
        '<div class="card__meta">' + HS.icon(p.mode === "Online" ? "video" : "pin") + '<span>' + p.location + '</span></div>' +
        '<div class="card__foot">' +
          '<span class="teacher-chip"><img src="' + HS.img(teacher.photo, 80) + '" alt="" data-fallback><span>' + teacher.name + '</span></span>' +
          price +
        '</div>' +
        '<a class="btn btn--primary btn--sm btn--block" style="margin-top:1rem" href="' + href + '">Book Now</a>' +
      '</div>' +
    '</article>';
  };

  /* ---------- Product card ---------- */
  HS.productCard = function (p) {
    var href = root() + "product-detail.html?id=" + p.slug;
    var stockBadge = p.stock === 0
      ? '<span class="badge" style="background:#f4e8e6;color:#9b4a4a">Out of Stock</span>'
      : (p.stock <= 3 ? '<span class="badge">Only ' + p.stock + ' left</span>' : "");
    var action = p.stock === 0
      ? '<button class="btn btn--ghost btn--sm btn--block" disabled>Sold Out</button>'
      : '<button class="btn btn--primary btn--sm btn--block" data-add="' + p.id + '">Add to Cart</button>';

    return '' +
    '<article class="card" data-reveal>' +
      '<div class="card__media" style="aspect-ratio:1/1">' +
        '<a href="' + href + '" aria-label="' + p.name + '"><img src="' + HS.img(p.img, 600) + '" alt="' + p.name + '" loading="lazy" data-fallback></a>' +
        '<button class="wish-btn" data-wish="' + p.id + '" aria-pressed="false" aria-label="Save ' + p.name + ' to wishlist">' + HS.icon("heart") + '</button>' +
        (stockBadge ? '<div class="card__badges">' + stockBadge + '</div>' : "") +
      '</div>' +
      '<div class="card__body">' +
        '<div class="card__meta">' + stars(p.rating) + '<span>(' + p.reviews + ')</span></div>' +
        '<h3 class="card__title" style="font-size:var(--step-0)"><a href="' + href + '">' + p.name + '</a></h3>' +
        '<div class="card__foot">' +
          '<span class="card__price" style="font-size:var(--step-0)">' + HS.formatPrice(p.price, p.priceUSD) + '</span>' +
        '</div>' +
        action +
      '</div>' +
    '</article>';
  };

  /* ---------- Teacher card ---------- */
  HS.teacherCard = function (t) {
    return '' +
    '<article class="teacher-card" data-reveal>' +
      '<div class="teacher-card__photo"><img src="' + HS.img(t.photo, 500) + '" alt="' + t.name + '" loading="lazy" data-fallback></div>' +
      '<h3>' + t.name + '</h3>' +
      '<p class="muted">' + t.specialty + '</p>' +
      '<a class="link-arrow" href="' + root() + '/about.html#teachers">Learn more ' + HS.icon("arrow") + '</a>' +
    '</article>';
  };

  /* ---------- Blog card ---------- */
  HS.blogCard = function (b) {
    var href = root() + "blog-post.html?post=" + b.slug;
    return '' +
    '<article class="card" data-reveal>' +
      '<a href="' + href + '" class="card__media"><img src="' + HS.img(b.img, 700) + '" alt="' + b.title + '" loading="lazy" data-fallback></a>' +
      '<div class="card__body">' +
        '<div class="card__meta"><span class="badge badge--dark">' + b.category + '</span><span>' + b.read + ' read</span></div>' +
        '<h3 class="card__title" style="font-size:var(--step-1)"><a href="' + href + '">' + b.title + '</a></h3>' +
        '<p class="muted" style="font-size:var(--step--1)">' + b.excerpt + '</p>' +
        '<a class="link-arrow" style="margin-top:1rem" href="' + href + '">Read more ' + HS.icon("arrow") + '</a>' +
      '</div>' +
    '</article>';
  };

  /* ---------- Testimonial slide ---------- */
  HS.testimonialSlide = function (t) {
    var s = "";
    for (var i = 0; i < t.rating; i++) s += HS.icon("star");
    return '' +
    '<figure class="testimonial">' +
      '<span class="stars">' + s + '</span>' +
      '<blockquote>“' + t.quote + '”</blockquote>' +
      '<figcaption>' + t.name + ' · <span class="muted">' + t.context + '</span></figcaption>' +
    '</figure>';
  };

  /* ---------- Fill a container by id if it exists ---------- */
  function fill(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }
  function list(items, builder) { return items.map(builder).join(""); }

  /* ---------- Wire "Add to cart" buttons within a scope ---------- */
  HS.wireAddButtons = function (scope) {
    (scope || document).querySelectorAll("[data-add]").forEach(function (btn) {
      if (btn.__wired) return; btn.__wired = true;
      btn.addEventListener("click", function () {
        var product = HS.data.products.find(function (p) { return p.id === btn.getAttribute("data-add"); });
        if (product) HS.cart.add(product, 1);
      });
    });
  };

  function param(name) { return new URLSearchParams(location.search).get(name); }

  /* ---------- Programme detail (?p=slug) ---------- */
  function renderProgrammeDetail() {
    var host = document.getElementById("detail-root");
    if (!host) return;
    var p = HS.data.programmes.find(function (x) { return x.slug === param("p"); }) || HS.data.programmes[0];
    var teacher = teacherById(p.teacher);
    var reg = p.earlyBird ? Math.round(p.price * 1.25) : p.price;
    var regUsd = p.earlyBird ? Math.round(p.priceUSD * 1.25) : p.priceUSD;

    host.innerHTML =
      '<div class="detail-grid">' +
        '<div>' +
          '<div class="gallery-main"><img src="' + HS.img(p.img, 1000) + '" alt="' + p.title + '" data-fallback></div>' +
          '<div class="pill-row" style="margin-top:1.25rem">' +
            '<span class="badge badge--' + p.type + '">' + TYPE_LABEL[p.type] + '</span>' +
            '<span class="badge badge--dark">' + (p.mode) + '</span>' +
            (p.spots <= 5 ? '<span class="badge">Only ' + p.spots + ' spots left</span>' : '') +
          '</div>' +
          '<h1 style="margin:1rem 0">' + p.title + '</h1>' +
          '<div class="teacher-chip" style="margin-bottom:1.5rem"><img src="' + HS.img(teacher.photo, 80) + '" alt="" data-fallback style="width:44px;height:44px"><span>with <strong>' + teacher.name + '</strong> · ' + teacher.specialty + '</span></div>' +
          '<div class="prose">' +
            '<h2>About this experience</h2>' +
            '<p>' + p.blurb + '</p>' +
            '<p>Held in the warm, unhurried spirit of The HeartSpace, this ' + TYPE_LABEL[p.type].toLowerCase() +
            ' welcomes every level of practitioner. Arrive as you are — we will meet you there, and hold the space for whatever the practice brings.</p>' +
            '<h3>What to bring</h3>' +
            '<ul><li>Comfortable clothing you can move and breathe in</li><li>A mat and cushion (or borrow ours in-studio)</li><li>An open, curious heart</li></ul>' +
          '</div>' +
        '</div>' +
        '<aside>' +
          '<div class="booking-box stack">' +
            '<div class="price-row">' +
              (p.price === 0
                ? '<span class="now">Free</span>'
                : (p.earlyBird ? '<span class="now">' + HS.formatPrice(p.price, p.priceUSD) + '</span><del>' + HS.formatPrice(reg, regUsd) + '</del><span class="badge">Early Bird</span>'
                              : '<span class="now">' + HS.formatPrice(p.price, p.priceUSD) + '</span>')) +
            '</div>' +
            '<div>' +
              '<div class="info-row">' + HS.icon("calendar") + '<span>' + p.date + '</span></div>' +
              '<div class="info-row">' + HS.icon(p.mode === "Online" ? "video" : "pin") + '<span>' + p.location + '</span></div>' +
              '<div class="info-row" style="border:none">' + HS.icon("user") + '<span>' + p.spots + ' spots remaining</span></div>' +
            '</div>' +
            '<div class="field"><label>Participants</label>' +
              '<div class="qty"><button data-q="-" aria-label="Decrease">' + HS.icon("minus") + '</button><input id="p-qty" value="1" readonly><button data-q="+" aria-label="Increase">' + HS.icon("plus") + '</button></div>' +
            '</div>' +
            '<button class="btn btn--gold btn--block" id="book-now">' + (p.price === 0 ? 'Reserve My Spot' : 'Book Now') + '</button>' +
            '<p class="muted" style="font-size:var(--step--1)">' + (p.mode === "Online"
              ? 'Online via Zoom — your link is shared 1 hour before. International payment supported.'
              : 'In-person at the venue above. Secure checkout on the next step.') + '</p>' +
          '</div>' +
        '</aside>' +
      '</div>' +
      '<section class="section"><div class="section-head"><span class="eyebrow">You may also love</span><h2 style="margin-top:.5rem">Related programmes</h2></div>' +
        '<div class="grid grid-3">' + list(HS.data.programmes.filter(function (x) { return x.id !== p.id && x.type === p.type; }).slice(0, 3), HS.programmeCard) + '</div></section>';

    /* qty + booking (no backend yet → friendly toast) */
    var qty = host.querySelector("#p-qty");
    host.querySelectorAll("[data-q]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = parseInt(qty.value, 10) + (b.getAttribute("data-q") === "+" ? 1 : -1);
        qty.value = Math.max(1, v);
      });
    });
    host.querySelector("#book-now").addEventListener("click", function () {
      HS.cart.toast("Booking flow ready — connects to payment when the backend is live.");
    });
    document.title = p.title + " · The HeartSpace";
    HS.wireAddButtons(host);
    HS.applyImageFallbacks(host);
    HS.initReveal();
  }

  /* ---------- Product detail (?id=slug) ---------- */
  function renderProductDetail() {
    var host = document.getElementById("detail-root");
    if (!host) return;
    var p = HS.data.products.find(function (x) { return x.slug === param("id"); }) || HS.data.products[0];
    var soldOut = p.stock === 0;
    var stockLabel = soldOut ? '<span class="pill-stock pill-stock--out">Out of stock</span>'
      : (p.stock <= 3 ? '<span class="pill-stock pill-stock--low">Low stock — only ' + p.stock + ' left</span>'
                      : '<span class="pill-stock pill-stock--in">In stock</span>');

    host.innerHTML =
      '<div class="detail-grid">' +
        '<div>' +
          '<div class="gallery-main" style="aspect-ratio:1/1"><img src="' + HS.img(p.img, 900) + '" alt="' + p.name + '" data-fallback></div>' +
        '</div>' +
        '<aside>' +
          '<div class="pill-row"><span class="badge badge--dark">' + p.category + '</span></div>' +
          '<h1 style="margin:1rem 0 .5rem">' + p.name + '</h1>' +
          '<div class="card__meta">' + stars(p.rating) + '<span>' + p.rating + ' · ' + p.reviews + ' reviews</span></div>' +
          '<div class="price-row" style="margin:1rem 0"><span class="now" style="font-family:var(--font-display);font-size:var(--step-3);color:var(--green-700)">' + HS.formatPrice(p.price, p.priceUSD) + '</span></div>' +
          '<p style="margin-bottom:1rem">' + p.blurb + '</p>' +
          '<div style="margin-bottom:1.25rem">' + stockLabel + '</div>' +
          '<div style="display:flex;gap:.75rem;align-items:center;margin-bottom:1.25rem">' +
            '<div class="qty"><button data-q="-" aria-label="Decrease">' + HS.icon("minus") + '</button><input id="pd-qty" value="1" readonly><button data-q="+" aria-label="Increase">' + HS.icon("plus") + '</button></div>' +
            (soldOut ? '<button class="btn btn--ghost btn--block" disabled>Sold Out</button>'
                     : '<button class="btn btn--gold btn--block" id="pd-add">Add to Cart</button>') +
          '</div>' +
          '<button class="btn btn--ghost btn--block wish-line" data-wish="' + p.id + '" aria-pressed="false" style="margin-bottom:1.25rem">' + HS.icon("heart") + '<span>Save to Wishlist</span></button>' +
          '<div class="notice"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h13v8H3zM16 10h3l2 3v3h-5"/><circle cx="7" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/></svg><div>Free shipping across India on orders over ₹2,000 · Delivered in 4–7 days.</div></div>' +
          '<div class="accordion" data-accordion data-accordion-multi style="margin-top:1.5rem">' +
            '<div class="accordion__item"><button class="accordion__trigger" aria-expanded="false"><span>How to use</span>' + HS.icon("chevron") + '</button><div class="accordion__panel"><p>Thoughtfully made to support daily practice. Care details included with every order.</p></div></div>' +
            '<div class="accordion__item"><button class="accordion__trigger" aria-expanded="false"><span>Why we love it</span>' + HS.icon("chevron") + '</button><div class="accordion__panel"><p>Chosen for its craft, its materials and the feeling it brings to your space.</p></div></div>' +
          '</div>' +
        '</aside>' +
      '</div>' +
      '<section class="section"><div class="section-head"><span class="eyebrow">Complete your ritual</span><h2 style="margin-top:.5rem">You may also like</h2></div>' +
        '<div class="grid grid-4">' + list(HS.data.products.filter(function (x) { return x.id !== p.id && x.category === p.category; }).slice(0, 4).concat(HS.data.products.filter(function (x){return x.id!==p.id;}).slice(0,4)).slice(0,4), HS.productCard) + '</div></section>';

    var qty = host.querySelector("#pd-qty");
    host.querySelectorAll("[data-q]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = parseInt(qty.value, 10) + (b.getAttribute("data-q") === "+" ? 1 : -1);
        qty.value = Math.max(1, v);
      });
    });
    var addBtn = host.querySelector("#pd-add");
    if (addBtn) addBtn.addEventListener("click", function () { HS.cart.add(p, parseInt(qty.value, 10)); });

    document.title = p.name + " · The HeartSpace";
    HS.wireAddButtons(host);
    HS.wireWishButtons && HS.wireWishButtons(host);
    HS.wishlist && HS.wishlist.render();
    HS.initAccordionsIn && HS.initAccordionsIn(host);
    HS.applyImageFallbacks(host);
    HS.initReveal();
  }

  /* ---------- Full cart page ---------- */
  function renderCartPage() {
    var host = document.getElementById("cart-root");
    if (!host) return;
    var items = HS.cart.items();
    if (!items.length) {
      host.innerHTML = '<div class="cart-empty" style="grid-column:1/-1">' + HS.icon("cart") +
        '<h2 style="margin:1rem 0">Your cart is quietly empty</h2>' +
        '<a class="btn btn--gold" href="shop.html">Explore Essentials</a></div>';
      return;
    }
    var rows = items.map(function (l) {
      return '<div class="cart-item" style="padding:1rem 0;border-bottom:1px solid var(--line)">' +
        '<img src="' + l.img + '" alt="" data-fallback>' +
        '<div><div class="cart-item__name">' + l.name + '</div>' +
          (l.variant ? '<div class="cart-item__variant">' + l.variant + '</div>' : '') +
          '<div class="qty" style="margin-top:.5rem"><button data-dec="' + l.id + '">' + HS.icon("minus") + '</button><input value="' + l.qty + '" readonly><button data-inc="' + l.id + '">' + HS.icon("plus") + '</button></div></div>' +
        '<div style="text-align:right"><div class="card__price" style="font-size:var(--step-0)">' + HS.formatPrice(l.price, l.priceUSD, l.qty) + '</div>' +
        '<button class="cart-item__remove" data-remove="' + l.id + '">Remove</button></div></div>';
    }).join("");

    host.innerHTML =
      '<div><h2 style="margin-bottom:1rem">Your Cart</h2>' + rows + '</div>' +
      '<aside class="summary-box stack">' +
        '<h3>Order Summary</h3>' +
        '<div class="summary-row"><span>Subtotal</span><span>' + HS.formatPrice(HS.cart.subtotalInr(), HS.cart.subtotalUsd()) + '</span></div>' +
        '<div class="summary-row"><span>Shipping</span><span class="muted">Calculated at checkout</span></div>' +
        '<div class="summary-row summary-row--total"><span>Total</span><span>' + HS.formatPrice(HS.cart.subtotalInr(), HS.cart.subtotalUsd()) + '</span></div>' +
        '<a class="btn btn--gold btn--block" href="checkout.html">Continue to Checkout</a>' +
        '<p class="muted" style="font-size:var(--step--1)">Wellness Essentials ship within India only.</p>' +
      '</aside>';

    host.querySelectorAll("[data-remove]").forEach(function (b) { b.addEventListener("click", function () { HS.cart.remove(b.getAttribute("data-remove")); renderCartPage(); }); });
    host.querySelectorAll("[data-inc]").forEach(function (b) { b.addEventListener("click", function () { var id = b.getAttribute("data-inc"); var line = HS.cart.items().find(function (l) { return l.id === id; }); HS.cart.setQty(id, line.qty + 1); renderCartPage(); }); });
    host.querySelectorAll("[data-dec]").forEach(function (b) { b.addEventListener("click", function () { var id = b.getAttribute("data-dec"); var line = HS.cart.items().find(function (l) { return l.id === id; }); HS.cart.setQty(id, line.qty - 1); renderCartPage(); }); });
    HS.applyImageFallbacks(host);
  }
  HS.renderCartPage = renderCartPage;

  /* ---------- Wishlist page ---------- */
  function renderWishlistPage() {
    var host = document.getElementById("wishlist-root");
    if (!host) return;
    var items = HS.wishlist.items();
    if (!items.length) {
      host.innerHTML = '<div class="cart-empty" style="grid-column:1/-1">' + HS.icon("heart") +
        '<h2 style="margin:1rem 0">Your wishlist is empty</h2>' +
        '<p class="muted" style="margin-bottom:1.5rem">Tap the heart on any product to save it here for later.</p>' +
        '<a class="btn btn--gold" href="shop.html">Explore Essentials</a></div>';
      return;
    }
    host.innerHTML = list(items, HS.productCard);
    HS.wireAddButtons(host);
    HS.wireWishButtons(host);
    HS.applyImageFallbacks(host);
    HS.initReveal();
  }
  HS.renderWishlistPage = renderWishlistPage;

  /* ---------- Checkout: account gate + summary ---------- */
  function renderCheckout() {
    var gate = document.getElementById("checkout-gate");
    var body = document.getElementById("checkout-body");
    var user = HS.auth && HS.auth.current();

    /* Guests browse freely, but must create/sign in to check out. */
    if (gate && body && !user) {
      body.style.display = "none";
      gate.innerHTML =
        '<div class="checkout-gate" data-reveal>' +
          '<div class="checkout-gate__icon">' + HS.icon("user") + '</div>' +
          '<h2>Create an account to check out</h2>' +
          '<p class="muted">Browse all you like — but a quick account keeps your bookings, Zoom links and orders in one calm place. We\'ll bring you right back to your cart.</p>' +
          '<div class="checkout-gate__actions">' +
            '<a class="btn btn--gold" href="register.html?next=checkout.html">Create Account</a>' +
            '<a class="btn btn--ghost" href="login.html?next=checkout.html">I already have an account</a>' +
          '</div>' +
        '</div>';
      HS.initReveal();
      return;
    }
    if (gate) gate.innerHTML = "";
    if (body) body.style.display = "";

    /* Signed in → pre-fill the contact details */
    if (user) {
      var nameEl = document.getElementById("co-name");
      var emailEl = document.getElementById("co-email");
      if (nameEl && !nameEl.value) nameEl.value = user.name;
      if (emailEl && !emailEl.value) emailEl.value = user.email;
    }

    var host = document.getElementById("checkout-summary");
    if (!host) return;
    var items = HS.cart.items();
    var rows = items.length
      ? items.map(function (l) { return '<div class="summary-row"><span>' + l.name + ' × ' + l.qty + '</span><span>' + HS.formatPrice(l.price, l.priceUSD, l.qty) + '</span></div>'; }).join("")
      : '<p class="muted">Your cart is empty. <a href="shop.html" class="gold">Add something lovely →</a></p>';
    host.innerHTML =
      rows +
      '<div class="summary-row"><span>Shipping</span><span>' + (items.length ? HS.formatPrice(120, 4) : '—') + '</span></div>' +
      '<div class="summary-row summary-row--total"><span>Total</span><span>' + HS.formatPrice(HS.cart.subtotalInr() + (items.length ? 120 : 0), HS.cart.subtotalUsd() + (items.length ? 4 : 0)) + '</span></div>';
  }

  /* ---------- Single blog post (?post=slug) ---------- */
  function renderBlogPost() {
    var host = document.getElementById("post-root");
    if (!host) return;
    var b = HS.data.blog.find(function (x) { return x.slug === param("post"); }) || HS.data.blog[0];
    host.innerHTML =
      '<article class="container container--narrow blog-post">' +
        '<nav class="crumbs" style="margin-bottom:1.25rem"><a href="index.html">Home</a> <span>/</span> <a href="blog.html">Blog</a></nav>' +
        '<span class="badge badge--dark">' + b.category + '</span>' +
        '<h1 style="margin:0.75rem 0 0.5rem">' + b.title + '</h1>' +
        '<p class="muted">' + b.date + ' · ' + b.read + ' read</p>' +
        '<div class="gallery-main blog-post__hero"><img src="' + HS.img(b.img, 1200) + '" alt="' + b.title + '" data-fallback></div>' +
        '<div class="prose">' +
          '<p class="lead">' + b.excerpt + '</p>' +
          '<p>There is a particular kind of quiet that settles over the body when we finally stop. Not the restless pause between tasks, but a deeper stillness — the kind our practice is designed to cultivate.</p>' +
          '<blockquote>We do not practise to become someone else. We practise to remember who we already are.</blockquote>' +
          '<p>In the coming weeks, notice the small doorways back to the present: the first sip of morning tea, the pause at the top of an inhale, the moment your feet meet the mat. Each one is an invitation.</p>' +
          '<h2>A gentle practice to try</h2>' +
          '<ul><li>Sit comfortably and let your shoulders soften away from your ears.</li><li>Breathe in for a count of four, out for a count of six.</li><li>Repeat for ten rounds — no striving, just noticing.</li></ul>' +
          '<p>When you are ready, carry that spaciousness with you into the rest of your day. This is the work, and it is enough.</p>' +
        '</div>' +
        '<div style="margin-top:2rem"><a class="btn btn--ghost" href="blog.html">' + HS.icon("arrow") + ' Back to the Blog</a></div>' +
      '</article>';
    document.title = b.title + " · The HeartSpace";
    HS.applyImageFallbacks(host);
  }

  /* ---------- Customer Dashboard (fully functional, client-side) ----------
     Tab switching is handled by the shared [data-tabs] mechanism in main.js.
     Data comes from mock arrays + live wishlist state; notification prefs and
     booking cancellations persist to localStorage. Swap for API calls later. */
  function renderDashboard() {
    var host = document.getElementById("dashboard-root");
    if (!host) return;

    /* The dashboard is for signed-in users only — bounce guests to login. */
    var user = HS.auth && HS.auth.current();
    if (!user) { location.href = (root()) + "login.html?next=dashboard.html"; return; }
    var firstName = user.name.split(" ")[0];

    var NOTIF_KEY = "heartspace_notif_prefs";
    var CANCEL_KEY = "heartspace_cancelled_bookings";

    /* Mock "booked" programmes (as if the customer had booked them) */
    var cancelled = loadJSON(CANCEL_KEY, []);
    var bookings = ["p1", "p2", "p4"]
      .map(function (id) { return HS.data.programmes.find(function (p) { return p.id === id; }); })
      .filter(function (p) { return p && cancelled.indexOf(p.id) === -1; });

    /* Mock orders */
    var orders = [
      { no: "HS-10428", date: "2 Jul 2026", items: "The Intention Journal", total: 950, totalUSD: 13, status: "Shipped" },
      { no: "HS-10391", date: "18 Jun 2026", items: "Cork & Rubber Yoga Mat", total: 3200, totalUSD: 42, status: "Delivered" },
      { no: "HS-10355", date: "3 Jun 2026", items: "Calm — Essential Oil Blend", total: 1400, totalUSD: 19, status: "Delivered" }
    ];

    var wish = HS.wishlist.items();

    /* Notification preferences (default on) */
    var prefs = loadJSON(NOTIF_KEY, {
      sessions: true, upcoming: true, retreats: true, sms: false, whatsapp: true, newsletter: true, renewal: true
    });

    var TABS = [
      { key: "overview", label: "Overview" },
      { key: "bookings", label: "Upcoming Bookings" },
      { key: "wishlist", label: "My Wishlist" },
      { key: "orders", label: "My Orders" },
      { key: "teachers", label: "My Teachers" },
      { key: "notifications", label: "Notifications" }
    ];

    host.innerHTML =
      '<div data-tabs>' +
        /* Header + renewal banner */
        '<div style="margin-bottom:1.5rem">' +
          '<span class="eyebrow">Your sanctuary</span>' +
          '<h1 style="margin-top:.5rem">Welcome back, ' + firstName + '</h1>' +
          '<p class="muted">“The quieter you become, the more you can hear.”</p>' +
        '</div>' +
        '<div class="notice" style="margin-bottom:2rem">' +
          HS.icon("clock") +
          '<div><strong>Your Luminous Path pack expires in 5 days.</strong> Renew to keep your practice flowing.' +
          ' <a href="programmes.html" class="gold" style="margin-left:.25rem">Renew now →</a></div>' +
        '</div>' +

        '<div class="dash-grid">' +
          /* Sidebar */
          '<nav class="dash-nav" aria-label="Dashboard sections">' +
            TABS.map(function (t, i) {
              return '<button data-tab="' + t.key + '" class="' + (i === 0 ? "is-active" : "") +
                '" aria-selected="' + (i === 0) + '">' + t.label + '</button>';
            }).join("") +
            '<a href="#" data-signout class="dash-signout">' + HS.icon("arrow") + ' Sign Out</a>' +
          '</nav>' +

          /* Panels */
          '<div class="dash-content">' +
            panelOverview() +
            panelBookings() +
            panelWishlist() +
            panelOrders() +
            panelTeachers() +
            panelNotifications() +
          '</div>' +
        '</div>' +
      '</div>';

    /* ---- panel builders ---- */
    function stat(n, label) { return '<div class="stat-card"><b>' + n + '</b><span>' + label + '</span></div>'; }

    function panelOverview() {
      var sessionCards = bookings.slice(0, 2).map(function (p) {
        var teacher = teacherById(p.teacher);
        return '<div class="card" style="padding:1.25rem;display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap">' +
          '<div><span class="badge badge--' + p.type + '">' + TYPE_LABEL[p.type] + '</span>' +
            '<div style="margin-top:.5rem"><strong>' + p.title + '</strong> · with ' + teacher.name + '</div>' +
            '<div class="muted" style="font-size:var(--step--1)">' + p.date + ' · ' + p.location + '</div></div>' +
          (p.mode === "Online"
            ? '<button class="btn btn--ghost btn--sm" disabled>Zoom link · live 1h before</button>'
            : '<button class="btn btn--ghost btn--sm">Add to calendar</button>') +
        '</div>';
      }).join("");

      return '<section data-panel="overview">' +
        '<div class="grid grid-4" style="margin-bottom:2rem">' +
          stat(24, "Sessions attended") + stat(bookings.length, "Upcoming bookings") +
          stat(HS.wishlist.count(), "Saved items") + stat(orders.length, "Orders") +
        '</div>' +
        '<h3 style="margin-bottom:1rem">Upcoming sessions</h3>' +
        '<div class="stack" style="gap:.75rem;margin-bottom:2rem">' + (sessionCards || emptyLine("No upcoming sessions yet.")) + '</div>' +
        '<h3 style="margin-bottom:1rem">Recent activity</h3>' +
        '<ul class="stack" style="gap:.4rem">' +
          activity("Booking confirmed · Sound Bath Immersion") +
          activity("Attended · Yin & Deep Stretch") +
          activity("Order shipped · The Intention Journal") +
        '</ul>' +
      '</section>';
    }
    function activity(text) { return '<li class="info-row">' + HS.icon("check") + '<span>' + text + '</span></li>'; }
    function emptyLine(t) { return '<p class="muted">' + t + '</p>'; }

    function panelBookings() {
      var rows = bookings.length ? bookings.map(function (p) {
        var teacher = teacherById(p.teacher);
        return '<div class="card booking-card" data-booking="' + p.id + '" style="padding:1.25rem;display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap">' +
          '<div><span class="badge badge--' + p.type + '">' + TYPE_LABEL[p.type] + '</span>' +
            '<div style="margin-top:.5rem"><strong>' + p.title + '</strong> · with ' + teacher.name + '</div>' +
            '<div class="muted" style="font-size:var(--step--1)">' + p.date + ' · ' + p.location + '</div></div>' +
          '<div style="display:flex;gap:.5rem">' +
            '<a class="btn btn--ghost btn--sm" href="programme-detail.html?p=' + p.slug + '">View</a>' +
            '<button class="btn btn--ghost btn--sm" data-cancel="' + p.id + '" style="color:var(--status-out)">Cancel</button>' +
          '</div>' +
        '</div>';
      }).join("") : emptyState("You have no upcoming bookings.", "Explore Programmes", "programmes.html");
      return '<section data-panel="bookings" hidden><h3 style="margin-bottom:1rem">Upcoming bookings</h3><div class="stack" style="gap:.75rem" id="dash-bookings">' + rows + '</div></section>';
    }

    function panelWishlist() {
      var body = wish.length
        ? '<div class="grid grid-3">' + list(wish, HS.productCard) + '</div>'
        : emptyState("Your wishlist is empty. Tap the heart on any product to save it.", "Explore Essentials", "shop.html");
      return '<section data-panel="wishlist" hidden><h3 style="margin-bottom:1rem">My wishlist</h3>' + body + '</section>';
    }

    function panelOrders() {
      var rows = orders.map(function (o) {
        return '<div class="card" style="padding:1.1rem 1.25rem;display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap">' +
          '<div><strong>#' + o.no + '</strong> <span class="muted" style="font-size:var(--step--1)">· ' + o.date + '</span>' +
            '<div class="muted" style="font-size:var(--step--1)">' + o.items + '</div></div>' +
          '<div style="text-align:right"><div class="card__price" style="font-size:var(--step-0)">' + HS.formatPrice(o.total, o.totalUSD) + '</div>' +
            '<span class="pill-stock pill-stock--' + (o.status === "Delivered" ? "in" : "low") + '">' + o.status + '</span></div>' +
        '</div>';
      }).join("");
      return '<section data-panel="orders" hidden><h3 style="margin-bottom:1rem">My orders</h3><div class="stack" style="gap:.75rem">' + rows + '</div></section>';
    }

    function panelTeachers() {
      return '<section data-panel="teachers" hidden><h3 style="margin-bottom:1rem">My teachers</h3><div class="grid grid-4">' +
        list(HS.data.teachers, HS.teacherCard) + '</div></section>';
    }

    function panelNotifications() {
      var items = [
        ["sessions", "Session reminders (Zoom link + timing)"],
        ["upcoming", "Emails about upcoming sessions & workshops"],
        ["retreats", "New retreats & collections"],
        ["whatsapp", "WhatsApp notifications"],
        ["sms", "SMS notifications"],
        ["newsletter", "Newsletter & brand updates"],
        ["renewal", "Renewal reminders"]
      ];
      return '<section data-panel="notifications" hidden><h3 style="margin-bottom:.5rem">Notification preferences</h3>' +
        '<p class="muted" style="margin-bottom:1.5rem">Changes save automatically — no submit needed.</p>' +
        '<div class="card" style="padding:.5rem 1.25rem">' +
        items.map(function (it) {
          return '<label class="switch-row"><span>' + it[1] + '</span>' +
            '<span class="switch"><input type="checkbox" data-pref="' + it[0] + '"' + (prefs[it[0]] ? " checked" : "") + '><span class="switch__track"></span></span></label>';
        }).join("") +
        '</div></section>';
    }

    function emptyState(text, cta, href) {
      return '<div class="cart-empty">' + HS.icon("heart") + '<p style="margin:1rem 0">' + text + '</p>' +
        '<a class="btn btn--gold btn--sm" href="' + href + '">' + cta + '</a></div>';
    }

    /* ---- wiring ---- */
    HS.wireAddButtons(host);
    HS.wireWishButtons(host);
    HS.wishlist.render();
    HS.applyImageFallbacks(host);

    /* Notification toggles auto-save */
    host.querySelectorAll("[data-pref]").forEach(function (input) {
      input.addEventListener("change", function () {
        prefs[input.getAttribute("data-pref")] = input.checked;
        localStorage.setItem(NOTIF_KEY, JSON.stringify(prefs));
        HS.cart.toast("Preferences saved");
      });
    });

    /* Cancel booking (persists so it stays cancelled) */
    host.querySelectorAll("[data-cancel]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-cancel");
        var c = loadJSON(CANCEL_KEY, []);
        if (c.indexOf(id) === -1) c.push(id);
        localStorage.setItem(CANCEL_KEY, JSON.stringify(c));
        var card = host.querySelector('.booking-card[data-booking="' + id + '"]');
        if (card) card.remove();
        HS.cart.toast("Booking cancelled");
      });
    });
  }

  function loadJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch (e) { return fallback; }
  }

  /* ---------- Past Experiences masonry ---------- */
  function pastGalleryHTML() {
    var entries = [
      { title: "Rishikesh Silence Retreat", date: "March 2026", loc: "Rishikesh", img: "1571896349842-33c89424de2d" },
      { title: "New Moon Sound Bath", date: "Feb 2026", loc: "Pune Studio", img: "1593810450967-f9c42742e326" },
      { title: "Rooftop Sunrise Flow", date: "Jan 2026", loc: "Pune", img: "1545389336-cf090694435e" },
      { title: "Breathwork Immersion", date: "Dec 2025", loc: "Goa", img: "1518611012118-696072aa579a" },
      { title: "Community Kirtan Evening", date: "Nov 2025", loc: "Pune", img: "1533109721025-d1ae7de8c9c7" },
      { title: "Coastal Yoga Weekend", date: "Oct 2025", loc: "Gokarna", img: "1599901860904-17e6ed7083a0" },
      { title: "Full Moon Gratitude Circle", date: "Sep 2025", loc: "Pune Rooftop", img: "1552196563-55cd4e45efb3" },
      { title: "Autumn Meditation Series", date: "Aug 2025", loc: "Online", img: "1506126613408-eca07ce68773" }
    ];
    return entries.map(function (e) {
      return '<figure class="card" data-reveal style="break-inside:avoid">' +
        '<div class="card__media" style="aspect-ratio:auto"><img src="' + HS.img(e.img, 700) + '" alt="' + e.title + '" loading="lazy" data-fallback></div>' +
        '<figcaption class="card__body">' +
          '<div class="card__meta">' + HS.icon("pin") + '<span>' + e.loc + ' · ' + e.date + '</span></div>' +
          '<h3 class="card__title" style="font-size:var(--step-1)">' + e.title + '</h3>' +
        '</figcaption></figure>';
    }).join("");
  }

  /* ============================================================
     PAGE DISPATCH — fill only the containers on this page
     ============================================================ */
  HS.renderPage = function () {
    var page = document.body.getAttribute("data-page");

    /* Shared home sections */
    fill("home-events", list(HS.data.programmes.slice(0, 3), HS.programmeCard));
    fill("home-products", list(HS.data.products.filter(function (p) { return p.featured; }).slice(0, 4), HS.productCard));
    fill("home-teachers", list(HS.data.teachers.slice(0, 4), HS.teacherCard));
    fill("home-blog", list(HS.data.blog.slice(0, 3), HS.blogCard));
    fill("home-testimonials", list(HS.data.testimonials, HS.testimonialSlide));
    fill("home-instagram", (HS.data.instagram || []).map(function (id) {
      return '<a class="ig-item" href="https://instagram.com/theheartspace" target="_blank" rel="noopener" aria-label="View on Instagram">' +
        '<img src="' + HS.img(id, 400) + '" alt="" loading="lazy" data-fallback>' + HS.icon("instagram") + '</a>';
    }).join(""));

    if (page === "programmes") {
      renderFilterable("programmes-grid", HS.data.programmes, HS.programmeCard, "type", TYPE_LABEL);
    }
    if (page === "shop") {
      var cats = {}; HS.data.products.forEach(function (p) { cats[p.category] = p.category; });
      renderFilterable("shop-grid", HS.data.products, HS.productCard, "category", cats);
    }
    if (page === "blog") fill("blog-grid", list(HS.data.blog, HS.blogCard));
    if (page === "faq") renderFaq();
    if (page === "programme-detail") renderProgrammeDetail();
    if (page === "product-detail") renderProductDetail();
    if (page === "cart") renderCartPage();
    if (page === "checkout") renderCheckout();
    if (page === "blog-post") renderBlogPost();
    if (page === "wishlist") renderWishlistPage();
    if (page === "dashboard") renderDashboard();
    if (page === "past") fill("past-grid", pastGalleryHTML());

    /* Any page with add-to-cart / wishlist buttons */
    HS.wireAddButtons(document);
    HS.wireWishButtons && HS.wireWishButtons(document);
    HS.wishlist && HS.wishlist.render();
    if (HS.applyImageFallbacks) HS.applyImageFallbacks(document);
    HS.initReveal && HS.initReveal();
  };

  /* Grid + filter chips driven by a field on each item */
  function renderFilterable(gridId, items, builder, field, labelMap) {
    var grid = document.getElementById(gridId);
    var chipWrap = document.getElementById(gridId + "-filters");
    if (!grid) return;

    var values = ["all"];
    items.forEach(function (i) { if (values.indexOf(i[field]) === -1) values.push(i[field]); });

    if (chipWrap) {
      chipWrap.innerHTML = values.map(function (v, idx) {
        var label = v === "all" ? "All" : (labelMap[v] || v);
        return '<button class="filter-chip' + (idx === 0 ? " is-active" : "") +
          '" data-filter="' + v + '">' + label + '</button>';
      }).join("");
      chipWrap.querySelectorAll("[data-filter]").forEach(function (chip) {
        chip.addEventListener("click", function () {
          chipWrap.querySelectorAll(".filter-chip").forEach(function (c) { c.classList.remove("is-active"); });
          chip.classList.add("is-active");
          draw(chip.getAttribute("data-filter"));
        });
      });
    }

    function draw(filter) {
      var shown = filter === "all" ? items : items.filter(function (i) { return i[field] === filter; });
      grid.innerHTML = list(shown, builder);
      HS.wireAddButtons(grid);
      HS.wireWishButtons && HS.wireWishButtons(grid);
      HS.wishlist && HS.wishlist.render();
      HS.applyImageFallbacks(grid);
      HS.initReveal();
    }
    draw("all");
  }

  /* FAQ grouped by category with accordions + live search */
  function renderFaq() {
    var wrap = document.getElementById("faq-list");
    if (!wrap) return;
    var cats = {};
    HS.data.faqs.forEach(function (f) { (cats[f.cat] = cats[f.cat] || []).push(f); });

    wrap.innerHTML = Object.keys(cats).map(function (cat) {
      var items = cats[cat].map(function (f) {
        return '<div class="accordion__item faq-item" data-text="' + (f.q + " " + f.a).toLowerCase() + '">' +
          '<button class="accordion__trigger" aria-expanded="false"><span>' + f.q + '</span>' + HS.icon("chevron") + '</button>' +
          '<div class="accordion__panel"><p>' + f.a + '</p></div>' +
        '</div>';
      }).join("");
      return '<div class="faq-group" data-reveal>' +
        '<h3 class="faq-group__title">' + cat + '</h3>' +
        '<div class="accordion" data-accordion data-accordion-multi>' + items + '</div>' +
      '</div>';
    }).join("");

    /* live search */
    var search = document.getElementById("faq-search");
    if (search) {
      search.addEventListener("input", function () {
        var q = search.value.trim().toLowerCase();
        wrap.querySelectorAll(".faq-item").forEach(function (item) {
          item.style.display = item.getAttribute("data-text").indexOf(q) > -1 ? "" : "none";
        });
        wrap.querySelectorAll(".faq-group").forEach(function (g) {
          var any = Array.prototype.some.call(g.querySelectorAll(".faq-item"), function (i) { return i.style.display !== "none"; });
          g.style.display = any ? "" : "none";
        });
      });
    }
  }
})();

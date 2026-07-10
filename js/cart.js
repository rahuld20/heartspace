/* ============================================================
   THE HEARTSPACE — Cart (cart.js)
   ------------------------------------------------------------
   A small, self-contained shopping cart. State is persisted in
   localStorage so it survives page changes and refreshes — no
   backend needed for the Phase-1 experience. When Phase-0 is
   live, swap the save/load helpers for real API calls.

   Public API (all under window.HS.cart):
     HS.cart.add(product, qty, variant)
     HS.cart.remove(lineId)
     HS.cart.setQty(lineId, qty)
     HS.cart.items()      -> array of lines
     HS.cart.count()      -> total item count
     HS.cart.subtotal()   -> subtotal in the active currency
     HS.cart.openDrawer() / closeDrawer()

   Depends on: data.js, layout.js (for HS.icon, HS.formatPrice)
   ============================================================ */
(function () {
  "use strict";

  var KEY = "heartspace_cart_v1";
  var lines = load();

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { return []; }
  }
  function save() {
    localStorage.setItem(KEY, JSON.stringify(lines));
    render();
  }

  /* ---------- Mutations ---------- */
  function add(product, qty, variant) {
    qty = qty || 1;
    var id = product.id + (variant ? "::" + variant : "");
    var existing = lines.find(function (l) { return l.id === id; });
    if (existing) {
      existing.qty += qty;
    } else {
      lines.push({
        id: id,
        productId: product.id,
        name: product.name,
        variant: variant || "",
        price: product.price,
        priceUSD: product.priceUSD,
        img: HS.img(product.img, 200),
        qty: qty
      });
    }
    save();
    toast(product.name + " added to your cart");
    openDrawer();
  }

  function remove(lineId) {
    lines = lines.filter(function (l) { return l.id !== lineId; });
    save();
  }

  function setQty(lineId, qty) {
    var line = lines.find(function (l) { return l.id === lineId; });
    if (!line) return;
    line.qty = Math.max(1, qty);
    save();
  }

  function count() {
    return lines.reduce(function (n, l) { return n + l.qty; }, 0);
  }

  function subtotal() {
    var usd = HS.currency && HS.currency.code === "USD";
    return lines.reduce(function (sum, l) {
      return sum + (usd ? l.priceUSD : l.price) * l.qty;
    }, 0);
  }

  /* ---------- Drawer + badge rendering ---------- */
  var drawer, backdrop;

  function buildDrawer() {
    backdrop = document.createElement("div");
    backdrop.className = "cart-backdrop";
    backdrop.addEventListener("click", closeDrawer);

    drawer = document.createElement("aside");
    drawer.className = "cart-drawer";
    drawer.setAttribute("aria-label", "Shopping cart");
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);
  }

  function render() {
    /* Update the header badge */
    var badge = document.querySelector(".cart-count");
    if (badge) {
      var c = count();
      badge.textContent = c;
      badge.classList.toggle("is-visible", c > 0);
    }
    if (!drawer) return;

    var checkoutHref = (document.body.getAttribute("data-root") || "./") + "cart.html";

    if (!lines.length) {
      drawer.innerHTML =
        header("Your Cart") +
        '<div class="cart-empty">' +
          HS.icon("cart") +
          '<p style="margin-top:1rem">Your cart is quietly empty.</p>' +
          '<a class="btn btn--ghost btn--sm" style="margin-top:1rem" href="' +
            (document.body.getAttribute("data-root") || "./") + '/shop.html">Explore Essentials</a>' +
        '</div>';
      wireHead();
      return;
    }

    var itemsHTML = lines.map(function (l) {
      return '<div class="cart-item">' +
        '<img src="' + l.img + '" alt="" data-fallback>' +
        '<div>' +
          '<div class="cart-item__name">' + l.name + '</div>' +
          (l.variant ? '<div class="cart-item__variant">' + l.variant + '</div>' : "") +
          '<div class="qty" style="margin-top:.4rem">' +
            '<button data-dec="' + l.id + '" aria-label="Decrease">' + HS.icon("minus") + '</button>' +
            '<input value="' + l.qty + '" readonly aria-label="Quantity">' +
            '<button data-inc="' + l.id + '" aria-label="Increase">' + HS.icon("plus") + '</button>' +
          '</div>' +
        '</div>' +
        '<div style="text-align:right">' +
          '<div class="card__price" style="font-size:var(--step-0)">' + HS.formatPrice(l.price, l.priceUSD, l.qty) + '</div>' +
          '<button class="cart-item__remove" data-remove="' + l.id + '">Remove</button>' +
        '</div>' +
      '</div>';
    }).join("");

    drawer.innerHTML =
      header("Your Cart") +
      '<div class="cart-drawer__items">' + itemsHTML + '</div>' +
      '<div class="cart-drawer__foot stack">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline">' +
          '<span class="muted">Subtotal</span>' +
          '<span class="card__price">' + HS.formatPrice(subtotalInr(), subtotalUsd()) + '</span>' +
        '</div>' +
        '<p class="muted" style="font-size:var(--step--1)">Shipping & taxes calculated at checkout · Essentials ship within India only.</p>' +
        '<a class="btn btn--gold btn--block" href="' + checkoutHref + '">Continue to Checkout</a>' +
      '</div>';
    wireHead();
    wireItems();
    if (window.HS.applyImageFallbacks) HS.applyImageFallbacks(drawer);
  }

  function subtotalInr() { return lines.reduce(function (s, l) { return s + l.price * l.qty; }, 0); }
  function subtotalUsd() { return lines.reduce(function (s, l) { return s + l.priceUSD * l.qty; }, 0); }

  function header(title) {
    return '<div class="cart-drawer__head">' +
      '<h3 style="font-size:var(--step-1)">' + title + '</h3>' +
      '<button class="icon-btn" data-cart-close aria-label="Close cart">' + HS.icon("close") + '</button>' +
      '</div>';
  }

  function wireHead() {
    var c = drawer.querySelector("[data-cart-close]");
    if (c) c.addEventListener("click", closeDrawer);
  }

  function wireItems() {
    drawer.querySelectorAll("[data-remove]").forEach(function (b) {
      b.addEventListener("click", function () { remove(b.getAttribute("data-remove")); });
    });
    drawer.querySelectorAll("[data-inc]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-inc");
        var line = lines.find(function (l) { return l.id === id; });
        setQty(id, line.qty + 1);
      });
    });
    drawer.querySelectorAll("[data-dec]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-dec");
        var line = lines.find(function (l) { return l.id === id; });
        setQty(id, line.qty - 1);
      });
    });
  }

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
  }

  /* ---------- Toast ---------- */
  var toastWrap;
  function toast(message) {
    if (!toastWrap) {
      toastWrap = document.createElement("div");
      toastWrap.className = "toast-wrap";
      document.body.appendChild(toastWrap);
    }
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = HS.icon("check") + "<span>" + message + "</span>";
    toastWrap.appendChild(el);
    requestAnimationFrame(function () { el.classList.add("is-visible"); });
    setTimeout(function () {
      el.classList.remove("is-visible");
      setTimeout(function () { el.remove(); }, 500);
    }, 2600);
  }

  /* ---------- Init ---------- */
  HS.cart = {
    add: add, remove: remove, setQty: setQty,
    items: function () { return lines.slice(); },
    count: count, subtotal: subtotal,
    subtotalInr: subtotalInr, subtotalUsd: subtotalUsd,
    openDrawer: openDrawer, closeDrawer: closeDrawer,
    toast: toast, render: render
  };

  HS.initCart = function () {
    buildDrawer();
    render();
    /* Any element with [data-cart-open] opens the drawer */
    document.addEventListener("click", function (e) {
      var opener = e.target.closest("[data-cart-open]");
      if (opener) { e.preventDefault(); openDrawer(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDrawer();
    });
  };
})();

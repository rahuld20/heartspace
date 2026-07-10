/* ============================================================
   THE HEARTSPACE — Wishlist (wishlist.js)
   ------------------------------------------------------------
   A small "save for later" list, mirroring the cart: state is
   kept in localStorage so it survives navigation and refreshes.
   Product cards show a heart toggle; the header shows a count.

   Public API (window.HS.wishlist):
     HS.wishlist.toggle(product)   add or remove
     HS.wishlist.has(id)           -> boolean
     HS.wishlist.remove(id)
     HS.wishlist.items()           -> array
     HS.wishlist.count()           -> number
     HS.wishlist.render()          refresh header badge + hearts

   Depends on: data.js, layout.js (HS.icon), main.js (HS.formatPrice)
   ============================================================ */
(function () {
  "use strict";

  var KEY = "heartspace_wishlist_v1";
  var ids = load();          // array of product ids

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { return []; }
  }
  function save() {
    localStorage.setItem(KEY, JSON.stringify(ids));
    render();
  }

  function has(id) { return ids.indexOf(id) > -1; }

  function toggle(product) {
    if (has(product.id)) {
      remove(product.id);
      HS.cart.toast(product.name + " removed from wishlist");
    } else {
      ids.push(product.id);
      save();
      HS.cart.toast(product.name + " saved to wishlist");
    }
  }

  function remove(id) {
    ids = ids.filter(function (x) { return x !== id; });
    save();
  }

  function items() {
    return ids
      .map(function (id) { return HS.data.products.find(function (p) { return p.id === id; }); })
      .filter(Boolean);
  }

  function count() { return ids.length; }

  /* Update the header badge + every heart button on the page */
  function render() {
    document.querySelectorAll(".wish-count").forEach(function (badge) {
      badge.textContent = ids.length;
      badge.classList.toggle("is-visible", ids.length > 0);
    });
    document.querySelectorAll("[data-wish]").forEach(function (btn) {
      var on = has(btn.getAttribute("data-wish"));
      btn.classList.toggle("is-wished", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    /* If we're on the wishlist page, re-render its list */
    if (HS.renderWishlistPage) HS.renderWishlistPage();
  }

  /* Any element with [data-wish] toggles that product */
  HS.wireWishButtons = function (scope) {
    (scope || document).querySelectorAll("[data-wish]").forEach(function (btn) {
      if (btn.__wishWired) return; btn.__wishWired = true;
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var product = HS.data.products.find(function (p) { return p.id === btn.getAttribute("data-wish"); });
        if (product) toggle(product);
      });
    });
  };

  HS.wishlist = {
    toggle: toggle, has: has, remove: remove,
    items: items, count: count, render: render
  };

  HS.initWishlist = function () {
    HS.wireWishButtons(document);
    render();
  };
})();

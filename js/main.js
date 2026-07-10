/* ============================================================
   THE HEARTSPACE — Main (main.js)
   ------------------------------------------------------------
   The orchestrator. Runs last, after all other scripts have
   defined their pieces on window.HS. Responsibilities:
     • currency state + price formatting (INR ⇄ USD)
     • boot the shared layout, cart, motion & 3D hero
     • generic UI: accordions, tabbed sections, form validation
   ============================================================ */
(function () {
  "use strict";

  /* ============================================================
     CURRENCY
     Phase 1 shows prices in INR or USD. Admin-set per-currency
     pricing (from the PRD) is mocked here as two fixed fields on
     each item (price / priceUSD) to avoid awkward conversions.
     ============================================================ */
  var CUR_KEY = "heartspace_currency";

  function loadCurrency() {
    var code = localStorage.getItem(CUR_KEY) || "INR";
    return HS.data.currencies.find(function (c) { return c.code === code; }) || HS.data.currencies[0];
  }
  HS.currency = loadCurrency();

  HS.setCurrency = function (code) {
    var found = HS.data.currencies.find(function (c) { return c.code === code; });
    if (!found) return;
    HS.currency = found;
    localStorage.setItem(CUR_KEY, code);
    /* Update the header pill + selected state without a full reload */
    document.querySelectorAll(".currency__code").forEach(function (el) { el.textContent = found.code; });
    document.querySelectorAll(".currency__flag").forEach(function (el) { el.textContent = found.flag; });
    document.querySelectorAll(".currency__menu button").forEach(function (b) {
      b.setAttribute("aria-selected", String(b.getAttribute("data-code") === code));
    });
    /* Re-render anything price-aware */
    if (HS.cart) HS.cart.render();
    document.dispatchEvent(new CustomEvent("currencychange", { detail: found }));
  };

  /* Format a price in the ACTIVE currency.
     - INR uses the Indian grouping system (1,00,000)
     - Free items read "Free" */
  HS.formatPrice = function (inr, usd, qty) {
    qty = qty || 1;
    var usdActive = HS.currency.code === "USD";
    var value = (usdActive ? usd : inr) * qty;
    if (!value) return "Free";
    if (usdActive) return "$" + value.toLocaleString("en-US");
    return "₹" + value.toLocaleString("en-IN");
  };

  /* ============================================================
     GENERIC UI
     ============================================================ */

  /* Accordions — any [data-accordion] with .accordion__item > button */
  function initAccordions() {
    document.querySelectorAll("[data-accordion] .accordion__trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".accordion__item");
        var open = item.classList.contains("is-open");
        /* close siblings for a clean single-open accordion */
        if (!btn.closest("[data-accordion-multi]")) {
          item.parentElement.querySelectorAll(".accordion__item.is-open").forEach(function (i) {
            i.classList.remove("is-open");
            i.querySelector(".accordion__trigger").setAttribute("aria-expanded", "false");
          });
        }
        item.classList.toggle("is-open", !open);
        btn.setAttribute("aria-expanded", String(!open));
      });
    });
  }

  /* Tabs — [data-tabs] with [data-tab] triggers + [data-panel] panels */
  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (group) {
      var triggers = group.querySelectorAll("[data-tab]");
      var panels = group.querySelectorAll("[data-panel]");
      triggers.forEach(function (t) {
        t.addEventListener("click", function () {
          var key = t.getAttribute("data-tab");
          triggers.forEach(function (x) {
            x.classList.toggle("is-active", x === t);
            x.setAttribute("aria-selected", String(x === t));
          });
          panels.forEach(function (p) {
            p.hidden = p.getAttribute("data-panel") !== key;
          });
          /* keep the tab shareable via the URL, per the PRD */
          if (history.replaceState) history.replaceState(null, "", "?tab=" + key);
        });
      });
    });
  }

  /* ============================================================
     FORMS — lightweight validation + friendly success states.
     Works for [data-newsletter], [data-form] (demo/teacher/contact).
     No backend yet: on success we show the on-brand confirmation.
     ============================================================ */
  function initForms() {
    document.querySelectorAll("form[data-newsletter], form[data-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!validate(form)) return;
        var authType = form.getAttribute("data-auth");
        if (authType) return handleAuth(form, authType);
        showSuccess(form);
      });
      /* Live feedback: filter keystrokes so invalid characters can't be
         typed at all, re-check a field when the user leaves it, and clear
         the error the moment they start correcting it. */
      form.querySelectorAll(".input, .select, .textarea").forEach(function (input) {
        input.addEventListener("input", function () {
          filterInput(input);
          var f = input.closest(".field");
          if (f) f.classList.remove("is-invalid");
        });
        input.addEventListener("blur", function () {
          if (input.value.trim() !== "" || input.hasAttribute("required")) markField(input);
        });
      });
    });
  }

  /* Rules — a field is checked by its type / data-rule attribute.
     name  -> letters, spaces and . ' - only, min 2 chars
     phone -> 7–15 digits (spaces, +, (), - allowed as separators)
     email -> standard email shape                                   */
  var RULES = {
    name:  { test: function (v) { return /^[A-Za-z][A-Za-z .'-]*$/.test(v) && v.replace(/[^A-Za-z]/g, "").length >= 2; }, msg: "Please enter a valid name (letters only)." },
    phone: { test: function (v) { return v.replace(/\D/g, "").length === 10; }, msg: "Please enter a valid 10-digit mobile number." },
    email: { test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, msg: "Please enter a valid email address." }
  };

  function ruleFor(input) {
    var r = input.getAttribute("data-rule");
    if (r && RULES[r]) return r;
    if (input.type === "email") return "email";
    if (input.type === "tel") return "phone";
    return null;
  }

  /* Live keystroke filter — strips characters that don't belong so the
     user simply cannot type a number into a name or a letter into a phone. */
  function filterInput(input) {
    var rule = ruleFor(input);
    if (rule === "name") {
      var n = input.value.replace(/[^A-Za-z .'-]/g, "");
      if (n !== input.value) input.value = n;
    } else if (rule === "phone") {
      var d = input.value.replace(/\D/g, "").slice(0, 10);
      if (d !== input.value) input.value = d;
    }
  }

  /* Returns true when the field is valid; also toggles the error UI. */
  function markField(input) {
    var field = input.closest(".field");
    var v = input.value.trim();
    var required = input.hasAttribute("required");
    var valid = true;

    if (input.type === "checkbox") {
      valid = !required || input.checked;
    } else if (v === "") {
      valid = !required;                    // empty optional fields are fine
    } else {
      var rule = ruleFor(input);
      if (rule) valid = RULES[rule].test(v);
      var min = parseInt(input.getAttribute("minlength") || "0", 10);
      if (valid && min && v.length < min) valid = false;
    }

    if (field) {
      field.classList.toggle("is-invalid", !valid);
      /* swap in the rule-specific message when available */
      var err = field.querySelector(".error");
      var rule2 = ruleFor(input);
      if (err && !valid && v !== "" && rule2 && RULES[rule2]) err.textContent = RULES[rule2].msg;
    }
    return valid;
  }

  function validate(form) {
    var ok = true, firstBad = null;
    form.querySelectorAll("[required], [data-rule]").forEach(function (input) {
      var valid = markField(input);
      if (!valid && !firstBad) firstBad = input;
      ok = ok && valid;
    });
    if (firstBad) firstBad.focus();
    return ok;
  }

  /* Login / register submit → talk to HS.auth, then redirect to the
     page the user was heading to (?next=…) or their dashboard. */
  function handleAuth(form, type) {
    var val = function (name) {
      var el = form.querySelector('[name="' + name + '"]');
      return el ? el.value.trim() : "";
    };
    var result = type === "login"
      ? HS.auth.login(val("email"), val("password"))
      : HS.auth.register({ name: val("name"), email: val("email"), phone: val("phone"), password: val("password") });

    var alert = form.querySelector(".form-alert");
    if (!result.ok) {
      if (alert) { alert.textContent = result.error; alert.hidden = false; }
      return;
    }
    var root = document.body.getAttribute("data-root") || "./";
    var next = new URLSearchParams(location.search).get("next");
    location.href = root + (next || "dashboard.html");
  }

  function showSuccess(form) {
    var message = form.getAttribute("data-success") ||
      "You're in! Watch this space — beautiful things are coming.";
    var card = document.createElement("div");
    card.className = "form-success";
    card.innerHTML =
      '<div class="form-success__mark">' + HS.icon("check") + '</div>' +
      '<p class="serif" style="font-size:var(--step-1)">' + message + '</p>';
    form.replaceWith(card);
    requestAnimationFrame(function () { card.classList.add("is-in"); });
  }

  /* ============================================================
     BOOT
     ============================================================ */
  /* Sign out from anywhere: any [data-signout] element logs out + goes home */
  function initSignOut() {
    document.addEventListener("click", function (e) {
      var el = e.target.closest("[data-signout]");
      if (!el) return;
      e.preventDefault();
      if (HS.auth) HS.auth.logout();
      location.href = (document.body.getAttribute("data-root") || "./") + "index.html";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (HS.initAuth) HS.initAuth();   // seed demo account + ready session
    HS.buildLayout();          // header + footer (reflects sign-in state)
    HS.initCart();             // cart drawer + badge
    initSignOut();
    if (HS.initWishlist) HS.initWishlist();  // wishlist state + header badge
    if (HS.initSearch) HS.initSearch();      // global search overlay
    if (HS.renderPage) HS.renderPage();   // page-specific content (render.js)
    HS.applyImageFallbacks();  // guard every image
    HS.initReveal();           // scroll-reveal
    HS.initParallax();         // parallax depth
    HS.initCountUp();          // animated stats
    HS.initHero3D();           // Three.js ambient hero (if present)
    initAccordions();
    initTabs();
    initForms();
  });
})();

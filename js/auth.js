/* ============================================================
   THE HEARTSPACE — Auth (auth.js)
   ------------------------------------------------------------
   A lightweight, client-side account system for the Phase-1 demo.
   Users can browse the whole site freely; an account is only asked
   for at checkout. Accounts + the active session live in
   localStorage so the flow is fully functional to demo to a client.

   ⚠️  Demo only: passwords are stored in plain localStorage. In
   production this is replaced by the Phase-0 backend (hashed
   passwords, JWT sessions, email verification — per the PRD).

   Public API (window.HS.auth):
     HS.auth.current()          -> the signed-in user object | null
     HS.auth.isIn()             -> boolean
     HS.auth.login(email, pw)   -> { ok, error?, user? }
     HS.auth.register({...})    -> { ok, error?, user? }
     HS.auth.logout()
   ============================================================ */
(function () {
  "use strict";

  var USERS = "heartspace_users";
  var SESSION = "heartspace_session";

  function load(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch (e) { return fallback; }
  }
  function save(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

  /* Seed one demo account the first time, so the client can sign in
     immediately with known credentials (shown on the login page). */
  function seed() {
    if (!localStorage.getItem(USERS)) {
      save(USERS, [{
        name: "Ananya Rao",
        email: "ananya@heartspace.in",
        phone: "9876543210",
        password: "demo1234",
        joined: "June 2025"
      }]);
    }
  }

  function findUser(email) {
    return load(USERS, []).find(function (u) {
      return u.email.toLowerCase() === String(email).toLowerCase();
    });
  }

  HS.auth = {
    current: function () {
      var email = localStorage.getItem(SESSION);
      return email ? (findUser(email) || null) : null;
    },
    isIn: function () { return !!this.current(); },

    login: function (email, password) {
      var u = findUser(email);
      if (!u) return { ok: false, error: "We couldn't find an account with that email." };
      if (u.password !== password) return { ok: false, error: "That password doesn't match. Please try again." };
      localStorage.setItem(SESSION, u.email);
      return { ok: true, user: u };
    },

    register: function (d) {
      if (findUser(d.email)) return { ok: false, error: "An account with that email already exists — please sign in." };
      var users = load(USERS, []);
      var u = { name: d.name, email: d.email, phone: d.phone || "", password: d.password, joined: "Just now" };
      users.push(u);
      save(USERS, users);
      localStorage.setItem(SESSION, u.email);
      return { ok: true, user: u };
    },

    logout: function () { localStorage.removeItem(SESSION); }
  };

  HS.initAuth = function () { seed(); };
})();

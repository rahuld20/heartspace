/* ============================================================
   THE HEARTSPACE — Data & Icons (data.js)
   ------------------------------------------------------------
   All mock content lives here in ONE place so pages stay clean
   and, when the Phase-0 backend is ready, you only swap this
   file's arrays for real API calls. Nothing else needs to change.

   Everything hangs off a single global: window.HS
   ============================================================ */
window.HS = window.HS || {};

/* ---------- Image helper -------------------------------------
   Builds a stable Unsplash URL from a photo id. If a photo ever
   fails to load, reveal.js swaps in an on-brand gradient, so the
   layout never breaks. Replace with your own CDN later.
------------------------------------------------------------- */
HS.img = function (id, w) {
  w = w || 900;
  return "https://images.unsplash.com/photo-" + id +
         "?auto=format&fit=crop&w=" + w + "&q=80";
};

/* ---------- Inline SVG icon set (Phosphor-style, soft) -------
   Usage: HS.icon('cart')  ->  returns an <svg> string.
   Kept as strokes so they inherit currentColor and stay crisp.
------------------------------------------------------------- */
HS.icons = {
  arrow:   '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowDown:'<path d="M12 5v14M6 13l6 6 6-6"/>',
  cart:    '<path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.78L21 8H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>',
  user:    '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  heart:   '<path d="M12 20s-7-4.5-9.5-9A5 5 0 0 1 12 6a5 5 0 0 1 9.5 5c-2.5 4.5-9.5 9-9.5 9z"/>',
  star:    '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8-4.3-4.1 5.9-.9L12 3z" fill="currentColor" stroke="none"/>',
  check:   '<path d="M20 6L9 17l-5-5"/>',
  close:   '<path d="M6 6l12 12M18 6L6 18"/>',
  clock:   '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:     '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/>',
  video:   '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
  leaf:    '<path d="M11 21c-4 0-8-3-8-9 0-5 5-9 17-9 0 12-4 17-9 18z"/><path d="M11 21c0-6 2-9 6-12"/>',
  lotus:   '<path d="M12 20c-4 0-7-2-8-5 2 0 3 .5 4 1 0-3-1-5-3-7 3 0 5 1.5 7 4 2-2.5 4-4 7-4-2 2-3 4-3 7 1-.5 2-1 4-1-1 3-4 5-8 5z"/>',
  spark:   '<path d="M12 3v6M12 15v6M3 12h6M15 12h6" /><path d="M12 9a3 3 0 0 0 3 3 3 3 0 0 0-3 3 3 3 0 0 0-3-3 3 3 0 0 0 3-3z" fill="currentColor" stroke="none"/>',
  quote:   '<path d="M7 7c-2 1-3 3-3 6h3v4H4V13c0-3 1-5 3-6zm9 0c-2 1-3 3-3 6h3v4h-3V13c0-3 1-5 3-6z" fill="currentColor" stroke="none"/>',
  play:    '<circle cx="12" cy="12" r="9"/><path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none"/>',
  minus:   '<path d="M5 12h14"/>',
  plus:    '<path d="M12 5v14M5 12h14"/>',
  whatsapp:'<path d="M20 12a8 8 0 0 1-11.9 7L4 20l1-4.1A8 8 0 1 1 20 12z"/><path d="M9 9c0 3 3 6 6 6 .5 0 1-.3 1-1 0-.3-1.5-1-2-1s-1 1-1.5 1S9.5 12 9.5 11.5 10 10 10 9.5 9.3 8 9 8c-.7 0-1 .5-1 1z" fill="currentColor" stroke="none"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/>',
  facebook:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z" fill="currentColor" stroke="none"/>',
  youtube: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M11 9l4 3-4 3V9z" fill="currentColor" stroke="none"/>',
  pinterest:'<circle cx="12" cy="12" r="9"/><path d="M9 20c-.5-2 1-6 1.5-8M9.5 10a2.5 2.5 0 1 1 4.5 1.5c-1 1.5-3 1.5-3.5 0"/>',
  linkedin:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M16 17v-4" />',
  mail:    '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>',
  search:  '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  filter:  '<path d="M4 6h16M7 12h10M10 18h4"/>',
  globe:   '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>'
};

HS.icon = function (name, cls) {
  var path = HS.icons[name] || "";
  return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" ' +
         'stroke="currentColor" stroke-width="1.6" stroke-linecap="round" ' +
         'stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
};

/* ---------- Teachers ---------------------------------------- */
HS.data = HS.data || {};

HS.data.teachers = [
  { id: "maya",   name: "Maya Iyer",     specialty: "Hatha & Yin Yoga",     photo: "1544005313-94ddf0286df2", ig: "maya.moves" },
  { id: "arjun",  name: "Arjun Rao",     specialty: "Breathwork & Pranayama", photo: "1507003211169-0a1dd7228f2d", ig: "arjun.breathes" },
  { id: "sara",   name: "Sara Menon",    specialty: "Sound Healing",        photo: "1524504388940-b1c1722653e1", ig: "sara.sound" },
  { id: "devika", name: "Devika Nair",   specialty: "Meditation & Mindfulness", photo: "1438761681033-6461ffad8d80", ig: "devika.still" }
];

/* ---------- Programmes (sessions / workshops / retreats / online / events) */
HS.data.programmes = [
  { id: "p1", slug: "morning-hatha-flow", type: "session",  title: "Morning Hatha Flow",
    teacher: "maya", mode: "Online", location: "Online via Zoom", date: "Mon–Fri · 7:00 AM IST",
    price: 600, priceUSD: 9, img: "1588286840104-8957b019727f", spots: 6,
    blurb: "Greet the day with a gentle, grounding flow to awaken breath and body." },
  { id: "p2", slug: "breathwork-release", type: "workshop", title: "Breathwork Release",
    teacher: "arjun", mode: "In-person", location: "The HeartSpace Studio, Pune", date: "Sat · 24 Aug · 4:00 PM",
    price: 2400, priceUSD: 32, img: "1518611012118-696072aa579a", spots: 3, earlyBird: true,
    blurb: "A 90-minute conscious-connected breathing journey to release and reset." },
  { id: "p3", slug: "himalayan-silence-retreat", type: "retreat", title: "Himalayan Silence Retreat",
    teacher: "devika", mode: "In-person", location: "Rishikesh · 4 Days", date: "12–15 Sep",
    price: 38000, priceUSD: 460, img: "1571896349842-33c89424de2d", spots: 8,
    blurb: "Four days of silence, sunrise practice and stillness above the Ganga." },
  { id: "p4", slug: "sound-bath-immersion", type: "session", title: "Sound Bath Immersion",
    teacher: "sara", mode: "In-person", location: "The HeartSpace Studio, Pune", date: "Fri · 30 Aug · 7:30 PM",
    price: 1200, priceUSD: 16, img: "1593810450967-f9c42742e326", spots: 12,
    blurb: "Lie back as singing bowls and gong wash over you in waves of resonance." },
  { id: "p5", slug: "28-day-meditation", type: "online", title: "28 Days of Stillness",
    teacher: "devika", mode: "Online", location: "Self-paced · 28 modules", date: "Start anytime",
    price: 4500, priceUSD: 58, img: "1506126613408-eca07ce68773", spots: 999,
    blurb: "A month-long guided meditation programme to build a daily practice that lasts." },
  { id: "p6", slug: "full-moon-circle", type: "event", title: "Full Moon Gratitude Circle",
    teacher: "maya", mode: "In-person", location: "Rooftop · Pune", date: "Sun · 8 Sep · 6:30 PM",
    price: 0, priceUSD: 0, img: "1533109721025-d1ae7de8c9c7", spots: 20,
    blurb: "A free community gathering of gratitude, chanting and shared intention." },
  { id: "p7", slug: "yin-deep-stretch", type: "session", title: "Yin & Deep Stretch",
    teacher: "maya", mode: "Online", location: "Online via Zoom", date: "Wed · 8:00 PM IST",
    price: 700, priceUSD: 10, img: "1552196563-55cd4e45efb3", spots: 9,
    blurb: "Slow, floor-based holds that open the hips and quiet a busy mind." },
  { id: "p8", slug: "weekend-yoga-immersion", type: "workshop", title: "Weekend Yoga Immersion",
    teacher: "arjun", mode: "In-person", location: "The HeartSpace Studio, Pune", date: "14–15 Sep",
    price: 5600, priceUSD: 72, img: "1599901860904-17e6ed7083a0", spots: 5, earlyBird: true,
    blurb: "Two days to deepen alignment, philosophy and personal practice." }
];

/* ---------- Wellness Essentials (products — India-only shipping) */
HS.data.products = [
  { id: "m1", slug: "cork-yoga-mat", name: "Cork & Rubber Yoga Mat", category: "Mats",
    price: 3200, priceUSD: 42, img: "1601925260368-ae2f83cf8b7f", rating: 4.9, reviews: 68, stock: 12, featured: true,
    blurb: "Naturally grippy cork surface on a sustainable tree-rubber base." },
  { id: "c1", slug: "buckwheat-meditation-cushion", name: "Buckwheat Meditation Cushion", category: "Cushions",
    price: 1800, priceUSD: 24, img: "1591291621164-2c6367723315", rating: 4.8, reviews: 41, stock: 3, featured: true,
    blurb: "A firm, height-giving zafu that keeps the spine tall and hips open." },
  { id: "j1", slug: "intention-journal", name: "The Intention Journal", category: "Journals",
    price: 950, priceUSD: 13, img: "1517842645767-c639042777db", rating: 4.9, reviews: 122, stock: 30, featured: true,
    blurb: "90 days of guided prompts for gratitude, reflection and intention." },
  { id: "o1", slug: "calm-essential-oil", name: "Calm — Essential Oil Blend", category: "Essential Oils",
    price: 1400, priceUSD: 19, img: "1608571423902-eed4a5ad8108", rating: 4.7, reviews: 55, stock: 0, featured: true,
    blurb: "Lavender, vetiver and frankincense to soften the edges of the day." },
  { id: "cr1", slug: "clear-quartz-set", name: "Clear Quartz Crystal Set", category: "Crystals",
    price: 2200, priceUSD: 29, img: "1610348725531-843dff563e2c", rating: 4.6, reviews: 33, stock: 7,
    blurb: "A hand-picked trio of clear quartz points for clarity and focus." },
  { id: "i1", slug: "brass-incense-burner", name: "Brass Incense Burner", category: "Incense Burners",
    price: 1650, priceUSD: 22, img: "1602192509154-0b900ee1f851", rating: 4.8, reviews: 27, stock: 5,
    blurb: "A hand-finished brass holder for cones and sticks alike." },
  { id: "cl1", slug: "organic-cotton-shawl", name: "Organic Cotton Meditation Shawl", category: "Clothing",
    price: 2800, priceUSD: 37, img: "1519744792095-2f2205e87b6f", rating: 4.9, reviews: 19, stock: 14,
    blurb: "A soft, breathable wrap to keep you warm through long sits." },
  { id: "m2", slug: "linen-bolster", name: "Linen Yoga Bolster", category: "Cushions",
    price: 2600, priceUSD: 34, img: "1591343395082-e120087004b4", rating: 4.7, reviews: 44, stock: 9,
    blurb: "A supportive bolster for restorative poses and deep release." }
];

/* ---------- Testimonials ------------------------------------ */
HS.data.testimonials = [
  { quote: "I arrived exhausted and left feeling like I'd remembered how to breathe. The HeartSpace is exactly what its name promises.", name: "Ananya R.", context: "Himalayan Silence Retreat", rating: 5 },
  { quote: "The online meditation programme rebuilt my daily practice after years of stopping and starting. Gentle, wise, never preachy.", name: "David M.", context: "28 Days of Stillness", rating: 5 },
  { quote: "Sara's sound bath is unlike anything I've experienced. I felt every knot in my body simply let go.", name: "Priya S.", context: "Sound Bath Immersion", rating: 5 },
  { quote: "As a beginner I was nervous, but the morning flow made me feel held from the very first class.", name: "Rohan K.", context: "Morning Hatha Flow", rating: 5 }
];

/* ---------- Blog posts -------------------------------------- */
HS.data.blog = [
  { slug: "the-art-of-doing-nothing", title: "The Quiet Art of Doing Nothing", category: "Mindfulness",
    date: "2 July 2026", read: "5 min", img: "1470137237906-d8a4f71e1966",
    excerpt: "Rest is not a reward for work completed. It is the ground from which everything grows." },
  { slug: "breath-as-an-anchor", title: "Breath as an Anchor in an Anxious World", category: "Breathwork",
    date: "24 June 2026", read: "7 min", img: "1506126613408-eca07ce68773",
    excerpt: "When the mind races ahead, the breath is always here — a doorway back to the present." },
  { slug: "why-we-retreat", title: "Why We Retreat", category: "Retreats",
    date: "11 June 2026", read: "6 min", img: "1571896349842-33c89424de2d",
    excerpt: "Sometimes the only way forward is to step fully away. On the quiet power of retreat." },
  { slug: "building-a-home-practice", title: "Building a Home Practice That Lasts", category: "Yoga",
    date: "30 May 2026", read: "8 min", img: "1588286840104-8957b019727f",
    excerpt: "Five gentle, sustainable ways to bring your practice off the mat and into your mornings." }
];

/* ---------- FAQ -------------------------------------------- */
HS.data.faqs = [
  { cat: "Sessions & Classes", q: "How do I book a class?", a: "Browse Programmes, choose a session, and select ‘Book Now’. You can pay in INR (India) or your local currency (international). A confirmation is sent by email and WhatsApp." },
  { cat: "Sessions & Classes", q: "What is the difference between online and in-person sessions?", a: "Online sessions are delivered live over Zoom — your link appears one hour before start. In-person sessions run at our Pune studio and partner venues." },
  { cat: "Payments & Pricing", q: "Do you accept international payments?", a: "Yes. Online classes and programmes can be paid for in USD, EUR, GBP and more via Stripe. Wellness Essentials products currently ship within India only." },
  { cat: "Payments & Pricing", q: "Which currencies can I pay in?", a: "India: INR via UPI, cards, net-banking and wallets. International: USD, EUR, GBP, AED, SGD, AUD and CAD via card, Apple Pay and Google Pay." },
  { cat: "Wellness Essentials", q: "Where do you ship products?", a: "Wellness Essentials currently ship across India only. International shipping is coming soon — join our list to be notified." },
  { cat: "Refunds & Cancellations", q: "What is your cancellation policy?", a: "Full refund if you cancel more than 72 hours before a session, 50% between 24–72 hours, and no refund within 24 hours. Retreats have their own tiered policy shown at checkout." },
  { cat: "Technical Help", q: "I can't find my Zoom link.", a: "Your link becomes visible in your dashboard and is sent by email and WhatsApp exactly one hour before the session begins." },
  { cat: "Membership & Renewal", q: "How do renewals work?", a: "We remind you by email, WhatsApp and a dashboard banner 7, 3 and 1 days before a pack expires, with a one-tap renewal link." }
];

/* ---------- Instagram feed (photo ids for the home grid) ---- */
HS.data.instagram = [
  "1544367567-0f2fcb009e0b", "1506126613408-eca07ce68773", "1518611012118-696072aa579a",
  "1593810450967-f9c42742e326", "1571896349842-33c89424de2d", "1588286840104-8957b019727f"
];

/* ---------- Currencies (display only in Phase 1) ------------ */
HS.data.currencies = [
  { code: "INR", symbol: "₹", flag: "🇮🇳", name: "Indian Rupee" },
  { code: "USD", symbol: "$", flag: "🇺🇸", name: "US Dollar" }
];

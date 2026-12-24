/* FieldGuide Offline app logic. No network calls, works from file://. */
(function () {
  "use strict";

  var D = window.SURVIVAL_DATA || {};
  var MEDS = D.medications || [];
  var FA = D.firstAid || [];
  var PLANTS = D.plants || [];
  var FIRE = D.fire || [];
  var WS = D.waterShelter || [];
  var KNOTS = D.knots || [];
  var ROPE_TERMS = D.ropeTerms || [];
  var FS = D.foodStorage || { guides: [], recipes: [], planner: {} };

  // ---------- storage helpers (localStorage may be blocked on file:// in some browsers) ----------
  var memStore = {};
  function storeGet(key) {
    try { var v = window.localStorage.getItem(key); return v === null ? (key in memStore ? memStore[key] : null) : v; }
    catch (e) { return key in memStore ? memStore[key] : null; }
  }
  function storeSet(key, val) {
    memStore[key] = val;
    try { window.localStorage.setItem(key, val); } catch (e) { /* ignore */ }
  }
  function storeGetJSON(key, fallback) {
    var raw = storeGet(key);
    if (!raw) return fallback;
    try { return JSON.parse(raw); } catch (e) { return fallback; }
  }

  // ---------- utilities ----------
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function ul(items) {
    if (!items || !items.length) return "";
    return "<ul>" + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  function chips(items) {
    if (!items || !items.length) return "";
    return '<ul class="chips">' + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  function plantLink(id, label) {
    var p = byId(PLANTS, id);
    if (!p) return esc(label || id);
    return '<a href="#/plants/' + esc(id) + '">' + esc(label || p.common) + "</a>";
  }

  var ICONS = {
    blood: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 C24 4 10 22 10 31 a14 14 0 0 0 28 0 C38 22 24 4 24 4 Z" fill="currentColor"/></svg>',
    heart: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 42 C10 32 4 25 4 16 A9 9 0 0 1 24 12 A9 9 0 0 1 44 16 C44 25 38 32 24 42 Z" fill="currentColor"/><path d="M8 24 H17 L20 18 L25 30 L28 24 H40" stroke="#000" stroke-opacity=".35" stroke-width="2.5" fill="none"/></svg>',
    airway: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="12" r="7" fill="currentColor"/><path d="M12 44 C12 28 16 22 24 22 C32 22 36 28 36 44 Z" fill="currentColor"/><path d="M20 33 H28 M20 37 H28" stroke="#000" stroke-opacity=".35" stroke-width="2"/></svg>',
    fire: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3 C27 12 36 15 36 27 A12 12 0 0 1 12 27 C12 20 17 18 18 12 C21 16 22 18 22 18 C24 13 22 8 24 3 Z" fill="currentColor"/></svg>',
    cold: '<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M24 4 V44 M6.7 14 L41.3 34 M6.7 34 L41.3 14"/><path d="M19 8 L24 12 L29 8 M19 40 L24 36 L29 40"/></g></svg>',
    sun: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="9" fill="currentColor"/><g stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M24 3 V10 M24 38 V45 M3 24 H10 M38 24 H45 M9 9 L14 14 M34 34 L39 39 M39 9 L34 14 M14 34 L9 39"/></g></svg>',
    bone: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 8 a5 5 0 0 0 -6 7 a5 5 0 0 0 3 8 L30 42 a5 5 0 0 0 8 3 a5 5 0 0 0 6 -7 a5 5 0 0 0 -3 -8 L22 11 a5 5 0 0 0 -8 -3 Z" fill="currentColor"/></svg>',
    alert: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 L46 42 H2 Z" fill="currentColor"/><rect x="21.5" y="17" width="5" height="14" fill="#000" fill-opacity=".45"/><rect x="21.5" y="34" width="5" height="5" fill="#000" fill-opacity=".45"/></svg>',
    sting: '<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="27" rx="10" ry="15" fill="currentColor"/><path d="M15 22 H33 M15 30 H33" stroke="#000" stroke-opacity=".4" stroke-width="3"/><circle cx="24" cy="9" r="4" fill="currentColor"/><path d="M14 20 L6 14 M34 20 L42 14 M14 32 L5 34 M34 32 L43 34" stroke="currentColor" stroke-width="3"/></svg>',
    bandage: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="16" width="40" height="16" rx="8" transform="rotate(-30 24 24)" fill="currentColor"/></svg>',
    water: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 C24 4 10 22 10 31 a14 14 0 0 0 28 0 C38 22 24 4 24 4 Z" fill="currentColor"/></svg>',
    tooth: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 6 C8 6 6 12 7 18 C8 26 11 30 12 40 C12 44 17 44 18 40 L21 30 H27 L30 40 C31 44 36 44 36 40 C37 30 40 26 41 18 C42 12 40 6 34 6 C30 6 28 8 24 8 C20 8 18 6 14 6 Z" fill="currentColor"/></svg>'
  };

  // ---------- search index ----------
  var INDEX = [];
  function addIndex(kind, title, sub, href, terms, own) {
    INDEX.push({ kind: kind, title: title, sub: sub || "", href: href, titleN: norm(title), own: " " + norm([title].concat(own || []).join(" ")) + " ", hay: norm([title, sub].concat(terms || []).join(" ")) });
  }
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }
  MEDS.forEach(function (m) {
    var terms = [m.generic].concat(m.brands, m.aliases, m.uses);
    (m.otcSwaps || []).forEach(function (s) { terms.push(s.name); });
    (m.plants || []).forEach(function (p) { terms.push(p.name); });
    addIndex("Medicine", m.generic, "Brands: " + m.brands.join(", ") + ". " + m.category, "#/meds/" + m.id, terms, m.brands.concat(m.aliases || []));
  });
  FA.forEach(function (f) {
    addIndex("First Aid", f.title, f.summary, "#/firstaid/" + f.id, (f.aliases || []).concat(f.severity || []), f.aliases || []);
  });
  PLANTS.forEach(function (p) {
    addIndex(p.pantry ? "Pantry" : "Plant", p.common, p.scientific + ". " + (p.uses || []).slice(0, 3).join(", "), "#/plants/" + p.id, [p.scientific].concat(p.aliases || [], p.uses || []), [p.scientific].concat(p.aliases || []));
  });
  FIRE.forEach(function (f) {
    addIndex("Fire", f.title, f.summary, "#/fire/" + f.id, (f.aliases || []).concat(f.materials || []), f.aliases || []);
  });
  WS.forEach(function (w) {
    var terms = (w.aliases || []).slice();
    (w.sections || []).forEach(function (s) { terms.push(s.heading); terms = terms.concat(s.items); });
    addIndex(w.group || "Basics", w.title, w.summary, "#/water/" + w.id, terms);
  });
  KNOTS.forEach(function (k) {
    addIndex("Knot", k.name, k.overview, "#/knots/" + k.id, (k.aliases || []).concat(k.bestUsedFor || []), k.aliases || []);
  });
  if (KNOTS.length) addIndex("Knot", "Knots and Lashings", "Step-by-step knots with pictures, plus rope terms", "#/knots", ["knots", "rope", "hitch", "lashing", "tie rope"]);
  (FS.guides || []).forEach(function (g) {
    var terms = (g.aliases || []).slice();
    (g.sections || []).forEach(function (x) { terms.push(x.heading); terms = terms.concat(x.items); });
    (g.table || []).forEach(function (row) { terms.push(row[0]); });
    addIndex("Food Storage", g.title, g.summary, "#/food/" + g.id, terms, g.aliases || []);
  });
  (FS.recipes || []).forEach(function (r) {
    addIndex("Recipe", r.name, (r.tags || []).join(", "), "#/food/recipe/" + r.id, (r.aliases || []).concat(r.ingredients || [], r.tags || []), r.aliases || []);
  });
  if (FS.recipes && FS.recipes.length) {
    addIndex("Food Storage", "Food Storage Planner Calculator", "How much food and water to store for your household", "#/food/planner", ["food storage calculator", "food planner", "how much food", "one year supply", "food supply"]);
    addIndex("Food Storage", "Food Storage and Recipes", "Long-term food storage planning, planner, and shelf-stable recipes", "#/food", ["food storage", "recipes", "pantry", "stored food", "emergency food"]);
  }
  addIndex("Tools", "Bleach Water Purification Calculator", "How much bleach to add to water", "#/tools", ["bleach calculator", "chlorine drops", "purify water"]);
  addIndex("Tools", "Oral Rehydration Solution (ORS) Mixer", "Homemade rehydration drink with salt and sugar", "#/tools", ["ors", "rehydration", "pedialyte", "electrolytes", "dehydration"]);
  addIndex("Tools", "Emergency Go-Bag Checklist", "Checkable packing list", "#/tools", ["go bag", "bug out bag", "72 hour kit", "emergency kit", "supplies"]);

  function editDistance(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        var cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      for (j = 0; j <= n; j++) prev[j] = cur[j];
    }
    return prev[n];
  }

  function search(q) {
    var nq = norm(q);
    if (!nq) return [];
    var tokens = nq.split(" ");
    var scored = [];
    INDEX.forEach(function (e) {
      var words = e.hay.split(" ");
      var score = 0;
      // Boost entries whose own name, brand, or alias matches, over entries that only mention the term.
      if (e.own.indexOf(" " + nq + " ") >= 0) score += 80;
      else if (e.own.indexOf(" " + nq) >= 0) score += 40;
      else if (tokens.length > 1 && tokens.every(function (t) { return e.own.indexOf(" " + t) >= 0; })) score += 40;
      if (e.titleN === nq) score += 100;
      else if (e.titleN.indexOf(nq) === 0) score += 60;
      else if (e.hay.indexOf(nq) >= 0) score += 35;
      var allFound = true;
      tokens.forEach(function (t) {
        if (!t) return;
        if ((" " + e.hay + " ").indexOf(" " + t) >= 0) { score += 10; return; }
        if (t.length >= 4) {
          var best = 99;
          for (var i = 0; i < words.length; i++) {
            var w = words[i];
            if (Math.abs(w.length - t.length) > 2) continue;
            var d = editDistance(t, w);
            if (d < best) best = d;
            if (best === 0) break;
          }
          var allowed = t.length >= 7 ? 2 : 1;
          if (best <= allowed) { score += 6 - best; return; }
        }
        allFound = false;
      });
      if (!allFound) score = Math.floor(score / 3);
      if (score > 0 && (allFound || score >= 35)) scored.push({ e: e, score: score, dbg: [tokens.join("+"), allFound, e.hay.slice(0,60)] });
    });
    scored.sort(function (a, b) { return b.score - a.score || a.e.title.localeCompare(b.e.title); });
    return scored.slice(0, 14).map(function (s) { return s.e; });
  }
  window.FieldGuideSearch = search;

  // ---------- rendering helpers ----------
  var main = document.getElementById("main");

  function stepsList(steps, key, plain) {
    var saved = key ? storeGetJSON("fg-steps-" + key, {}) : {};
    var html = '<ol class="steps' + (plain ? " plain" : "") + '">';
    steps.forEach(function (s, i) {
      var done = !!saved[i];
      html += '<li class="' + (done ? "done" : "") + '" data-step="' + i + '">';
      if (!plain) html += '<input type="checkbox" aria-label="Step ' + (i + 1) + ' done"' + (done ? " checked" : "") + ">";
      html += '<span class="num">' + (i + 1) + '</span><span class="step-text">' + esc(s) + "</span></li>";
    });
    html += "</ol>";
    return html;
  }

  function wireSteps(container, key) {
    var list = container.querySelector("ol.steps:not(.plain)");
    if (!list) return;
    var progress = container.querySelector(".progress");
    function update() {
      var boxes = list.querySelectorAll("input[type=checkbox]");
      var n = 0, state = {};
      for (var i = 0; i < boxes.length; i++) {
        var li = boxes[i].parentNode;
        li.className = boxes[i].checked ? "done" : "";
        if (boxes[i].checked) { n++; state[i] = true; }
      }
      if (progress) progress.textContent = n + " of " + boxes.length + " steps checked";
      storeSet("fg-steps-" + key, JSON.stringify(state));
    }
    list.addEventListener("click", function (ev) {
      var li = ev.target;
      while (li && li !== list && li.tagName !== "LI") li = li.parentNode;
      if (!li || li === list) return;
      var box = li.querySelector("input[type=checkbox]");
      if (ev.target !== box) box.checked = !box.checked;
      update();
    });
    var reset = container.querySelector(".reset-btn");
    if (reset) reset.addEventListener("click", function () {
      var boxes = list.querySelectorAll("input[type=checkbox]");
      for (var i = 0; i < boxes.length; i++) boxes[i].checked = false;
      update();
    });
    update();
  }


  // ---------- photos and lightbox ----------
  function plantThumb(p) {
    var icon = (D.plantIcons && D.plantIcons[p.icon]) || "";
    if (!p.image) return '<span class="plant-icon">' + icon + "</span>";
    return '<span class="plant-thumb"><img src="' + esc(p.image) + '" alt="' + esc(p.common) + '" loading="lazy" onerror="this.parentNode.className+=\' img-failed\';this.remove();"><span class="plant-icon fallback-icon">' + icon + "</span></span>";
  }
  function zoomable(src, alt, caption, cls) {
    return '<button type="button" class="zoom-btn ' + (cls || "") + '" data-zoom="' + esc(src) + '" data-caption="' + esc(caption || alt) + '" aria-label="Enlarge: ' + esc(alt) + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" onerror="this.parentNode.className+=\' img-failed\';">' +
      '<span class="zoom-hint">Tap to enlarge</span></button>';
  }
  function plantHasDangerLookalike(p) {
    return (p.lookalikes || []).some(function (l) { return l.danger === "deadly"; });
  }
  function compareBlock(p) {
    var cards = [];
    (p.lookalikes || []).forEach(function (l) {
      (l.photos || []).forEach(function (lp) { cards.push({ l: l, lp: lp }); });
    });
    if (!cards.length) return "";
    var h = '<section class="compare"><h2>Compare: ' + esc(p.common) + ' and Its Look-Alikes</h2>';
    h += '<p>Look at the safe plant and each look-alike side by side. If anything does not match, do not use the plant.</p>';
    cards.forEach(function (c) {
      var deadly = c.lp.danger === "deadly" || c.l.danger === "deadly";
      var lowRisk = !deadly && (c.lp.danger === "low" || c.l.danger === "low");
      var label = deadly ? "DO NOT USE - DEADLY LOOK-ALIKE" : (lowRisk ? "LOOK-ALIKE - NOT THE SAME PLANT" : "DO NOT USE - TOXIC LOOK-ALIKE");
      h += '<div class="compare-row">';
      h += '<figure class="cmp safe"><figcaption class="cmp-badge safe-badge">SAFE PLANT (only if sure)</figcaption>';
      if (p.image) h += zoomable(p.image, p.common, p.common + " (" + p.scientific + ")");
      h += '<div class="cmp-name"><strong>' + esc(p.common) + '</strong><br><span class="sci">' + esc(p.scientific) + "</span></div></figure>";
      h += '<figure class="cmp bad' + (lowRisk ? " low-risk" : "") + '"><figcaption class="cmp-badge ' + (lowRisk ? "low-badge" : "bad-badge") + '">' + label + "</figcaption>";
      h += zoomable(c.lp.image, c.lp.common + ", a look-alike of " + p.common, c.lp.common + " (" + c.lp.scientific + "). " + c.lp.credit);
      h += '<div class="cmp-name"><strong>' + esc(c.lp.common) + '</strong><br><span class="sci">' + esc(c.lp.scientific) + "</span></div>";
      h += '<p class="cmp-diff"><strong>How to tell them apart:</strong> ' + esc(c.l.note) + "</p>";
      h += '<p class="cmp-credit">' + esc(c.lp.credit) + "</p></figure>";
      h += "</div>";
    });
    h += "</section>";
    return h;
  }
  function ensureLightbox() {
    var lb = document.getElementById("lightbox");
    if (lb) return lb;
    lb = document.createElement("div");
    lb.id = "lightbox";
    lb.className = "lightbox";
    lb.hidden = true;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML = '<button type="button" class="lb-close" aria-label="Close enlarged image">&times; Close</button><div class="lb-inner"><img alt=""><p class="lb-caption"></p></div>';
    document.body.appendChild(lb);
    lb.addEventListener("click", function (ev) {
      if (ev.target === lb || ev.target.className === "lb-close") closeLightbox();
    });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !lb.hidden) closeLightbox(); });
    return lb;
  }
  function openLightbox(src, caption) {
    var lb = ensureLightbox();
    var img = lb.querySelector("img");
    img.src = src;
    img.alt = caption || "";
    lb.querySelector(".lb-caption").textContent = caption || "";
    lb.hidden = false;
    document.body.className += " lb-open";
    lb.querySelector(".lb-close").focus();
  }
  function closeLightbox() {
    var lb = document.getElementById("lightbox");
    if (lb) lb.hidden = true;
    document.body.className = document.body.className.replace(/\blb-open\b/g, "");
  }
  function wireZoom() {
    main.addEventListener("click", function (ev) {
      var t = ev.target;
      while (t && t !== main && !(t.getAttribute && t.getAttribute("data-zoom"))) t = t.parentNode;
      if (!t || t === main) return;
      if ((" " + t.className + " ").indexOf(" img-failed ") >= 0) return;
      openLightbox(t.getAttribute("data-zoom"), t.getAttribute("data-caption"));
    });
  }

  // ---------- views ----------
  var TRIAGE = [
    { label: "Severe Bleeding", href: "#/firstaid/severe-bleeding", icon: "blood" },
    { label: "Not Breathing / CPR", href: "#/firstaid/cpr", icon: "heart" },
    { label: "Choking", href: "#/firstaid/choking", icon: "airway" },
    { label: "Burns", href: "#/firstaid/burns", icon: "fire" },
    { label: "Hypothermia", href: "#/firstaid/hypothermia-frostbite", icon: "cold" },
    { label: "Heatstroke", href: "#/firstaid/heat-illness", icon: "sun" },
    { label: "Broken Bone / Sprain", href: "#/firstaid/fractures-sprains", icon: "bone" },
    { label: "Shock", href: "#/firstaid/shock", icon: "alert" },
    { label: "Allergic Reaction / Stings", href: "#/firstaid/allergic-bites-stings", icon: "sting" }
  ];

  function viewHome() {
    var h = '<section class="triage" aria-labelledby="triage-title">';
    h += '<h2 id="triage-title">Need Help Right Now?</h2><p>Tap the emergency. You will get numbered steps you can check off as you go.</p>';
    h += '<div class="triage-grid">';
    TRIAGE.forEach(function (t) {
      h += '<a class="triage-btn" href="' + t.href + '">' + (ICONS[t.icon] || "") + "<span>" + esc(t.label) + "</span></a>";
    });
    h += "</div></section>";
    h += '<div class="banner danger"><strong>Call 911 or your local emergency number whenever you can.</strong> If someone is in danger, send a person to call while you give first aid.</div>';
    h += "<h1>FieldGuide Offline</h1>";
    h += '<p class="lead">A survival and emergency reference that works with no internet. Use the search bar at the top to look up a medicine (brand or generic name, even misspelled), a symptom, a plant, or a skill.</p>';
    var groups = [
      ["Health and First Aid", [
        ["#/meds", "OTC Alternatives", "Find what to use when a common medicine like ibuprofen or Tylenol is not available, including other medicines, plants, and home care."],
        ["#/firstaid", "First Aid", FA.length + " step-by-step emergency checklists for beginners, with a picture guide to stings, bites, and plant rashes."],
        ["#/plants", "Plant Medicine", PLANTS.length + " Midwest and North American plants and pantry staples, with photos and toxic look-alike warnings."]
      ]],
      ["Survival Skills", [
        ["#/fire", "Fire Without Matches", FIRE.length + " beginner guides with diagrams."],
        ["#/water", "Water & Shelter", "Purify and collect water, build shelter, and signal for rescue."],
        ["#/knots", "Knots", KNOTS.length + " essential knots and lashings with step-by-step pictures and a rope terms guide."],
        ["#/navigation", "Navigation Without GPS", "Compass basics, finding direction by the sun, a watch, or the stars, and what to do if lost."]
      ]],
      ["Preparedness and Home Safety", [
        ["#/gobag", "Go Bag & Bug-Out Packing", "Choose and pack a 72-hour go bag, check off a tiered packing list, and review firearm and ammo packing."],
        ["#/food", "Food Storage & Recipes", "Plan long-term food storage, calculate how much to store, and cook " + (FS.recipes || []).length + " balanced shelf-stable recipes."],
        ["#/sanitation", "Sanitation & Hygiene", "Two-bucket toilet, latrine siting, handwashing stations, bleach disinfection, and hygiene with little water."],
        ["#/utilities", "Utilities & Safe Heating", "Shut off gas, water, and power, prevent burst pipes, and heat safely without carbon monoxide."],
        ["#/comms", "Comms & Emergency Radio", "NOAA weather radio, walkie-talkies, emergency listening frequencies, and a family communication plan."],
        ["#/weather", "Midwest Severe Weather", "Playbooks for tornadoes, winter ice storms and blackouts, and flooding."],
        ["#/family", "Family Emergency Info Card", "Fill in and print a card with family medical info, contacts, shutoff locations, and rally points."]
      ]],
      ["Tools", [
        ["#/tools", "Calculators & Tools", "Bleach dosing, oral rehydration mixing, and a go-bag checklist."]
      ]]
    ];
    groups.forEach(function (grp) {
      h += '<section class="home-group"><h2>' + esc(grp[0]) + '</h2><div class="cards">';
      grp[1].forEach(function (c) {
        h += '<a class="card" href="' + c[0] + '"><h3>' + esc(c[1]) + "</h3><p>" + esc(c[2]) + "</p></a>";
      });
      h += "</div></section>";
    });
    h += '<div class="banner warn"><strong>Plant safety:</strong> Many edible or medicinal plants have poisonous look-alikes. Read the red look-alike warnings on each plant page. If you are not sure, do not use it.</div>';
    h += '<div class="banner info"><strong>New here?</strong> Try searching for a problem, like "toothache", "diarrhea", or "poison ivy". Use <strong>Night Red</strong> at night to protect your night vision, and <strong>A</strong> large text if you have trouble reading.</div>';
    return h;
  }

  function filterBox(id, placeholder) {
    return '<div class="filter-row"><label class="sr-only" for="' + id + '">Filter</label><input type="search" id="' + id + '" placeholder="' + esc(placeholder) + '" autocomplete="off"></div>';
  }
  function wireFilter(id, selector) {
    var input = document.getElementById(id);
    if (!input) return;
    input.addEventListener("input", function () {
      var q = norm(input.value);
      var toks = q ? q.split(" ") : [];
      var cards = main.querySelectorAll(selector);
      for (var i = 0; i < cards.length; i++) {
        var hay = cards[i].getAttribute("data-search") || "";
        var show = toks.every(function (t) { return hay.indexOf(t) >= 0; });
        cards[i].style.display = show ? "" : "none";
      }
    });
  }

  function viewMeds() {
    var h = "<h1>OTC Medication Alternatives</h1>";
    h += '<p class="lead">Pick the medicine you need. Each page lists other store medicines that can substitute, plant-based options with how to prepare them, and home care without any medicine.</p>';
    h += filterBox("med-filter", "Filter by medicine, brand, or symptom (for example: headache)");
    h += '<div class="list-grid">';
    MEDS.forEach(function (m) {
      var s = norm([m.generic, m.category].concat(m.brands, m.aliases, m.uses).join(" "));
      h += '<a class="card" data-search="' + esc(s) + '" href="#/meds/' + esc(m.id) + '"><span class="tag">' + esc(m.category) + "</span><h3>" + esc(m.generic) + "</h3><p>" + esc(m.brands.join(", ")) + "</p></a>";
    });
    h += "</div>";
    return h;
  }

  function viewMed(id) {
    var m = byId(MEDS, id);
    if (!m) return notFound("#/meds");
    var h = '<a class="back" href="#/meds">&larr; All medicines</a><article class="detail">';
    h += "<h1>" + esc(m.generic) + "</h1>";
    h += "<p><strong>Brand names:</strong> " + esc(m.brands.join(", ")) + "</p>";
    h += "<h2>Used for</h2>" + chips(m.uses);
    h += '<section class="section-box otc"><h2>Other OTC Swaps</h2>';
    (m.otcSwaps || []).forEach(function (s) {
      h += '<div class="item"><strong class="name">' + esc(s.name) + "</strong>" + esc(s.detail) + "</div>";
    });
    h += "</section>";
    h += '<section class="section-box plant"><h2>Plant-Based and Natural Alternatives</h2>';
    h += "<p>Plant remedies are usually milder and slower than medicine. They are a backup, not an equal replacement.</p>";
    (m.plants || []).forEach(function (p) {
      h += '<div class="item"><strong class="name">' + plantLink(p.plantId, p.name) + "</strong><em>" + esc(p.prep) + "</em><br>" + esc(p.note) + "</div>";
    });
    h += "</section>";
    h += '<section class="section-box support"><h2>Non-Drug Supportive Care</h2>' + ul(m.supportive) + "</section>";
    if (m.warnings && m.warnings.length) h += '<section class="safety"><h2>Safety Warnings</h2>' + ul(m.warnings) + "</section>";
    h += "</article>";
    return h;
  }

  function viewFirstAidList() {
    var h = "<h1>First Aid and Field Care</h1>";
    h += '<p class="lead">Each guide starts with a quick severity check, then numbered steps you can check off, red warnings, and signs that mean you need emergency care.</p>';
    h += '<div class="list-grid">';
    FA.forEach(function (f) {
      h += '<a class="card" href="#/firstaid/' + esc(f.id) + '"><h3>' + esc(f.title) + "</h3><p>" + esc(f.summary) + "</p></a>";
    });
    h += "</div>";
    return h;
  }

  function viewFirstAid(id) {
    var f = byId(FA, id);
    if (!f) return notFound("#/firstaid");
    var h = '<a class="back" href="#/firstaid">&larr; All first aid guides</a><article class="detail" data-steps-key="' + esc(f.id) + '">';
    h += "<h1>" + esc(f.title) + '</h1><p class="lead">' + esc(f.summary) + "</p>";
    h += '<section class="severity"><h2>Quick Severity Check</h2>' + ul(f.severity) + "</section>";
    h += '<h2>Steps</h2><p class="progress" aria-live="polite"></p>';
    h += stepsList(f.steps, f.id, false);
    h += '<button type="button" class="reset-btn">Uncheck all steps</button>';
    h += '<section class="donot"><h2>DO NOT</h2>' + ul(f.doNot) + "</section>";
    h += '<section class="emergency"><h2>Seek Emergency Care Immediately If...</h2>' + ul(f.emergencyIf) + "</section>";
    h += "</article>";
    return h;
  }

  function viewPlants() {
    var h = "<h1>Plant Medicine and Pantry Staples</h1>";
    h += '<p class="lead">Common Midwest and North American plants, plus household staples. Each entry lists identification, preparation, safety, and toxic look-alikes.</p>';
    h += '<div class="banner danger"><strong>Warning:</strong> Never eat or use a wild plant unless you are certain of its identity. Some look-alikes are deadly. Plant remedies are supportive and do not replace emergency care.</div>';
    h += filterBox("plant-filter", "Filter plants by name or use (for example: cough)");
    h += '<div class="list-grid">';
    PLANTS.forEach(function (p) {
      var s = norm([p.common, p.scientific].concat(p.aliases || [], p.uses || []).join(" "));
      var icon = (D.plantIcons && D.plantIcons[p.icon]) || "";
      h += '<a class="card" data-search="' + esc(s) + '" href="#/plants/' + esc(p.id) + '">';
      h += '<div class="plant-head">' + plantThumb(p) + '<span><span class="tag">' + (p.pantry ? "Pantry staple" : "Plant") + "</span><h3>" + esc(p.common) + '</h3><p class="sci">' + esc(p.scientific) + "</p>";
      if (plantHasDangerLookalike(p)) h += '<span class="pill-danger">Has deadly look-alike</span>';
      h += "</span></div>";
      h += "<p>" + esc((p.uses || []).slice(0, 2).join(", ")) + "</p></a>";
    });
    h += "</div>";
    return h;
  }

  function viewPlant(id) {
    var p = byId(PLANTS, id);
    if (!p) return notFound("#/plants");
    var icon = (D.plantIcons && D.plantIcons[p.icon]) || "";
    var h = '<a class="back" href="#/plants">&larr; All plants</a><article class="detail">';
    h += '<div class="plant-head"><span class="plant-icon">' + icon + '</span><span><h1>' + esc(p.common) + '</h1><p class="sci">' + esc(p.scientific) + "</p>";
    if (plantHasDangerLookalike(p)) h += '<span class="pill-danger">Has deadly look-alike</span>';
    h += "</span></div>";
    if (p.image) {
      h += '<figure class="plant-photo"><span class="plant-icon fallback-icon big-fallback">' + icon + "</span>";
      h += zoomable(p.image, p.common, p.common + " (" + p.scientific + "). " + (p.imageCaption || ""));
      h += "<figcaption>" + esc(p.imageCaption || "") + ' <span class="credit">' + esc(p.imageCredit || "") + "</span></figcaption></figure>";
    }
    h += "<h2>Habitat</h2><p>" + esc(p.habitat) + "</p>";
    h += "<h2>Season</h2><p>" + esc(p.season) + "</p>";
    h += "<h2>Identification</h2>" + ul(p.identification);
    h += "<h2>Parts Used</h2>" + chips(p.parts);
    h += "<h2>Primary Uses</h2>" + ul(p.uses);
    h += "<h2>Preparation</h2>";
    (p.preparations || []).forEach(function (pr) {
      h += '<div class="prep"><h3>' + esc(pr.method) + "</h3>" + stepsList(pr.steps, null, true) + "</div>";
    });
    h += '<section class="safety"><h2>Safety and Contraindications</h2>' + ul(p.safety) + "</section>";
    h += compareBlock(p);
    if (p.lookalikes && p.lookalikes.length) {
      h += '<section class="lookalike"><h2>Toxic Look-Alikes: Read Before Using</h2>';
      p.lookalikes.forEach(function (l) {
        h += '<div class="la"><strong>' + esc(l.name) + '</strong><span class="badge ' + esc(l.danger) + '">' + esc(l.danger === "deadly" ? "Deadly" : l.danger + " risk") + "</span><br>" + esc(l.note) + "</div>";
      });
      h += "</section>";
    }
    if (p.relatedNote) h += '<div class="banner info">' + esc(p.relatedNote) + "</div>";
    if (p.wildNote) h += '<div class="banner warn">' + esc(p.wildNote) + "</div>";
    var usedFor = MEDS.filter(function (m) {
      return (m.plants || []).some(function (x) { return x.plantId === p.id; });
    });
    if (usedFor.length) {
      h += "<h2>Listed as an alternative for</h2><div class=\"related\">";
      usedFor.forEach(function (m) { h += '<a href="#/meds/' + esc(m.id) + '">' + esc(m.generic) + "</a>"; });
      h += "</div>";
    }
    h += "</article>";
    return h;
  }

  function viewFireList() {
    var h = "<h1>Fire Without Matches</h1>";
    h += '<p class="lead">Start with the basics, then choose a method based on what you have. Prepare tinder, kindling, and fuel before you try to make a spark or ember.</p>';
    h += '<div class="list-grid">';
    FIRE.forEach(function (f) {
      h += '<a class="card" href="#/fire/' + esc(f.id) + '"><h3>' + esc(f.title) + "</h3><p>" + esc(f.summary) + "</p></a>";
    });
    h += "</div>";
    return h;
  }

  function viewFire(id) {
    var f = byId(FIRE, id);
    if (!f) return notFound("#/fire");
    var h = '<a class="back" href="#/fire">&larr; All fire guides</a><article class="detail" data-steps-key="fire-' + esc(f.id) + '">';
    h += "<h1>" + esc(f.title) + '</h1><p class="lead">' + esc(f.summary) + "</p>";
    if (f.diagram) h += '<div class="diagram">' + f.diagram + "</div>";
    h += "<h2>What You Need</h2>" + ul(f.materials);
    if (f.diagram2) h += '<div class="diagram">' + f.diagram2 + "</div>";
    h += '<h2>Steps</h2><p class="progress" aria-live="polite"></p>' + stepsList(f.steps, "fire-" + f.id, false);
    h += '<button type="button" class="reset-btn">Uncheck all steps</button>';
    if (f.diagram3) h += '<div class="diagram">' + f.diagram3 + "</div>";
    if (f.tips && f.tips.length) h += '<section class="section-box support"><h2>Tips</h2>' + ul(f.tips) + "</section>";
    h += '<div class="banner warn"><strong>Fire safety:</strong> Keep fires small and controlled, away from shelters and dry brush. Never leave a fire unattended. Drown it with water, stir, and check it is cold.</div>';
    h += "</article>";
    return h;
  }

  function viewWaterList() {
    var h = "<h1>Water, Shelter, and Survival Basics</h1>";
    h += '<div class="list-grid">';
    WS.forEach(function (w) {
      h += '<a class="card" href="#/water/' + esc(w.id) + '"><span class="tag">' + esc(w.group) + "</span><h3>" + esc(w.title) + "</h3><p>" + esc(w.summary) + "</p></a>";
    });
    h += "</div>";
    h += '<div class="banner info">Need exact bleach or rehydration amounts? Use the <a href="#/tools">calculators</a>.</div>';
    return h;
  }

  function viewWater(id) {
    var w = byId(WS, id);
    if (!w) return notFound("#/water");
    var h = '<a class="back" href="#/water">&larr; All water and shelter guides</a><article class="detail">';
    h += "<h1>" + esc(w.title) + '</h1><p class="lead">' + esc(w.summary) + "</p>";
    (w.sections || []).forEach(function (s) {
      h += '<section class="section-box"><h2>' + esc(s.heading) + "</h2>" + ul(s.items) + "</section>";
    });
    if (w.warnings && w.warnings.length) h += '<section class="safety"><h2>Warnings</h2>' + ul(w.warnings) + "</section>";
    h += "</article>";
    return h;
  }

  // ---------- knots ----------
  function viewKnotsList() {
    var h = "<h1>Knots and Lashings</h1>";
    h += '<p class="lead">Common knots for camp, shelter, hauling, and rescue. Each guide has numbered steps with pictures. Tap any picture to enlarge it.</p>';
    h += '<section class="section-box"><h2>Rope Terms</h2><dl class="terms">';
    ROPE_TERMS.forEach(function (t) { h += "<dt>" + esc(t.term) + "</dt><dd>" + esc(t.meaning) + "</dd>"; });
    h += "</dl></section>";
    h += '<div class="list-grid">';
    KNOTS.forEach(function (k) {
      var img = k.steps && k.steps.length ? k.steps[k.steps.length - 1].image : "";
      h += '<a class="card knot-card" href="#/knots/' + esc(k.id) + '">';
      if (img) h += '<span class="knot-thumb"><img src="' + esc(img) + '" alt="' + esc(k.name) + '" loading="lazy" onerror="this.parentNode.style.display=\'none\';"></span>';
      h += '<span class="tag">' + esc(k.difficulty) + "</span><h3>" + esc(k.name) + "</h3><p>" + esc(k.overview) + "</p></a>";
    });
    h += "</div>";
    h += '<div class="banner warn"><strong>Safety:</strong> Practice knots before you need them. Do not use knots for climbing or life support without proper training and equipment.</div>';
    return h;
  }
  function viewKnot(id) {
    var k = byId(KNOTS, id);
    if (!k) return notFound("#/knots");
    var h = '<a class="back" href="#/knots">&larr; All knots</a><article class="detail" data-steps-key="knot-' + esc(k.id) + '">';
    h += "<h1>" + esc(k.name) + '</h1><p class="lead">' + esc(k.overview) + "</p>";
    h += '<p><span class="tag">Difficulty: ' + esc(k.difficulty) + "</span></p>";
    h += '<div class="knot-cols"><section class="section-box support"><h2>Best Used For</h2>' + ul(k.bestUsedFor || []) + "</section>";
    h += '<section class="safety"><h2>Do Not Use For</h2>' + ul(k.doNotUseFor || []) + "</section></div>";
    h += '<h2>How to Tie It</h2><ol class="knot-steps">';
    (k.steps || []).forEach(function (st, i) {
      h += '<li><div class="knot-step-text"><span class="knot-num">' + (i + 1) + "</span> " + esc(st.text) + "</div>";
      if (st.image) h += '<figure class="knot-photo">' + zoomable(st.image, k.name + " step " + (i + 1), k.name + ", step " + (i + 1)) + "</figure>";
      h += "</li>";
    });
    h += "</ol>";
    if (k.tips && k.tips.length) h += '<section class="section-box support"><h2>Tips</h2>' + ul(k.tips) + "</section>";
    if (k.credit) h += '<p class="credit">' + esc(k.credit) + "</p>";
    h += "</article>";
    return h;
  }

  // ---------- food storage and recipes ----------
  function foodPlannerHTML() {
    var h = '<section class="calc" id="food-planner"><h2>Food Storage Planner Calculator</h2>';
    h += "<p>" + esc((FS.planner && FS.planner.note) || "") + "</p>";
    h += '<div class="form-grid">';
    h += '<label>Adults <input type="number" id="fp-adults" min="0" max="50" step="1" value="2"></label>';
    h += '<label>Kids <input type="number" id="fp-kids" min="0" max="50" step="1" value="2"></label>';
    h += '<label>Duration <select id="fp-duration"><option value="30">30 days</option><option value="90">90 days</option><option value="180">180 days</option><option value="365" selected>365 days (1 year)</option><option value="custom">Custom days</option></select></label>';
    h += '<label id="fp-custom-wrap" hidden>Custom days <input type="number" id="fp-custom" min="1" max="3650" step="1" value="14"></label>';
    h += "</div>";
    h += '<div id="fp-out" class="result" aria-live="polite"></div></section>';
    return h;
  }
  function fmtNum(x) {
    if (x >= 100) return String(Math.round(x));
    return (Math.round(x * 10) / 10).toString();
  }
  function planFood(adults, kids, days) {
    var pp = (FS.planner && FS.planner.perAdultYear) || { grains: 300, beans: 60, fats: 20, protein: 40, dairy: 16, sugar: 60, salt: 8 };
    var eq = Math.max(0, adults) + 0.7 * Math.max(0, kids);
    var f = eq * Math.max(0, days) / 365;
    var people = Math.max(0, adults) + Math.max(0, kids);
    var fatsLb = pp.fats * f;
    return {
      eq: eq,
      grains: pp.grains * f, beans: pp.beans * f, fats: fatsLb, fatsGal: fatsLb / 7.7,
      protein: pp.protein * f, dairy: pp.dairy * f, sugar: pp.sugar * f, salt: pp.salt * f,
      water: people * days * ((FS.planner && FS.planner.waterGallonsPerPersonDay) || 1)
    };
  }
  function wireFoodPlanner() {
    var out = document.getElementById("fp-out");
    if (!out) return;
    var upd = function () {
      var a = parseFloat(document.getElementById("fp-adults").value) || 0;
      var k = parseFloat(document.getElementById("fp-kids").value) || 0;
      var dsel = document.getElementById("fp-duration").value;
      document.getElementById("fp-custom-wrap").hidden = dsel !== "custom";
      var days = dsel === "custom" ? (parseFloat(document.getElementById("fp-custom").value) || 0) : parseFloat(dsel);
      var r = planFood(a, k, days);
      var rows = [
        ["Grains (rice, wheat, oats, pasta, cornmeal)", fmtNum(r.grains) + " lb"],
        ["Beans and legumes", fmtNum(r.beans) + " lb"],
        ["Fats and oils (rotate often)", fmtNum(r.fats) + " lb (about " + fmtNum(r.fatsGal) + " gal)"],
        ["Canned or dried protein (meat, fish, peanut butter)", fmtNum(r.protein) + " lb"],
        ["Powdered dairy (nonfat milk powder)", fmtNum(r.dairy) + " lb"],
        ["Sugar or honey", fmtNum(r.sugar) + " lb"],
        ["Salt (iodized)", fmtNum(r.salt) + " lb"],
        ["Drinking and cooking water", fmtNum(r.water) + " gal"]
      ];
      var h = "<p><strong>For " + fmtNum(a) + " adult(s) and " + fmtNum(k) + " kid(s) for " + fmtNum(days) + " days</strong> (about " + fmtNum(r.eq) + " adult equivalent" + (fmtNum(r.eq) === "1" ? "" : "s") + ")</p>";
      h += '<table class="plan-table"><thead><tr><th>Item</th><th>Amount to store</th></tr></thead><tbody>';
      rows.forEach(function (x) { h += "<tr><td>" + esc(x[0]) + "</td><td><strong>" + esc(x[1]) + "</strong></td></tr>"; });
      h += "</tbody></table>";
      h += "<p>Also store canned fruits and vegetables, spices, bouillon, multivitamins, vitamin C, and fuel for cooking. Water: at least 1 gallon per person per day; store more in hot weather.</p>";
      out.innerHTML = h;
    };
    ["fp-adults", "fp-kids", "fp-duration", "fp-custom"].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener("input", upd); el.addEventListener("change", upd);
    });
    upd();
  }
  function viewFood() {
    var h = "<h1>Food Storage and Recipes</h1>";
    h += '<p class="lead">Plan a long-term food supply, work out how much your household needs, and cook balanced meals from stored food.</p>';
    h += "<h2>Planning Guides</h2><div class=\"list-grid\">";
    (FS.guides || []).forEach(function (g) {
      h += '<a class="card" href="#/food/' + esc(g.id) + '"><span class="tag">' + esc(g.group) + "</span><h3>" + esc(g.title) + "</h3><p>" + esc(g.summary) + "</p></a>";
    });
    h += '<a class="card" href="#/food/planner"><span class="tag">Calculator</span><h3>Food Storage Planner Calculator</h3><p>Enter adults, kids, and days to see how much of each staple and how much water to store.</p></a>';
    h += "</div>";
    h += "<h2>Balanced Shelf-Stable Recipes</h2>";
    h += "<p>Low-fuel, one-pot recipes made from stored ingredients. Each lists its nutrition balance.</p><div class=\"list-grid\">";
    (FS.recipes || []).forEach(function (r) {
      h += '<a class="card" href="#/food/recipe/' + esc(r.id) + '"><h3>' + esc(r.name) + "</h3>" + chips(r.tags || []) + "</a>";
    });
    h += "</div>";
    h += '<div class="banner info">Rotate stored food and check it regularly. See <a href="#/food/storage-methods">Storage Methods and Rotation</a>.</div>';
    return h;
  }
  function viewFoodGuide(id) {
    var g = byId(FS.guides || [], id);
    if (!g) return notFound("#/food");
    var h = '<a class="back" href="#/food">&larr; Food Storage and Recipes</a><article class="detail">';
    h += "<h1>" + esc(g.title) + '</h1><p class="lead">' + esc(g.summary) + "</p>";
    if (g.table) {
      h += '<div class="table-wrap"><table class="plan-table shelf-table"><thead><tr><th>Food</th><th>Shelf life (well packed)</th><th>Notes</th></tr></thead><tbody>';
      g.table.forEach(function (row) { h += "<tr><td><strong>" + esc(row[0]) + "</strong></td><td>" + esc(row[1]) + "</td><td>" + esc(row[2]) + "</td></tr>"; });
      h += "</tbody></table></div>";
    }
    (g.sections || []).forEach(function (s) { h += '<section class="section-box"><h2>' + esc(s.heading) + "</h2>" + ul(s.items) + "</section>"; });
    if (g.notes && g.notes.length) h += '<section class="section-box support"><h2>Good to Know</h2>' + ul(g.notes) + "</section>";
    if (g.warnings && g.warnings.length) h += '<section class="safety"><h2>Warnings</h2>' + ul(g.warnings) + "</section>";
    h += '<p><a class="back" href="#/food/planner">Open the Food Storage Planner Calculator</a></p>';
    h += "</article>";
    return h;
  }
  function viewFoodPlanner() {
    return '<a class="back" href="#/food">&larr; Food Storage and Recipes</a><h1>Food Storage Planner</h1>' + foodPlannerHTML();
  }
  function viewRecipe(id) {
    var r = byId(FS.recipes || [], id);
    if (!r) return notFound("#/food");
    var h = '<a class="back" href="#/food">&larr; Food Storage and Recipes</a><article class="detail" data-steps-key="recipe-' + esc(r.id) + '">';
    h += "<h1>" + esc(r.name) + '</h1><p class="lead">Serves ' + esc(r.servings) + ". " + esc(r.time) + ".</p>";
    h += '<h2 class="sr-only">Nutrition balance</h2>' + chips(r.tags || []);
    if (r.warnings && r.warnings.length) h += '<section class="safety"><h2>Warnings</h2>' + ul(r.warnings) + "</section>";
    h += '<section class="section-box support"><h2>Fuel-Saving Tips</h2>' + ul(r.fuelTips || []) + "</section>";
    h += "<h2>Ingredients</h2>" + ul(r.ingredients || []);
    h += '<h2>Steps</h2><p class="progress" aria-live="polite"></p>' + stepsList(r.steps || [], "recipe-" + r.id, false);
    h += '<button type="button" class="reset-btn">Uncheck all steps</button>';
    h += '<section class="section-box"><h2>Easy Swaps</h2>' + ul(r.swaps || []) + "</section>";
    h += "</article>";
    return h;
  }

  function notFound(back) {
    return '<a class="back" href="' + back + '">&larr; Back</a><h1>Not found</h1><p>That page does not exist. Use search or the tabs above.</p>';
  }

  // ---------- calculators ----------
  var GOBAG = [
    ["Medical", ["First aid kit with assorted bandages and gauze", "Tourniquet and hemostatic or compressed gauze", "Nitrile gloves", "Prescription medicines (7 day supply)", "Pain and fever medicine (ibuprofen, acetaminophen)", "Antihistamine", "Antibiotic ointment", "Oral rehydration salts", "Tweezers and small scissors", "Any needed medical devices (glasses, inhaler, EpiPen)"]],
    ["Water", ["Water: 1 gallon per person per day for at least 3 days", "Unscented household bleach and dropper", "Water filter or purification tablets", "Metal cup or pot for boiling", "Collapsible water container"]],
    ["Fire", ["Ferro rod or fire steel", "Waterproof matches and lighter", "Cotton balls with petroleum jelly or other tinder", "Emergency candles"]],
    ["Shelter", ["Emergency blanket or sleeping bag", "Tarp and cord or paracord", "Tent or bivy", "Warm layers, rain gear, hat, gloves", "Sturdy shoes", "Duct tape"]],
    ["Tools", ["Fixed blade knife or multitool", "Flashlight or headlamp with spare batteries", "Hand crank or battery radio", "Whistle", "Signal mirror", "Phone charger and power bank", "Work gloves", "Dust masks", "Local paper maps"]],
    ["Defense & Firearms (only if trained and lawful)", ["Rifle + ammo (plus spare magazines, sling, and compact cleaning kit)", "Handgun + ammo (plus holster and spare magazines)", "Hearing & eye protection", "Trauma kit with tourniquet and hemostatic gauze"]],
    ["Docs", ["Copies of ID, insurance cards, and key documents in a waterproof bag", "Emergency cash in small bills", "Written list of emergency contacts and meeting place", "Printed copy of this guide or key pages"]]
  ];

  function bleachCalc(amount, unit, clarity, conc) {
    // CDC: unscented bleach labeled 5% to 9%: clear water 2 drops/L, 8 drops/gallon; cloudy double.
    var liters = unit === "gal" ? amount * 3.785411784 : (unit === "qt" ? amount * 0.946352946 : amount);
    var dropsPerLiter = clarity === "cloudy" ? 4 : 2;
    var drops = liters * dropsPerLiter;
    return { liters: liters, drops: drops };
  }
  function fmtDrops(d) {
    if (d < 1) return "about 1 drop (for very small amounts, treat 1 liter and use what you need)";
    return Math.round(d) + " drops";
  }
  function dropsToSpoons(d) {
    var tsp = d / 100; // approx 100 drops per teaspoon (about 0.05 mL per drop, 5 mL per tsp)
    if (tsp < 0.1) return "";
    var fr = [[0.125, "1/8"], [0.25, "1/4"], [0.375, "3/8"], [0.5, "1/2"], [0.625, "5/8"], [0.75, "3/4"], [1, "1"], [1.25, "1 1/4"], [1.5, "1 1/2"], [1.75, "1 3/4"], [2, "2"], [2.5, "2 1/2"], [3, "3"], [4, "4"], [5, "5"], [6, "6"]];
    var best = fr[0];
    fr.forEach(function (f) { if (Math.abs(f[0] - tsp) < Math.abs(best[0] - tsp)) best = f; });
    return "about " + best[1] + " teaspoon" + (best[0] > 1 ? "s" : "");
  }

  function viewTools() {
    var h = "<h1>Calculators and Tools</h1>";
    // Bleach
    h += '<section class="calc" id="calc-bleach"><h2>Bleach Water Purification Calculator</h2>';
    h += '<div class="form-grid">';
    h += '<div><label for="bl-amount">Water amount</label><input type="number" id="bl-amount" min="0.1" step="0.1" value="1"></div>';
    h += '<div><label for="bl-unit">Unit</label><select id="bl-unit"><option value="l">Liters</option><option value="qt">Quarts</option><option value="gal" selected>Gallons</option></select></div>';
    h += '<div><label for="bl-clarity">Water clarity</label><select id="bl-clarity"><option value="clear">Clear</option><option value="cloudy">Cloudy, colored, or very cold</option></select></div>';
    h += '<div><label for="bl-conc">Bleach strength on label</label><select id="bl-conc"><option>5.25%</option><option selected>6%</option><option>7.5%</option><option>8.25%</option></select></div>';
    h += '</div><div class="result" id="bl-result" aria-live="polite"></div>';
    h += '<div class="banner warn"><strong>Safety:</strong> Use only regular, unscented household bleach that lists 5% to 9% sodium hypochlorite. Do not use scented, splash-less, or color-safe bleach. CDC guidance uses the same drop amounts for bleach labeled 5% to 9%. Keep bleach away from children. Never mix bleach with ammonia or acids.</div></section>';

    // ORS
    h += '<section class="calc" id="calc-ors"><h2>WHO Oral Rehydration Solution (ORS) Mixer</h2>';
    h += '<div class="form-grid">';
    h += '<div><label for="ors-amount">Amount of clean water</label><input type="number" id="ors-amount" min="0.1" step="0.1" value="1"></div>';
    h += '<div><label for="ors-unit">Unit</label><select id="ors-unit"><option value="l" selected>Liters</option><option value="qt">Quarts</option><option value="cup">Cups</option></select></div>';
    h += '</div><div class="result" id="ors-result" aria-live="polite"></div>';
    h += '<div class="banner warn"><strong>Measure level spoonfuls carefully.</strong> Too much salt is dangerous, especially for babies. Use clean water (boiled, treated, or bottled). If you have commercial ORS packets, use those and follow the packet.</div></section>';

    // Go bag
    h += '<section class="calc" id="gobag"><h2>Emergency Go-Bag Checklist</h2>';
    h += '<div class="banner info">Want a full packing guide with tiers, pack weight, and firearm and ammo guidance? Open <a href="#/gobag">Go Bag and Bug-Out Packing</a>. Only include firearms if you are trained and it is lawful where you are.</div>';
    h += '<p class="progress" id="gobag-progress" aria-live="polite"></p>';
    var state = storeGetJSON("fg-gobag", {});
    GOBAG.forEach(function (g, gi) {
      h += '<div class="gobag-group"><h3>' + esc(g[0]) + '</h3><ul class="check-list">';
      g[1].forEach(function (item, ii) {
        var key = gi + "-" + ii;
        var checked = !!state[key];
        h += '<li><label><input type="checkbox" data-gobag="' + key + '"' + (checked ? " checked" : "") + '><span>' + esc(item) + "</span></label></li>";
      });
      h += "</ul></div>";
    });
    h += '<button type="button" class="reset-btn" id="gobag-reset">Uncheck all</button>';
    h += '<p class="lead">Your checks are saved on this device when the browser allows it.</p></section>';
    return h;
  }

  function wireTools() {
    var amt = document.getElementById("bl-amount");
    if (amt) {
      var update = function () {
        var a = parseFloat(amt.value);
        var unit = document.getElementById("bl-unit").value;
        var clarity = document.getElementById("bl-clarity").value;
        var conc = document.getElementById("bl-conc").value;
        var out = document.getElementById("bl-result");
        if (!(a > 0)) { out.innerHTML = "Enter a water amount greater than zero."; return; }
        var r = bleachCalc(a, unit, clarity, conc);
        var spoons = dropsToSpoons(r.drops);
        var unitName = unit === "gal" ? "gallon" : unit === "qt" ? "quart" : "liter";
        var html = "<div>For <strong>" + esc(a) + " " + unitName + (a === 1 ? "" : "s") + "</strong> of " + (clarity === "cloudy" ? "cloudy, colored, or very cold" : "clear") + " water, using " + esc(conc) + " unscented bleach:</div>";
        html += '<div class="big">Add ' + esc(fmtDrops(r.drops)) + (spoons ? " (" + esc(spoons) + ")" : "") + "</div>";
        html += "<div>Stir well and let stand for <strong>at least 30 minutes</strong> before drinking. The water should have a slight chlorine smell. If it does not, repeat the dose and wait another 15 minutes.</div>";
        html += "<div>If it smells strongly of chlorine, let it stand uncovered for a few hours, or pour it between clean containers a few times.</div>";
        out.innerHTML = html;
      };
      ["bl-amount", "bl-unit", "bl-clarity", "bl-conc"].forEach(function (id) {
        document.getElementById(id).addEventListener("input", update);
        document.getElementById(id).addEventListener("change", update);
      });
      update();
    }
    var oamt = document.getElementById("ors-amount");
    if (oamt) {
      var oupdate = function () {
        var a = parseFloat(oamt.value);
        var unit = document.getElementById("ors-unit").value;
        var out = document.getElementById("ors-result");
        if (!(a > 0)) { out.innerHTML = "Enter an amount greater than zero."; return; }
        var liters = unit === "qt" ? a * 0.946352946 : (unit === "cup" ? a * 0.2365882365 : a);
        var sugar = 6 * liters, salt = 0.5 * liters;
        var html = "<div>For <strong>" + esc(a) + " " + esc(unit === "l" ? "liter" : unit === "qt" ? "quart" : "cup") + (a === 1 ? "" : "s") + "</strong> of clean water, add:</div>";
        html += '<div class="big">' + fmtSpoon(sugar) + " of sugar</div>";
        html += '<div class="big">' + fmtSpoon(salt) + " of salt</div>";
        html += "<div>Stir until completely dissolved. Taste it: it should be no saltier than tears. If it tastes saltier, add more clean water.</div>";
        html += "<div><strong>How to give it:</strong> small sips often. Adults: about 1 cup after each loose stool. If vomiting, wait 10 minutes, then give 1 teaspoon every 1 to 2 minutes. Make fresh solution every 24 hours.</div>";
        out.innerHTML = html;
      };
      oamt.addEventListener("input", oupdate);
      document.getElementById("ors-unit").addEventListener("change", oupdate);
      oupdate();
    }
    var boxes = main.querySelectorAll("input[data-gobag]");
    if (boxes.length) {
      var prog = document.getElementById("gobag-progress");
      var save = function () {
        var st = {}, n = 0;
        for (var i = 0; i < boxes.length; i++) {
          if (boxes[i].checked) { st[boxes[i].getAttribute("data-gobag")] = true; n++; }
        }
        storeSet("fg-gobag", JSON.stringify(st));
        if (prog) prog.textContent = n + " of " + boxes.length + " items packed";
      };
      for (var i = 0; i < boxes.length; i++) boxes[i].addEventListener("change", save);
      document.getElementById("gobag-reset").addEventListener("click", function () {
        for (var j = 0; j < boxes.length; j++) boxes[j].checked = false;
        save();
      });
      save();
    }
  }
  function fmtSpoon(x) {
    // Show level teaspoons as mixed numbers rounded to nearest 1/8.
    var eighths = Math.round(x * 8);
    if (eighths === 0) return "less than 1/8 level teaspoon";
    var whole = Math.floor(eighths / 8), rem = eighths % 8;
    var fracMap = { 1: "1/8", 2: "1/4", 3: "3/8", 4: "1/2", 5: "5/8", 6: "3/4", 7: "7/8" };
    var s = (whole ? whole + (rem ? " " : "") : "") + (rem ? fracMap[rem] : "");
    var tbsp = "";
    if (x >= 3) {
      var t = x / 3;
      tbsp = "about " + (Math.round(t * 4) / 4) + " tablespoon" + (t >= 1.125 ? "s" : "");
    }
    return s + " level teaspoon" + (x > 1 ? "s" : "") + (tbsp ? " (" + tbsp.trim() + ")" : "");
  }

  // ---------- routing ----------
  var routeHandlers = [];
  var afterRender = [];
  window.FieldGuide = {
    esc: esc, ul: ul, main: main, addIndex: addIndex, zoomable: zoomable,
    storeGet: storeGet, storeSet: storeSet, storeGetJSON: storeGetJSON,
    register: function (fn) { routeHandlers.push(fn); },
    registerAfterRender: function (fn) { afterRender.push(fn); }
  };
  function route() {
    var hash = window.location.hash || "#/home";
    var parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    var section = parts[0] || "home";
    var id = parts[1] ? decodeURIComponent(parts[1]) : null;
    var html, tab = section;
    switch (section) {
      case "home": html = viewHome(); break;
      case "meds": html = id ? viewMed(id) : viewMeds(); break;
      case "firstaid": html = id ? viewFirstAid(id) : viewFirstAidList(); break;
      case "plants": html = id ? viewPlant(id) : viewPlants(); break;
      case "fire": html = id ? viewFire(id) : viewFireList(); break;
      case "water": html = id ? viewWater(id) : viewWaterList(); break;
      case "tools": html = viewTools(); break;
      case "knots": html = id ? viewKnot(id) : viewKnotsList(); break;
      case "food":
        if (!id) html = viewFood();
        else if (id === "planner") html = viewFoodPlanner();
        else if (id === "recipe") { var rid = parts[2] ? decodeURIComponent(parts[2]) : null; html = rid ? viewRecipe(rid) : viewFood(); }
        else html = viewFoodGuide(id);
        break;
      default: html = undefined;
    }
    var phaseWire = null;
    if (html === undefined) {
      for (var ri = 0; ri < routeHandlers.length; ri++) {
        var rr = routeHandlers[ri](section, id, parts);
        if (rr) { html = rr.html; tab = rr.tab || section; phaseWire = rr.wire; break; }
      }
      if (html === undefined) { html = notFound("#/home"); tab = "home"; }
    }
    main.innerHTML = html;
    if (phaseWire) phaseWire();
    afterRender.forEach(function (fn) { fn(section, id, parts); });
    if (section === "meds" && !id) wireFilter("med-filter", ".card");
    if (section === "plants" && !id) wireFilter("plant-filter", ".card");
    if (section === "tools") wireTools();
    if (section === "food" && id === "planner") wireFoodPlanner();
    var sk = main.querySelector("[data-steps-key]");
    if (sk) wireSteps(sk, sk.getAttribute("data-steps-key"));
    var tabs = document.querySelectorAll(".tabs a");
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].getAttribute("data-tab") === tab) tabs[i].className = "active"; else tabs[i].className = tabs[i].getAttribute("data-tab") === "home" ? "tab-home" : "";
    }
    window.scrollTo(0, 0);
  }

  // ---------- search UI ----------
  function setupSearch() {
    var input = document.getElementById("search");
    var box = document.getElementById("search-results");
    var clear = document.getElementById("search-clear");
    var active = -1;
    function close() { box.hidden = true; input.setAttribute("aria-expanded", "false"); active = -1; }
    function render() {
      var q = input.value;
      clear.hidden = !q;
      if (!q.trim()) { close(); return; }
      var res = search(q);
      if (!res.length) {
        box.innerHTML = '<div class="none">No matches for "' + esc(q) + '". Try a symptom like "headache", a brand like "Tylenol", or a skill like "fire".</div>';
      } else {
        box.innerHTML = res.map(function (r) {
          return '<a role="option" href="' + r.href + '"><span class="kind">' + esc(r.kind) + "</span>" + esc(r.title) + '<span class="sub">' + esc(r.sub) + "</span></a>";
        }).join("");
      }
      box.hidden = false;
      input.setAttribute("aria-expanded", "true");
      active = -1;
    }
    input.addEventListener("input", render);
    input.addEventListener("focus", function () { if (input.value.trim()) render(); });
    input.addEventListener("keydown", function (ev) {
      var links = box.querySelectorAll("a");
      if (ev.key === "Escape") { close(); return; }
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        if (!links.length) return;
        ev.preventDefault();
        active = ev.key === "ArrowDown" ? Math.min(active + 1, links.length - 1) : Math.max(active - 1, 0);
        for (var i = 0; i < links.length; i++) links[i].className = i === active ? "active" : "";
      } else if (ev.key === "Enter") {
        var target = active >= 0 ? links[active] : links[0];
        if (target) { window.location.hash = target.getAttribute("href").slice(1); close(); input.blur(); }
      }
    });
    box.addEventListener("click", function (ev) {
      var a = ev.target;
      while (a && a !== box && a.tagName !== "A") a = a.parentNode;
      if (a && a !== box) { close(); input.value = ""; clear.hidden = true; }
    });
    clear.addEventListener("click", function () { input.value = ""; clear.hidden = true; close(); input.focus(); });
    document.addEventListener("click", function (ev) {
      if (!box.contains(ev.target) && ev.target !== input && ev.target !== clear) close();
    });
  }

  // ---------- theme and text size ----------
  function applyPref(kind, val) {
    document.documentElement.setAttribute(kind === "theme" ? "data-theme" : "data-text", val);
    var btns = document.querySelectorAll(kind === "theme" ? "[data-theme-set]" : "[data-text-set]");
    for (var i = 0; i < btns.length; i++) {
      var v = btns[i].getAttribute(kind === "theme" ? "data-theme-set" : "data-text-set");
      btns[i].setAttribute("aria-pressed", v === val ? "true" : "false");
    }
    storeSet("fg-" + kind, val);
  }
  function setupPrefs() {
    var theme = storeGet("fg-theme");
    var text = storeGet("fg-text");
    if (["light", "dark", "night"].indexOf(theme) < 0) theme = "light";
    if (["normal", "large"].indexOf(text) < 0) text = "normal";
    applyPref("theme", theme);
    applyPref("text", text);
    var tb = document.querySelectorAll("[data-theme-set]");
    for (var i = 0; i < tb.length; i++) (function (b) { b.addEventListener("click", function () { applyPref("theme", b.getAttribute("data-theme-set")); }); })(tb[i]);
    var xb = document.querySelectorAll("[data-text-set]");
    for (var j = 0; j < xb.length; j++) (function (b) { b.addEventListener("click", function () { applyPref("text", b.getAttribute("data-text-set")); }); })(xb[j]);
  }

  function init() {
    setupPrefs();
    setupSearch();
    wireZoom();
    window.addEventListener("hashchange", route);
    route();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

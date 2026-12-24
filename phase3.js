/* FieldGuide Offline: Phase 3 views (Go Bag, Sanitation, Utilities and Heating, Comms, Navigation, Severe Weather, Family Card, visual bites and rashes guide). */
(function () {
  "use strict";
  var FG = window.FieldGuide;
  if (!FG) return;
  var D = window.SURVIVAL_DATA || {};
  var GB = D.goBag || { guides: [], tiers: [] };
  var esc = FG.esc, ul = FG.ul, main = FG.main;
  var storeGetJSON = FG.storeGetJSON, storeSet = FG.storeSet;

  function byId(list, id) {
    for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function notFound(back) {
    return '<a class="back" href="' + back + '">&larr; Back</a><h1>Not found</h1><p>That page does not exist. Use search or the tabs above.</p>';
  }
  function tableHTML(headers, rows, caption) {
    var h = '<div class="table-wrap">';
    if (caption) h += "<p><strong>" + esc(caption) + "</strong></p>";
    h += '<table class="plan-table"><thead><tr>' + headers.map(function (x) { return "<th>" + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>";
    rows.forEach(function (r) { h += "<tr>" + r.map(function (c, i) { return i === 0 ? "<td><strong>" + esc(c) + "</strong></td>" : "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; });
    h += "</tbody></table></div>";
    return h;
  }
  function plainSteps(steps) {
    return '<ol class="steps plain">' + steps.map(function (s, i) {
      return '<li><span class="num">' + (i + 1) + '</span><span class="step-text">' + esc(s) + "</span></li>";
    }).join("") + "</ol>";
  }
  function relatedHTML(rel) {
    if (!rel || !rel.length) return "";
    return '<h2>Related</h2><div class="related">' + rel.map(function (r) { return '<a href="' + esc(r[0]) + '">' + esc(r[1]) + "</a>"; }).join("") + "</div>";
  }

  function linksHTML(links) {
    if (!links) return "";
    var items = links.items || links;
    if (!items || !items.length) return "";
    var h = '<section class="section-box ref-links"><h2>' + esc(links.heading || "Official links") + "</h2>";
    if (links.note) h += "<p>" + esc(links.note) + "</p>";
    h += '<ul class="link-list">';
    items.forEach(function (l) {
      var url = typeof l === "string" ? l : l.url;
      if (!/^https:\/\//.test(url || "")) return;
      var label = typeof l === "string" ? l : (l.label || url);
      h += '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + '</a><br><span class="link-url">' + esc(url) + "</span></li>";
    });
    return h + "</ul></section>";
  }

  // Sections that share one guide layout.
  var SECTIONS = {
    sanitation: { data: D.sanitation || [], title: "Sanitation and Hygiene", lead: "When water and sewer service stop, poor sanitation spreads disease fast. Set up toilets, handwashing, and cleaning early.", back: "All sanitation and hygiene guides" },
    utilities: { data: D.utilities || [], title: "Home Utility Shutoffs and Safe Heating", lead: "Know where your gas, water, and electrical shutoffs are, protect pipes in a winter blackout, and stay warm without carbon monoxide danger.", back: "All utility and heating guides" },
    comms: { data: D.comms || [], title: "Communications and Emergency Radio", lead: "Stay informed and keep your family connected when cell service and internet are down.", back: "All communications guides" },
    navigation: { data: D.navigation || [], title: "Navigation Without GPS", lead: "Use a compass, the sun, a watch, or the night sky to find direction, and know what to do if you get lost.", back: "All navigation guides" },
    weather: { data: D.weather || [], title: "Midwest Severe Weather Playbooks", lead: "Quick plans for tornadoes, multi-day winter ice storms and blackouts, and flooding.", back: "All severe weather playbooks" }
  };

  function guideBody(g) {
    var h = "";
    (g.diagrams || []).forEach(function (d) { h += '<div class="diagram">' + d + "</div>"; });
    if (g.diagram) h += '<div class="diagram">' + g.diagram + "</div>";
    if (g.table && g.table.length) h += tableHTML(g.tableHeaders || ["Item", "Details", "Notes"], g.table, g.tableCaption);
    else if (g.table && g.table.rows) h += tableHTML(g.table.headers, g.table.rows, g.table.caption);
    (g.tables || []).forEach(function (t) { h += tableHTML(t.headers, t.rows, t.caption); });
    (g.sections || []).forEach(function (s) {
      h += '<section class="section-box"><h2>' + esc(s.heading) + "</h2>";
      if (s.items) h += ul(s.items);
      if (s.steps) h += plainSteps(s.steps);
      if (s.after) h += '<div class="callout-strong">' + esc(s.after) + "</div>";
      h += "</section>";
    });
    if (g.notes && g.notes.length) h += '<section class="section-box support"><h2>Good to Know</h2>' + ul(g.notes) + "</section>";
    if (g.donot && g.donot.length) h += '<section class="donot"><h2>DO NOT</h2>' + ul(g.donot) + "</section>";
    if (g.warnings && g.warnings.length) h += '<section class="safety"><h2>Safety Warnings</h2>' + ul(g.warnings) + "</section>";
    h += linksHTML(g.links);
    h += relatedHTML(g.related);
    return h;
  }

  function viewSectionList(key) {
    var s = SECTIONS[key];
    var h = "<h1>" + esc(s.title) + '</h1><p class="lead">' + esc(s.lead) + "</p>";
    if (key === "comms") h += '<div class="subnav"><a href="#/family">Open the Family Emergency Info Card</a></div>';
    h += '<div class="list-grid">';
    s.data.forEach(function (g) {
      h += '<a class="card" href="#/' + key + "/" + esc(g.id) + '"><span class="tag">' + esc(g.group || "") + "</span><h3>" + esc(g.title) + "</h3><p>" + esc(g.summary) + "</p></a>";
    });
    h += "</div>";
    if (key === "sanitation") h += '<div class="banner info">Need bleach amounts for drinking water? Use the <a href="#/tools">Bleach Water Purification Calculator</a>. The bleach mixes on this page are for surfaces, not drinking.</div>';
    if (key === "utilities") h += '<div class="banner info">Write your shutoff locations on the <a href="#/family">Family Emergency Info Card</a>.</div>';
    return h;
  }
  function viewSectionGuide(key, id) {
    var s = SECTIONS[key];
    var g = byId(s.data, id);
    if (!g) return notFound("#/" + key);
    return '<a class="back" href="#/' + key + '">&larr; ' + esc(s.back) + '</a><article class="detail"><h1>' + esc(g.title) + '</h1><p class="lead">' + esc(g.summary) + "</p>" + guideBody(g) + "</article>";
  }

  // ---------- go bag ----------
  function tierChecklistHTML() {
    var state = storeGetJSON("fg-gobag-tiers", {});
    var h = '<section class="calc" id="gobag-tiers"><h2>Tiered Packing Checklist</h2>';
    h += "<p>Pack in order: Tier 1 first, then Tier 2, then Tier 3. Check items off as you pack them. Your checks are saved on this device when the browser allows it.</p>";
    h += '<p class="progress" id="tier-progress" aria-live="polite"></p>';
    GB.tiers.forEach(function (t) {
      h += '<div class="tier tier-' + esc(t.id) + '"><h2>' + esc(t.title) + '</h2><p class="tier-note">' + esc(t.note) + "</p>";
      t.groups.forEach(function (g) {
        h += '<div class="gobag-group"><h3>' + esc(g[0]) + '</h3><ul class="check-list">';
        g[1].forEach(function (item) {
          var key = t.id + "|" + g[0] + "|" + item;
          h += '<li><label><input type="checkbox" data-tier-item="' + esc(key) + '"' + (state[key] ? " checked" : "") + "><span>" + esc(item) + "</span></label></li>";
        });
        h += "</ul></div>";
      });
      h += '<p class="tier-progress" data-tier-progress="' + esc(t.id) + '"></p></div>';
    });
    h += '<button type="button" class="reset-btn" id="tier-reset">Uncheck all</button>';
    h += '<div class="banner info">The original quick checklist is still on the <a href="#/tools">Calculators &amp; Tools</a> page.</div></section>';
    return h;
  }
  function wireTierChecklist() {
    var boxes = main.querySelectorAll("input[data-tier-item]");
    if (!boxes.length) return;
    var prog = document.getElementById("tier-progress");
    var save = function () {
      var st = {}, n = 0;
      for (var i = 0; i < boxes.length; i++) {
        if (boxes[i].checked) { st[boxes[i].getAttribute("data-tier-item")] = true; n++; }
      }
      storeSet("fg-gobag-tiers", JSON.stringify(st));
      if (prog) prog.textContent = n + " of " + boxes.length + " items packed";
      GB.tiers.forEach(function (t) {
        var tb = main.querySelectorAll('.tier-' + t.id + " input[data-tier-item]");
        var c = 0;
        for (var j = 0; j < tb.length; j++) if (tb[j].checked) c++;
        var el = main.querySelector('[data-tier-progress="' + t.id + '"]');
        if (el) el.textContent = c + " of " + tb.length + " packed in this tier";
      });
    };
    for (var i = 0; i < boxes.length; i++) boxes[i].addEventListener("change", save);
    var reset = document.getElementById("tier-reset");
    if (reset) reset.addEventListener("click", function () {
      for (var j = 0; j < boxes.length; j++) boxes[j].checked = false;
      save();
    });
    save();
  }
  function weightToolHTML() {
    var h = '<section class="calc weight-tool" id="pack-weight"><h2>Pack Weight Check</h2>';
    h += "<p>Rule of thumb: keep a pack carried on foot under 20% of body weight. For most adults, 15 to 25 lb is a realistic range.</p>";
    h += '<div class="form-grid"><label>Your body weight (lb) <input type="number" id="pw-body" min="20" max="500" step="1" value="160"></label>';
    h += '<label>Loaded pack weight (lb) <input type="number" id="pw-pack" min="0" max="150" step="0.5" value="22"></label></div>';
    h += '<div class="result" id="pw-out" aria-live="polite"></div></section>';
    return h;
  }
  function wireWeightTool() {
    var out = document.getElementById("pw-out");
    if (!out) return;
    var upd = function () {
      var b = parseFloat(document.getElementById("pw-body").value) || 0;
      var p = parseFloat(document.getElementById("pw-pack").value) || 0;
      if (b <= 0) { out.innerHTML = "Enter your body weight."; return; }
      var max = b * 0.2;
      var pct = Math.round(p / b * 1000) / 10;
      var msg;
      if (p <= max && p <= 25) msg = "Good: this is within the 20% limit and a practical range for walking.";
      else if (p <= max) msg = "Within 20% of body weight, but over 25 lb. Consider trimming weight if you will walk far.";
      else msg = "Too heavy: this is over 20% of body weight. Remove comfort items and heavy extras first.";
      out.innerHTML = '<div class="big">20% of ' + esc(b) + " lb = " + (Math.round(max * 10) / 10) + ' lb maximum</div><div>Your pack is ' + esc(p) + " lb, about " + pct + "% of body weight.</div><div><strong>" + msg + "</strong></div>";
    };
    ["pw-body", "pw-pack"].forEach(function (id) { document.getElementById(id).addEventListener("input", upd); });
    upd();
  }
  function viewGoBag() {
    var h = "<h1>Go Bag and Bug-Out Packing</h1>";
    h += '<p class="lead">Build a 72-hour go bag that is light enough to carry, packed in priority order, and ready when you need to leave quickly.</p>';
    h += '<div class="subnav"><a href="#/gobag/checklist">Tiered Packing Checklist</a><a href="#/gobag/choose-and-pack">How to Choose and Pack</a><a href="#/gobag/security-firearms">Security, Firearms, and Ammo</a><a href="#/family">Family Emergency Info Card</a></div>';
    h += '<div class="list-grid">';
    GB.guides.forEach(function (g) {
      h += '<a class="card" href="#/gobag/' + esc(g.id) + '"><span class="tag">' + esc(g.group) + "</span><h3>" + esc(g.title) + "</h3><p>" + esc(g.summary) + "</p></a>";
    });
    h += '<a class="card" href="#/gobag/checklist"><span class="tag">Interactive Checklist</span><h3>Tiered Packing Checklist</h3><p>Check off Tier 1, Tier 2, and Tier 3 items as you pack, plus an optional security kit.</p></a>';
    h += "</div>";
    h += weightToolHTML();
    h += '<section class="section-box support"><h2>Quick Start</h2>' + ul([
      "Pick a 30 to 50 liter pack with a padded hip belt.",
      "Keep the loaded pack under 20% of body weight, ideally 15 to 25 lb.",
      "Pack heavy items close to your spine, and emergency items at the top or in outer pockets.",
      "Line the pack with a contractor bag and use sealed bags inside.",
      "Check and rotate the bag every 6 months."
    ]) + "</section>";
    return h;
  }
  function viewGoBagGuide(id) {
    if (id === "checklist") return '<a class="back" href="#/gobag">&larr; Go Bag and Bug-Out Packing</a><h1>Go Bag Tiered Packing Checklist</h1>' + tierChecklistHTML();
    var g = byId(GB.guides, id);
    if (!g) return notFound("#/gobag");
    return '<a class="back" href="#/gobag">&larr; Go Bag and Bug-Out Packing</a><article class="detail"><h1>' + esc(g.title) + '</h1><p class="lead">' + esc(g.summary) + "</p>" + guideBody(g) + "</article>";
  }

  // ---------- family emergency info card ----------
  var FC_KEY = "fg-family-card";
  var MEMBER_COLS = [["name", "Name"], ["dob", "Date of birth"], ["blood", "Blood type"], ["allergies", "Allergies"], ["meds", "Critical medications"]];
  var CONTACT_COLS = [["name", "Name"], ["relation", "Relationship"], ["phone", "Phone"], ["place", "City / notes"]];
  function fcInput(key, val, label) {
    return '<input type="text" data-fc="' + esc(key) + '" value="' + esc(val || "") + '" aria-label="' + esc(label) + '" autocomplete="off">';
  }
  function fcTable(prefix, cols, rows, data) {
    var h = '<div class="table-wrap"><table class="fc-table"><thead><tr><th scope="col"><span class="sr-only">Row</span></th>' + cols.map(function (c) { return '<th scope="col">' + esc(c[1]) + "</th>"; }).join("") + "</tr></thead><tbody>";
    for (var r = 0; r < rows; r++) {
      h += '<tr><td class="fc-rownum">' + (r + 1) + "</td>";
      cols.forEach(function (c) {
        var key = prefix + "." + r + "." + c[0];
        h += "<td>" + fcInput(key, data[key], c[1] + " row " + (r + 1)) + "</td>";
      });
      h += "</tr>";
    }
    return h + "</tbody></table></div>";
  }
  function fcField(key, label, data) {
    return "<label>" + esc(label) + fcInput(key, data[key], label) + "</label>";
  }
  function viewFamily() {
    var data = storeGetJSON(FC_KEY, {}) || {};
    var h = '<div class="family-page"><h1>Family Emergency Info Card</h1>';
    h += '<p class="lead">Fill in your family information below. It is saved on this device only, when the browser allows it. You can print it filled in, or print a blank card to fill out by hand. Keep printed copies in your go bag, vehicles, and wallets.</p>';
    h += '<div class="family-actions"><button type="button" class="btn" id="fc-print">Print this card</button><button type="button" class="btn" id="fc-print-blank">Print blank card</button><button type="button" class="btn" id="fc-clear">Clear</button><span class="fc-saved" id="fc-status" aria-live="polite"></span></div>';
    h += '<div class="banner warn"><strong>Privacy:</strong> Do not write passwords, PINs, or full Social Security or account numbers on a printed card. It could be lost or seen by others.</div>';
    h += '<form class="family-card" id="family-form" autocomplete="off" onsubmit="return false;">';
    h += '<div class="fc-print-title">Family Emergency Info Card</div>';
    h += "<h2>Family Members</h2>" + fcTable("m", MEMBER_COLS, 6, data);
    h += '<h2>Local Emergency Contacts</h2>' + fcTable("lc", CONTACT_COLS, 3, data);
    h += '<h2>Out-of-State Contact</h2><div class="fc-grid">' + fcField("oos.name", "Name", data) + fcField("oos.relation", "Relationship", data) + fcField("oos.phone", "Phone", data) + fcField("oos.place", "City and state", data) + "</div>";
    h += '<h2>Doctors, Pharmacy, and Vet</h2><div class="fc-grid">' + fcField("doc.doctor", "Doctor (name and phone)", data) + fcField("doc.ped", "Pediatrician (name and phone)", data) + fcField("doc.vet", "Vet (name and phone)", data) + fcField("doc.pharmacy", "Pharmacy (name and phone)", data) + "</div>";
    h += '<h2>Home Utility Shutoff Locations</h2><div class="fc-grid">' + fcField("ut.gas", "Gas shutoff location", data) + fcField("ut.water", "Main water valve location", data) + fcField("ut.breaker", "Electrical breaker panel location", data) + fcField("ut.wrench", "Where the gas or shutoff wrench is kept", data) + "</div>";
    h += '<h2>Rally Points</h2><div class="fc-grid">' + fcField("rp.home", "1. Right outside home", data) + fcField("rp.hood", "2. Neighborhood", data) + fcField("rp.town", "3. Out of town", data) + "</div>";
    h += '<h2>Insurance and Important Account Notes</h2><div class="fc-block"><label>Insurance companies, policy numbers, and where important documents are kept (no passwords)<textarea data-fc="insurance" aria-label="Insurance and important account notes">' + esc(data.insurance || "") + "</textarea></label></div>";
    h += '<p class="fc-saved">Last updated: ' + fcInput("updated", data.updated, "Last updated date") + "</p>";
    h += "</form></div>";
    return h;
  }
  function wireFamily() {
    var form = document.getElementById("family-form");
    if (!form) return;
    var status = document.getElementById("fc-status");
    var fields = form.querySelectorAll("[data-fc]");
    var save = function () {
      var data = {};
      for (var i = 0; i < fields.length; i++) if (fields[i].value) data[fields[i].getAttribute("data-fc")] = fields[i].value;
      storeSet(FC_KEY, JSON.stringify(data));
      if (status) status.textContent = "Saved on this device";
    };
    for (var i = 0; i < fields.length; i++) { fields[i].addEventListener("input", save); fields[i].addEventListener("change", save); }
    var doPrint = function (blank) {
      document.body.classList.add("printing-family");
      if (blank) document.body.classList.add("print-blank");
      window.print();
    };
    document.getElementById("fc-print").addEventListener("click", function () { doPrint(false); });
    document.getElementById("fc-print-blank").addEventListener("click", function () { doPrint(true); });
    window.addEventListener("afterprint", function () { document.body.classList.remove("printing-family"); document.body.classList.remove("print-blank"); });
    document.getElementById("fc-clear").addEventListener("click", function () {
      if (!window.confirm("Clear all information on the Family Emergency Info Card?")) return;
      for (var j = 0; j < fields.length; j++) fields[j].value = "";
      storeSet(FC_KEY, JSON.stringify({}));
      if (status) status.textContent = "Cleared";
    });
  }

  // ---------- visual guide: stings vs bites and plant rashes ----------
  function photoGrid(photos) {
    if (!photos || !photos.length) return "";
    return '<div class="vg-photos">' + photos.map(function (p) {
      return "<figure>" + FG.zoomable(p.image, p.alt, p.caption + " " + p.credit) + "<figcaption>" + esc(p.caption) + ' <span class="credit">' + esc(p.credit) + "</span></figcaption></figure>";
    }).join("") + "</div>";
  }
  function bitesRashesHTML() {
    var B = D.bitesRashes;
    if (!B) return "";
    var h = '<section class="visual-guide" id="visual-guide"><h2>' + esc(B.title) + "</h2><p>" + esc(B.intro) + "</p>";
    h += "<h3>Stings and Bites</h3>";
    B.stingGroups.forEach(function (g) {
      h += '<div class="vg-card" id="vg-' + esc(g.id) + '"><h3>' + esc(g.title) + '<span class="vg-kind">' + esc(g.kind) + "</span></h3>";
      h += photoGrid(g.photos);
      h += "<p><strong>What to look for:</strong></p>" + ul(g.signs);
      h += "<p><strong>Basic care:</strong> " + esc(g.care) + "</p></div>";
    });
    var c = B.compareTable;
    h += tableHTML(c.headers, c.rows, c.caption);
    h += "<h3>Common Plant Rashes</h3>";
    B.plantRashes.forEach(function (g) {
      h += '<div class="vg-card" id="vg-' + esc(g.id) + '"><h3>' + esc(g.title) + "</h3>";
      h += photoGrid(g.photos);
      h += "<p><strong>What to look for:</strong></p>" + ul(g.signs);
      h += "<p><strong>Basic care:</strong> " + esc(g.care) + "</p></div>";
    });
    var rc = B.rashCompareTable;
    h += tableHTML(rc.headers, rc.rows, rc.caption);
    h += '<div class="banner warn"><strong>See a clinician</strong> for signs of infection (spreading redness, warmth, pus, fever), a rash on the face or eyes, a large area of rash, or any bite or sting followed by trouble breathing or swelling of the face, lips, or throat (call 911).</div>';
    h += "</section>";
    return h;
  }

  // ---------- search ----------
  function guideTerms(g) {
    var terms = (g.aliases || []).slice();
    (g.sections || []).forEach(function (s) { terms.push(s.heading); terms = terms.concat(s.items || [], s.steps || []); });
    if (g.links) { if (g.links.heading) terms.push(g.links.heading); (g.links.items || g.links).forEach(function (l) { if (l && l.label) terms.push(l.label); }); }
    var tbl = g.table ? (g.table.rows ? g.table.rows : g.table) : [];
    tbl.forEach(function (r) { terms = terms.concat(r); });
    (g.tables || []).forEach(function (t) { t.rows.forEach(function (r) { terms = terms.concat(r); }); });
    return terms;
  }
  var kinds = { sanitation: "Sanitation", utilities: "Utilities", comms: "Comms", navigation: "Navigation", weather: "Weather" };
  Object.keys(SECTIONS).forEach(function (key) {
    var s = SECTIONS[key];
    if (!s.data.length) return;
    FG.addIndex(kinds[key], s.title, s.lead, "#/" + key, s.data.map(function (g) { return g.title; }));
    s.data.forEach(function (g) {
      FG.addIndex(kinds[key], g.title, g.summary, "#/" + key + "/" + g.id, guideTerms(g), g.aliases || []);
    });
  });
  if (GB.guides.length) {
    FG.addIndex("Go Bag", "Go Bag and Bug-Out Packing", "Choose, pack, and rotate a 72-hour go bag, with a pack weight check", "#/gobag", ["go bag", "bug out bag", "bugout bag", "72 hour kit", "get home bag", "pack weight"]);
    GB.guides.forEach(function (g) { FG.addIndex("Go Bag", g.title, g.summary, "#/gobag/" + g.id, guideTerms(g), g.aliases || []); });
    var tierTerms = [];
    GB.tiers.forEach(function (t) { tierTerms.push(t.title); t.groups.forEach(function (g) { tierTerms.push(g[0]); tierTerms = tierTerms.concat(g[1]); }); });
    FG.addIndex("Go Bag", "Go Bag Tiered Packing Checklist", "Checkable packing list by priority: Tier 1, Tier 2, Tier 3, and optional security kit", "#/gobag/checklist", tierTerms.concat(["packing list", "checklist", "tier 1", "rifle", "handgun", "firearm", "ammo"]), ["go bag checklist", "packing checklist", "bug out bag checklist"]);
    FG.addIndex("Go Bag", "Pack Weight Check", "Keep your pack under 20% of body weight", "#/gobag", ["pack weight", "how heavy", "20 percent", "backpack weight"]);
  }
  FG.addIndex("Family Card", "Family Emergency Info Card", "Printable card for family members, contacts, doctors, shutoff locations, and rally points", "#/family", ["family card", "emergency card", "family info", "emergency contacts", "printable", "ice card", "rally point", "medical info"], ["family card", "family emergency info card", "emergency info card"]);
  if (D.bitesRashes) {
    var B = D.bitesRashes;
    FG.addIndex("Visual Guide", "Stings vs. Bites and Common Plant Rashes", "Pictures to help tell stings from bites, and common plant rashes", "#/firstaid/allergic-bites-stings", ["sting vs bite", "bite vs sting", "pictures", "photos", "rash pictures"], ["sting vs bite", "bites and stings pictures", "visual guide"]);
    B.stingGroups.concat(B.plantRashes).forEach(function (g) {
      FG.addIndex("Visual Guide", g.title + " (pictures)", (g.signs || [])[0] || "", "#/firstaid/allergic-bites-stings", (g.aliases || []).concat(g.signs || []), g.aliases || []);
    });
  }

  // ---------- routes ----------
  FG.register(function (section, id) {
    var html = null, wire = null;
    if (SECTIONS[section]) html = id ? viewSectionGuide(section, id) : viewSectionList(section);
    else if (section === "gobag") {
      html = id ? viewGoBagGuide(id) : viewGoBag();
      wire = function () { if (!id) wireWeightTool(); if (id === "checklist") wireTierChecklist(); };
    } else if (section === "family") {
      html = viewFamily();
      wire = wireFamily;
    }
    if (html === null) return null;
    return { html: html, tab: section, wire: wire };
  });
  FG.registerAfterRender(function (section, id) {
    if (section === "firstaid" && id === "allergic-bites-stings") {
      var art = main.querySelector("article.detail");
      if (art && !document.getElementById("visual-guide")) art.insertAdjacentHTML("beforeend", bitesRashesHTML());
    }
  });
})();

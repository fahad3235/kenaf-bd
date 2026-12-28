/* Kenaf BD — UI. Offline, no network. State in localStorage only. */
(function () {
  "use strict";
  var C = window.KenafCore;
  var lang = localStorage.getItem("kenaf-lang") || "en";
  var KEY = "kenaf-log-v1";
  var I = {
    en: { sub: "Kenaf (Hibiscus cannabinus) in Bangladesh — facts, BJRI varieties, grow & retting, planner, log, quiz. Offline, bilingual.",
      tabs: { guide: "Guide", varieties: "Varieties", grow: "Grow & Ret", tools: "Tools", log: "Log", quiz: "Quiz" },
      source: "Source", search: "Search varieties…", all: "All", bjri: "BJRI varieties", trial: "Trial lines", contrast: "Not kenaf / neighbours",
      varEmpty: "No variety matches. Clear the search or pick another category.",
      planTitle: "Field planner (seed + fibre)", area: "Area", unit: "Unit", band: "Yield band (source-labelled)",
      seedRate: "Seed rate (kg/ha)", price: "Your fibre price (Tk/kg, optional)", calc: "Calculate",
      planNote: "Bands are kept apart by source — national implied, 2024 BJRI trial and 2011 BAU trial are not the same thing. Price is yours to enter; this app has no live prices. Dry-stem range is an estimate from bast = 21–36% of dry stem (PROSEA).",
      popTitle: "Plant population", rowCm: "Row spacing (cm)", plantCm: "Plant spacing in row (cm)",
      popNote: "PROSEA thins broadcast kenaf to about 400,000 plants/ha. Denser is not always better: over-dense stands lodge.",
      retTitle: "Retting planner", bundles: "Bundles", temp: "Water temperature (°C)",
      retNote: "PROSEA: clear water above 30 °C, about 10–15 days. Check daily near the end — over-retting weakens fibre.",
      date: "Date", kind: "Kind", kg: "kg (fibre/sale)", note: "Note", add: "Add entry",
      kinds: { sowing: "Sowing", weeding: "Weeding", cutting: "Cutting", retting: "Retting", fibre: "Fibre out", sale: "Sale", other: "Other" },
      logEmpty: "No entries yet. Add your first sowing, cutting or retting record above.",
      export: "Export JSON", import: "Import JSON", erase: "Erase all", del: "Delete",
      eraseAsk: "Type DELETE to erase the whole log:", erased: "Log erased.", imported: "Log imported.", importBad: "Import failed: file is not a valid kenaf log.",
      totals: function (t) { return "Entries: " + t.count + " · Fibre out: " + fmt(t.fibreKg) + " kg · Sold: " + fmt(t.saleKg) + " kg"; },
      next: "Next", restart: "Restart quiz",
      units: { hectare: "Hectare", decimal: "Decimal (shotangsho)", bigha: "Bigha (33 decimal)", acre: "Acre" },
      err: { area: "Enter an area above 0.", unit: "Pick a unit.", band: "Pick a yield band.", seedRate: "Seed rate must be above 0 and at most 60 kg/ha.", price: "Price cannot be negative.", spacing: "Spacing must be above 0 and at most 500 cm.", bundles: "Bundles must be above 0.", temp: "Temperature must be 0–60 °C.", date: "Enter a real date.", kind: "Pick a kind.", kg: "kg must be 0 or more.", note: "Note is too long (200 characters max).", entry: "Entry is invalid." },
      planOut: function (r) { return "Area: " + fmt(r.ha) + " ha\nSeed needed: " + fmt(r.seedKg) + " kg\nDry fibre: " + fmt(r.fibreLowKg) + "–" + fmt(r.fibreHighKg) + " kg\nImplied dry stem (estimate): " + fmt(r.stemLowKg) + "–" + fmt(r.stemHighKg) + " kg\nValue at your price: Tk " + fmt(r.valueLow) + "–" + fmt(r.valueHigh); },
      popOut: function (r) { return "Plant population: " + fmt(r.perHa) + " plants/ha" + (r.perHa > 450000 ? "\nDenser than the PROSEA ~400,000/ha guide — watch for lodging." : ""); },
      retOut: function (r) { return r.bundles + " bundles · Ret about " + r.daysLow + "–" + r.daysHigh + " days\n" + (r.warm ? "Water above 30 °C: in the PROSEA range." : "Water at or below 30 °C: colder than the PROSEA range — retting will be slower; check fibre daily and do not rush stripping."); },
      quizQ: function (i, n) { return "Question " + i + " of " + n; },
      quizDone: function (s, n) { return "Quiz done: " + s + " / " + n + " correct."; },
      foot: "Kenaf BD · Muse Project Factory run #768 · Facts web-verified 2026-12-28, sources labelled on every card. No live prices, no spray doses. Works fully offline." },
    bn: { sub: "বাংলাদেশে কেনাফ (Hibiscus cannabinus) — তথ্য, BJRI জাত, চাষ ও পচানো, পরিকল্পনা, লগ, কুইজ। অফলাইন, দ্বিভাষিক।",
      tabs: { guide: "গাইড", varieties: "জাত", grow: "চাষ ও পচানো", tools: "টুলস", log: "লগ", quiz: "কুইজ" },
      source: "সূত্র", search: "জাত খুঁজুন…", all: "সব", bjri: "BJRI জাত", trial: "পরীক্ষামূলক লাইন", contrast: "কেনাফ নয় / প্রতিবেশী",
      varEmpty: "কোনো জাত মেলেনি। খোঁজ মুছুন বা অন্য শ্রেণি বাছুন।",
      planTitle: "মাঠ পরিকল্পনা (বীজ + আঁশ)", area: "আয়তন", unit: "একক", band: "ফলন ব্যান্ড (সূত্র-লেবেলযুক্ত)",
      seedRate: "বীজের হার (কেজি/হেক্টর)", price: "আপনার আঁশের দাম (টাকা/কেজি, ঐচ্ছিক)", calc: "হিসাব করুন",
      planNote: "ব্যান্ডগুলো সূত্র অনুযায়ী আলাদা — জাতীয় অন্তর্নিহিত, ২০২৪ BJRI পরীক্ষা ও ২০১১ BAU পরীক্ষা এক জিনিস নয়। দাম আপনার দেওয়া; এই অ্যাপে লাইভ দাম নেই। শুকনো কাণ্ডের পরিসর বাকল = শুকনো কাণ্ডের ২১–৩৬% (PROSEA) থেকে অনুমান।",
      popTitle: "গাছের ঘনত্ব", rowCm: "সারির দূরত্ব (সেমি)", plantCm: "সারিতে গাছের দূরত্ব (সেমি)",
      popNote: "PROSEA ছিটানো কেনাফ পাতলা করে প্রায় ৪,০০,০০০ গাছ/হেক্টর করে। বেশি ঘন সবসময় ভালো নয়: অতিরিক্ত ঘন ফসল হেলে পড়ে।",
      retTitle: "পচানোর পরিকল্পনা", bundles: "বান্ডল", temp: "পানির তাপমাত্রা (°C)",
      retNote: "PROSEA: ৩০ °C-এর উপরে পরিষ্কার পানি, প্রায় ১০–১৫ দিন। শেষের দিকে প্রতিদিন দেখুন — বেশি পচালে আঁশ দুর্বল হয়।",
      date: "তারিখ", kind: "ধরন", kg: "কেজি (আঁশ/বিক্রি)", note: "নোট", add: "যোগ করুন",
      kinds: { sowing: "বপন", weeding: "নিড়ানি", cutting: "কাটা", retting: "পচানো", fibre: "আঁশ বের", sale: "বিক্রি", other: "অন্যান্য" },
      logEmpty: "এখনো কোনো এন্ট্রি নেই। উপরে প্রথম বপন, কাটা বা পচানোর রেকর্ড যোগ করুন।",
      export: "JSON রপ্তানি", import: "JSON আমদানি", erase: "সব মুছুন", del: "মুছুন",
      eraseAsk: "পুরো লগ মুছতে DELETE লিখুন:", erased: "লগ মোছা হয়েছে।", imported: "লগ আমদানি হয়েছে।", importBad: "আমদানি ব্যর্থ: ফাইলটি বৈধ কেনাফ লগ নয়।",
      totals: function (t) { return "এন্ট্রি: " + t.count + " · আঁশ বের: " + fmt(t.fibreKg) + " কেজি · বিক্রি: " + fmt(t.saleKg) + " কেজি"; },
      next: "পরবর্তী", restart: "কুইজ আবার",
      units: { hectare: "হেক্টর", decimal: "ডেসিমাল (শতাংশ)", bigha: "বিঘা (৩৩ ডেসিমাল)", acre: "একর" },
      err: { area: "০-এর বেশি আয়তন দিন।", unit: "একক বাছুন।", band: "ফলন ব্যান্ড বাছুন।", seedRate: "বীজের হার ০-এর বেশি ও সর্বোচ্চ ৬০ কেজি/হেক্টর হতে হবে।", price: "দাম ঋণাত্মক হতে পারে না।", spacing: "দূরত্ব ০-এর বেশি ও সর্বোচ্চ ৫০০ সেমি হতে হবে।", bundles: "বান্ডল ০-এর বেশি হতে হবে।", temp: "তাপমাত্রা ০–৬০ °C হতে হবে।", date: "সঠিক তারিখ দিন।", kind: "ধরন বাছুন।", kg: "কেজি ০ বা বেশি হতে হবে।", note: "নোট বেশি লম্বা (সর্বোচ্চ ২০০ অক্ষর)।", entry: "এন্ট্রি অবৈধ।" },
      planOut: function (r) { return "আয়তন: " + fmt(r.ha) + " হেক্টর\nবীজ লাগবে: " + fmt(r.seedKg) + " কেজি\nশুকনো আঁশ: " + fmt(r.fibreLowKg) + "–" + fmt(r.fibreHighKg) + " কেজি\nঅন্তর্নিহিত শুকনো কাণ্ড (অনুমান): " + fmt(r.stemLowKg) + "–" + fmt(r.stemHighKg) + " কেজি\nআপনার দামে মূল্য: টাকা " + fmt(r.valueLow) + "–" + fmt(r.valueHigh); },
      popOut: function (r) { return "গাছের ঘনত্ব: " + fmt(r.perHa) + " গাছ/হেক্টর" + (r.perHa > 450000 ? "\nPROSEA-এর প্রায় ৪,০০,০০০/হেক্টর নির্দেশনার চেয়ে ঘন — হেলে পড়ার দিকে নজর রাখুন।" : ""); },
      retOut: function (r) { return r.bundles + " বান্ডল · প্রায় " + r.daysLow + "–" + r.daysHigh + " দিন পচান\n" + (r.warm ? "পানি ৩০ °C-এর উপরে: PROSEA পরিসরে আছে।" : "পানি ৩০ °C বা নিচে: PROSEA পরিসরের চেয়ে ঠান্ডা — পচানো ধীর হবে; প্রতিদিন আঁশ দেখুন, তাড়াহুড়ো করে ছাড়াবেন না।"); },
      quizQ: function (i, n) { return "প্রশ্ন " + i + " / " + n; },
      quizDone: function (s, n) { return "কুইজ শেষ: " + s + " / " + n + " সঠিক।"; },
      foot: "কেনাফ BD · Muse Project Factory রান #768 · তথ্য ২০২৬-১২-২৮ ওয়েবে যাচাই করা, প্রতিটি কার্ডে সূত্র লেবেলযুক্ত। লাইভ দাম নেই, কীটনাশকের মাত্রা নেই। সম্পূর্ণ অফলাইনে চলে।" }
  };
  function t() { return I[lang]; }
  function fmt(n) { return Math.round(n * 100) / 100 >= 1000 || Math.abs(n) >= 1000 ? Math.round(n).toLocaleString("en-US") : String(Math.round(n * 100) / 100); }
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function card(title, body, src) {
    return '<article class="card"><h3>' + esc(title) + "</h3><p>" + esc(body) + '</p><p class="src">' + esc(t().source) + ": " + esc(src) + "</p></article>";
  }

  var tabIds = ["guide", "varieties", "grow", "tools", "log", "quiz"];
  function renderTabs(active) {
    el("tabs").innerHTML = tabIds.map(function (id) {
      return '<button type="button" role="tab" data-tab="' + id + '" aria-selected="' + (id === active) + '">' + esc(t().tabs[id]) + "</button>";
    }).join("");
    tabIds.forEach(function (id) { el("tab-" + id).hidden = id !== active; });
    Array.prototype.forEach.call(el("tabs").querySelectorAll("button"), function (b) {
      b.addEventListener("click", function () { renderTabs(b.getAttribute("data-tab")); });
    });
  }

  function renderStatic() {
    el("subtitle").textContent = t().sub;
    el("langBtn").textContent = lang === "en" ? "বাংলা" : "English";
    el("foot").textContent = t().foot;
    Array.prototype.forEach.call(document.querySelectorAll("[data-i]"), function (n) {
      var k = n.getAttribute("data-i"); if (typeof t()[k] === "string") n.textContent = t()[k];
    });
    el("facts").innerHTML = C.FACTS.map(function (f) { var x = f[lang]; return card(x.t, x.b, x.s); }).join("");
    el("grow").innerHTML = C.GROW.map(function (f) { var x = f[lang]; return card(x.t, x.b, x.s); }).join("");
    el("varSearch").placeholder = t().search;
    var cat = el("varCat").value || "all";
    el("varCat").innerHTML = ["all", "bjri", "trial", "contrast"].map(function (c) {
      return '<option value="' + c + '">' + esc(t()[c]) + "</option>";
    }).join(""); el("varCat").value = cat;
    var unit = el("unit").value || "decimal";
    el("unit").innerHTML = Object.keys(C.UNITS).map(function (u) { return '<option value="' + u + '">' + esc(t().units[u]) + "</option>"; }).join("");
    el("unit").value = unit;
    var band = el("band").value || "trial2024";
    el("band").innerHTML = Object.keys(C.BANDS).map(function (b) {
      return '<option value="' + b + '">' + esc(C.BANDS[b][lang]) + " (" + C.BANDS[b].low + "–" + C.BANDS[b].high + " t/ha)</option>";
    }).join(""); el("band").value = band;
    var kind = el("logKind").value || "sowing";
    el("logKind").innerHTML = C.LOG_KINDS.map(function (k) { return '<option value="' + k + '">' + esc(t().kinds[k]) + "</option>"; }).join("");
    el("logKind").value = kind;
    renderVarieties(); renderLog(); renderQuiz();
  }

  function renderVarieties() {
    var q = (el("varSearch").value || "").toLowerCase(), cat = el("varCat").value || "all";
    var list = C.VARIETIES.filter(function (v) {
      var x = v[lang];
      return (cat === "all" || v.cat === cat) && (!q || (x.n + " " + x.d).toLowerCase().indexOf(q) >= 0);
    });
    el("varieties").innerHTML = list.map(function (v) { var x = v[lang]; return card(x.n, x.d, x.s); }).join("");
    el("varEmpty").hidden = list.length > 0;
    el("varEmpty").textContent = t().varEmpty;
  }

  function loadLog() {
    try { var d = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(d) ? d : []; }
    catch (e) { return []; }
  }
  function saveLog(entries) { localStorage.setItem(KEY, JSON.stringify(entries)); }
  function renderLog() {
    var entries = loadLog();
    el("logTotals").textContent = t().totals(C.logTotals(entries));
    el("logEmpty").hidden = entries.length > 0;
    el("logEmpty").textContent = t().logEmpty;
    el("logList").innerHTML = entries.map(function (e, i) {
      return "<li><span>" + esc(e.date) + " · " + esc(t().kinds[e.kind] || e.kind) + (e.kg ? " · " + esc(fmt(e.kg)) + " kg" : "") +
        (e.note ? " · " + esc(e.note) : "") + '</span><button type="button" data-del="' + i + '">' + esc(t().del) + "</button></li>";
    }).join("");
    Array.prototype.forEach.call(el("logList").querySelectorAll("[data-del]"), function (b) {
      b.addEventListener("click", function () {
        var entries2 = loadLog(); entries2.splice(Number(b.getAttribute("data-del")), 1); saveLog(entries2); renderLog();
      });
    });
  }

  var quizIdx = 0, quizScore = 0, quizAnswered = false;
  function renderQuiz() {
    var box = el("quizBox");
    if (quizIdx >= C.QUIZ.length) {
      box.innerHTML = ""; el("quizScore").textContent = t().quizDone(quizScore, C.QUIZ.length);
      el("quizNext").hidden = true; return;
    }
    el("quizNext").hidden = false;
    el("quizScore").textContent = "";
    var q = C.QUIZ[quizIdx][lang];
    box.innerHTML = '<article class="card"><p class="src">' + esc(t().quizQ(quizIdx + 1, C.QUIZ.length)) + "</p><h3>" + esc(q.q) + "</h3>" +
      q.o.map(function (o, i) { return '<button type="button" class="opt" data-opt="' + i + '">' + esc(o) + "</button>"; }).join("") + "</article>";
    quizAnswered = false;
    Array.prototype.forEach.call(box.querySelectorAll(".opt"), function (b) {
      b.addEventListener("click", function () {
        if (quizAnswered) return; quizAnswered = true;
        var pick = Number(b.getAttribute("data-opt"));
        if (pick === q.a) quizScore++;
        Array.prototype.forEach.call(box.querySelectorAll(".opt"), function (x, i) {
          if (i === q.a) x.classList.add("right"); else if (i === pick) x.classList.add("wrong");
        });
      });
    });
  }

  function wire() {
    el("langBtn").addEventListener("click", function () {
      lang = lang === "en" ? "bn" : "en";
      localStorage.setItem("kenaf-lang", lang);
      var active = tabIds.filter(function (id) { return !el("tab-" + id).hidden; })[0] || "guide";
      renderStatic(); renderTabs(active);
    });
    el("varSearch").addEventListener("input", renderVarieties);
    el("varCat").addEventListener("change", renderVarieties);
    el("planForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var r = C.planField({ area: Number(el("area").value), unit: el("unit").value, band: el("band").value,
        seedRate: Number(el("seedRate").value), price: Number(el("price").value) });
      el("planErr").textContent = r.ok ? "" : (t().err[r.err] || r.err);
      el("planOut").textContent = r.ok ? t().planOut(r) : "";
    });
    el("popForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var r = C.plantPopulation(Number(el("rowCm").value), Number(el("plantCm").value));
      el("popErr").textContent = r.ok ? "" : (t().err[r.err] || r.err);
      el("popOut").textContent = r.ok ? t().popOut(r) : "";
    });
    el("retForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var r = C.rettingPlan({ bundles: Number(el("bundles").value), tempC: Number(el("temp").value) });
      el("retErr").textContent = r.ok ? "" : (t().err[r.err] || r.err);
      el("retOut").textContent = r.ok ? t().retOut(r) : "";
    });
    el("logForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = C.validateLog({ date: el("logDate").value, kind: el("logKind").value,
        kg: Number(el("logKg").value), note: el("logNote").value });
      el("logErr").textContent = v.ok ? "" : (t().err[v.err] || v.err);
      if (!v.ok) return;
      var entries = loadLog(); entries.push(v.entry); saveLog(entries);
      el("logNote").value = ""; el("logMsg").textContent = ""; renderLog();
    });
    el("exportBtn").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(loadLog(), null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "kenaf-log.json"; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
    });
    el("importFile").addEventListener("change", function () {
      var f = el("importFile").files[0]; if (!f) return;
      f.text().then(function (text) {
        var r = C.parseImport(text);
        if (!r.ok) { el("logMsg").textContent = t().importBad; return; }
        saveLog(r.entries); el("logMsg").textContent = t().imported; renderLog();
      });
    });
    el("eraseBtn").addEventListener("click", function () {
      if (window.prompt(t().eraseAsk) === "DELETE") {
        saveLog([]); el("logMsg").textContent = t().erased; renderLog();
      }
    });
    el("quizNext").addEventListener("click", function () { if (quizIdx < C.QUIZ.length) quizIdx++; renderQuiz(); });
    el("quizRestart").addEventListener("click", function () { quizIdx = 0; quizScore = 0; renderQuiz(); });
  }

  el("logDate").value = new Date().toISOString().slice(0, 10);
  wire(); renderStatic(); renderTabs("guide");
})();

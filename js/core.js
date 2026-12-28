/* Kenaf BD — pure logic + data. Loadable in browser (window.KenafCore) and Node.
   Facts web-verified 2026-12-28; sources labelled per fact. Disagreements are
   shown apart, never merged. No live prices, no spray doses, no medical claims. */
(function (global) {
  "use strict";

  var FACTS = [
    { id: "what", en: { t: "What kenaf is", b: "Kenaf (Hibiscus cannabinus L., family Malvaceae) is a warm-season annual bast-fibre crop, closely related to cotton and white jute. The stem gives two products: outer bast fibre (about one-third of the plant) and inner core fibre (about two-thirds).", s: "Islam 2019 review of kenaf R&D in Bangladesh; PROSEA fibre-plants entry" },
      bn: { t: "কেনাফ কী", b: "কেনাফ (Hibiscus cannabinus L., Malvaceae পরিবার) একটি উষ্ণ-মৌসুমের বার্ষিক বাকল-আঁশ ফসল, তুলা ও সাদা পাটের ঘনিষ্ঠ আত্মীয়। কাণ্ড থেকে দুটি পণ্য পাওয়া যায়: বাইরের বাকল-আঁশ (গাছের প্রায় এক-তৃতীয়াংশ) ও ভেতরের মজ্জা-আঁশ (প্রায় দুই-তৃতীয়াংশ)।", s: "Islam 2019, বাংলাদেশে কেনাফ গবেষণা পর্যালোচনা; PROSEA আঁশ-উদ্ভিদ অধ্যায়" } },
    { id: "area", en: { t: "Area & production — figures kept apart", b: "Recent secondary reporting puts kenaf at about 0.04 million hectares producing 0.08–0.09 million tonnes of fibre a year. An older official series is much smaller: 19,595 ha and 1.5 lakh bales in 2010-11 (DAE). These are different years and methods — shown apart, not averaged.", s: "Islam 2019 (secondary data); Asian J. Biology 2025 citing BJRI/FAO 2023; DAE 2011 via Nasreen et al. 2014" },
      bn: { t: "আয়তন ও উৎপাদন — সংখ্যা আলাদা রাখা", b: "সাম্প্রতিক মাধ্যমিক প্রতিবেদনে কেনাফ প্রায় ০.০৪ মিলিয়ন হেক্টরে বছরে ০.০৮–০.০৯ মিলিয়ন টন আঁশ। পুরনো সরকারি ধারা অনেক ছোট: ২০১০-১১ সালে ১৯,৫৯৫ হেক্টর ও ১.৫ লক্ষ বেল (DAE)। এগুলো ভিন্ন বছর ও পদ্ধতি — গড় না করে আলাদা দেখানো হয়েছে।", s: "Islam 2019 (মাধ্যমিক তথ্য); Asian J. Biology 2025, BJRI/FAO 2023 উদ্ধৃত; DAE 2011, Nasreen et al. 2014 মাধ্যমে" } },
    { id: "where", en: { t: "Where it grows in Bangladesh", b: "Reported kenaf areas include Brahmanbaria, Bhairab, Netrokona, large parts of Kishoreganj, Lakshmipur, Noakhali, Shariatpur and Madaripur, with sporadic areas in Tangail, Mymensingh and Jamalpur — often on marginal land.", s: "Islam 2019; Asian J. Biology 2025" },
      bn: { t: "বাংলাদেশে কোথায় হয়", b: "কেনাফের reported এলাকা: ব্রাহ্মণবাড়িয়া, ভৈরব, নেত্রকোণা, কিশোরগঞ্জের বড় অংশ, লক্ষ্মীপুর, নোয়াখালী, শরীয়তপুর ও মাদারীপুর; টাঙ্গাইল, ময়মনসিংহ ও জামালপুরে বিক্ষিপ্ত — প্রায়ই প্রান্তিক জমিতে।", s: "Islam 2019; Asian J. Biology 2025" } },
    { id: "varieties", en: { t: "BJRI varieties", b: "The Bangladesh Jute Research Institute (BJRI) released HC-2 (Joly kenaf) in 1977 and HC-95 in 1995; BJRI Kenaf-3 (Bot Kenaf) and BJRI Kenaf-4 (KE-3) are the newer recommended varieties used in recent trials.", s: "Islam 2019; Innovations in Agriculture 2020; Asian J. Biology 2025" },
      bn: { t: "BJRI জাত", b: "বাংলাদেশ পাট গবেষণা ইনস্টিটিউট (BJRI) ১৯৭৭ সালে HC-2 (জলি কেনাফ) ও ১৯৯৫ সালে HC-95 ছাড়ে; BJRI কেনাফ-৩ (বট কেনাফ) ও BJRI কেনাফ-৪ (KE-3) সাম্প্রতিক পরীক্ষায় ব্যবহৃত নতুন সুপারিশকৃত জাত।", s: "Islam 2019; Innovations in Agriculture 2020; Asian J. Biology 2025" } },
    { id: "sowing", en: { t: "Sowing time matters", b: "In 2024 BJRI regional-station trials, late-March sowing (25–29 March) beat mid-April sowing: HC-95 gave 3.60 t/ha fibre at Kishoreganj and 3.70 t/ha at Rangpur from the early sowing. Seedling-stage standing water severely inhibits growth.", s: "Asian J. Biology 21(11), 2025 (2024 trials); Univ. of Wisconsin kenaf bulletin via PROSEA summary" },
      bn: { t: "বপনের সময় গুরুত্বপূর্ণ", b: "২০২৪ সালের BJRI আঞ্চলিক-স্টেশন পরীক্ষায় মার্চের শেষের বপন (২৫–২৯ মার্চ) এপ্রিলের মাঝামাঝির চেয়ে ভালো: আগাম বপনে HC-95 কিশোরগঞ্জে ৩.৬০ টন/হেক্টর ও রংপুরে ৩.৭০ টন/হেক্টর আঁশ দিয়েছে। চারা অবস্থায় জমে থাকা পানি বৃদ্ধি মারাত্মকভাবে বাধা দেয়।", s: "Asian J. Biology 21(11), 2025 (২০২৪ পরীক্ষা); Wisconsin বিশ্ববিদ্যালয় কেনাফ বুলেটিন, PROSEA সারসংক্ষেপ মাধ্যমে" } },
    { id: "seedrate", en: { t: "Seed rate", b: "A Bangladesh Agricultural University trial (2011) found 15 kg/ha the promising seed rate: HC-2 at 15 kg/ha gave the highest fibre yield in that trial, 7.21 t/ha. PROSEA reports 15–25 kg/ha broadcast, thinned to about 400,000 plants/ha — a different system, shown apart.", s: "Nasreen, Salim & Paul 2014 (BAU, Apr–Sep 2011); PROSEA" },
      bn: { t: "বীজের হার", b: "বাংলাদেশ কৃষি বিশ্ববিদ্যালয়ের পরীক্ষায় (২০১১) ১৫ কেজি/হেক্টর আশাব্যঞ্জক হার: ১৫ কেজি/হেক্টরে HC-2 ওই পরীক্ষার সর্বোচ্চ আঁশ দিয়েছে, ৭.২১ টন/হেক্টর। PROSEA জানায় ছিটিয়ে ১৫–২৫ কেজি/হেক্টর, পাতলা করে প্রায় ৪,০০,০০০ গাছ/হেক্টর — ভিন্ন পদ্ধতি, আলাদা দেখানো।", s: "Nasreen, Salim & Paul 2014 (BAU, এপ্রিল–সেপ্টেম্বর ২০১১); PROSEA" } },
    { id: "retting", en: { t: "Harvest & retting", b: "Cut at about 50% flowering for fibre quality, then ret bundles in clear water above 30 °C for about 10–15 days (PROSEA). Bast fibre is 21–36% of dry stem weight. Under-retting leaves stiff bundles; over-retting weakens the fibre.", s: "PROSEA fibre-plants entry (Ahmad & van der Vossen)" },
      bn: { t: "কাটা ও পচানো (রেটিং)", b: "আঁশের মানের জন্য প্রায় ৫০% ফুল ফোটার সময় কাটুন, তারপর পরিষ্কার পানিতে ৩০ °C-এর উপরে প্রায় ১০–১৫ দিন বান্ডল পচান (PROSEA)। বাকল-আঁশ শুকনো কাণ্ডের ওজনের ২১–৩৬%। কম পচালে বান্ডল শক্ত থাকে; বেশি পচালে আঁশ দুর্বল হয়।", s: "PROSEA আঁশ-উদ্ভিদ অধ্যায় (Ahmad ও van der Vossen)" } },
    { id: "uses", en: { t: "Uses beyond rope", b: "Kenaf bast goes into pulp and paper, cordage, geotextiles, packaging and fibre composites; the woody core is used for boards and absorbents. That dual bast-plus-core value is why it is promoted as a jute companion, not only a jute substitute.", s: "Islam 2019; PROSEA; Asian J. Biology 2025" },
      bn: { t: "দড়ির বাইরে ব্যবহার", b: "কেনাফের বাকল-আঁশ যায় মণ্ড ও কাগজ, দড়ি, জিওটেক্সটাইল, প্যাকেজিং ও আঁশ-কম্পোজিটে; কাঠের মজ্জা ব্যবহৃত হয় বোর্ড ও শোষকে। এই দ্বৈত বাকল+মজ্জা মূল্যের জন্যই এটি শুধু পাটের বিকল্প নয়, পাটের সঙ্গী হিসেবে প্রচারিত।", s: "Islam 2019; PROSEA; Asian J. Biology 2025" } }
  ];

  var VARIETIES = [
    { id: "hc2", cat: "bjri", en: { n: "HC-2 (Joly kenaf)", d: "Released 1977. Green-pigmented stem, simple cordate leaves. Highest fibre yield in the BAU 2011 trial (6.55 t/ha across seed rates; 7.21 t/ha at 15 kg/ha seed).", s: "Islam 2019; Nasreen et al. 2014" }, bn: { n: "HC-2 (জলি কেনাফ)", d: "১৯৭৭ সালে ছাড়া। সবুজ রঙের কাণ্ড, সরল হৃদয়াকার পাতা। BAU ২০১১ পরীক্ষায় সর্বোচ্চ আঁশ (সব বীজ-হারে ৬.৫৫ টন/হেক্টর; ১৫ কেজি/হেক্টরে ৭.২১ টন/হেক্টর)।", s: "Islam 2019; Nasreen et al. 2014" } },
    { id: "hc95", cat: "bjri", en: { n: "HC-95", d: "Released 1995. Best performer in the 2024 BJRI regional trials from late-March sowing: 3.60 t/ha fibre at Kishoreganj, 3.70 t/ha at Rangpur.", s: "Innovations in Agriculture 2020; Asian J. Biology 2025" }, bn: { n: "HC-95", d: "১৯৯৫ সালে ছাড়া। মার্চের শেষে বপনে ২০২৪ BJRI আঞ্চলিক পরীক্ষায় সেরা: কিশোরগঞ্জে ৩.৬০ টন/হেক্টর, রংপুরে ৩.৭০ টন/হেক্টর আঁশ।", s: "Innovations in Agriculture 2020; Asian J. Biology 2025" } },
    { id: "kenaf3", cat: "bjri", en: { n: "BJRI Kenaf-3 (Bot Kenaf)", d: "Newer BJRI recommended variety, included in the 2024 sowing-time trials at Kishoreganj and Rangpur alongside HC-95 and Kenaf-4.", s: "Asian J. Biology 2025" }, bn: { n: "BJRI কেনাফ-৩ (বট কেনাফ)", d: "নতুন BJRI সুপারিশকৃত জাত; কিশোরগঞ্জ ও রংপুরে ২০২৪ বপন-সময় পরীক্ষায় HC-95 ও কেনাফ-৪-এর পাশাপাশি ছিল।", s: "Asian J. Biology 2025" } },
    { id: "kenaf4", cat: "bjri", en: { n: "BJRI Kenaf-4 (KE-3)", d: "Newer BJRI recommended variety; in the 2024 trials it trailed HC-95 on fibre yield at both stations in the reported comparisons.", s: "Asian J. Biology 2025" }, bn: { n: "BJRI কেনাফ-৪ (KE-3)", d: "নতুন BJRI সুপারিশকৃত জাত; ২০২৪ পরীক্ষার reported তুলনায় দুই স্টেশনেই আঁশে HC-95-এর পেছনে ছিল।", s: "Asian J. Biology 2025" } },
    { id: "hc3", cat: "trial", en: { n: "HC-3 (trial line)", d: "Tested at BAU in 2011 but lowest of the three lines there: 4.99 t/ha fibre across seed rates. Listed as a trial line, not a current recommendation.", s: "Nasreen et al. 2014" }, bn: { n: "HC-3 (পরীক্ষামূলক লাইন)", d: "২০১১ সালে BAU-তে পরীক্ষিত, কিন্তু সেখানে তিন লাইনের মধ্যে সর্বনিম্ন: সব বীজ-হারে ৪.৯৯ টন/হেক্টর আঁশ। বর্তমান সুপারিশ নয়, পরীক্ষামূলক লাইন হিসেবে তালিকাভুক্ত।", s: "Nasreen et al. 2014" } },
    { id: "mesta", cat: "contrast", en: { n: "Mesta — not kenaf", d: "Mesta (Hibiscus sabdariffa) is a different Hibiscus fibre crop, often named beside kenaf in BJRI work. Do not mix its seed or yield figures with kenaf's.", s: "BJRI variety counts via Innovations in Agriculture 2020" }, bn: { n: "মেস্তা — কেনাফ নয়", d: "মেস্তা (Hibiscus sabdariffa) আলাদা Hibiscus আঁশ ফসল, BJRI কাজে প্রায়ই কেনাফের পাশে নাম আসে। এর বীজ বা ফলনের সংখ্যা কেনাফের সঙ্গে মেশাবেন না।", s: "BJRI জাত-সংখ্যা, Innovations in Agriculture 2020 মাধ্যমে" } },
    { id: "jute", cat: "contrast", en: { n: "White jute — the neighbour", d: "White jute (Corchorus capsularis) is the established bast fibre kenaf complements. Kenaf tolerates more marginal land in reported Bangladeshi practice; jute keeps the larger market and infrastructure.", s: "Islam 2019; Asian J. Biology 2025" }, bn: { n: "সাদা পাট — প্রতিবেশী", d: "সাদা পাট (Corchorus capsularis) প্রতিষ্ঠিত বাকল-আঁশ, কেনাফ তার পরিপূরক। বাংলাদেশের reported চর্চায় কেনাফ বেশি প্রান্তিক জমি সহ্য করে; বড় বাজার ও অবকাঠামো পাটেরই।", s: "Islam 2019; Asian J. Biology 2025" } }
  ];

  var GROW = [
    { id: "land", en: { t: "Land & drainage", b: "Choose land that drains: standing water at the seedling stage severely inhibits growth, even though the mature crop likes warm, moist conditions. Marginal land is used in reported Bangladeshi practice.", s: "Univ. of Wisconsin bulletin; Asian J. Biology 2025" }, bn: { t: "জমি ও নিষ্কাশন", b: "পানি নিষ্কাশন হয় এমন জমি বাছুন: চারা অবস্থায় জমে থাকা পানি বৃদ্ধি মারাত্মকভাবে বাধা দেয়, যদিও পরিণত ফসল উষ্ণ, আর্দ্র অবস্থা পছন্দ করে। বাংলাদেশের reported চর্চায় প্রান্তিক জমি ব্যবহৃত হয়।", s: "Wisconsin বিশ্ববিদ্যালয় বুলেটিন; Asian J. Biology 2025" } },
    { id: "sow", en: { t: "Sow late March (BD trials)", b: "2024 BJRI trials: 25–29 March sowing beat mid-April at both Kishoreganj and Rangpur. Early planting into cold soil gives poor emergence; late planting cuts yield potential.", s: "Asian J. Biology 2025; Univ. of Wisconsin bulletin" }, bn: { t: "মার্চের শেষে বপন (BD পরীক্ষা)", b: "২০২৪ BJRI পরীক্ষা: ২৫–২৯ মার্চের বপন কিশোরগঞ্জ ও রংপুর দুই জায়গাতেই এপ্রিলের মাঝামাঝিকে হারিয়েছে। ঠান্ডা মাটিতে আগাম বপনে অঙ্কুরোদগম খারাপ; দেরি বপনে ফলনের সম্ভাবনা কমে।", s: "Asian J. Biology 2025; Wisconsin বিশ্ববিদ্যালয় বুলেটিন" } },
    { id: "stand", en: { t: "Stand & thinning", b: "PROSEA: broadcast 15–25 kg/ha, thin to about 400,000 plants/ha, rows 20–30 cm. BAU trial optimum was 15 kg/ha. Dense stands grow taller, thinner stems — good for fibre, but too dense lodges.", s: "PROSEA; Nasreen et al. 2014" }, bn: { t: "ঘনত্ব ও পাতলা করা", b: "PROSEA: ছিটিয়ে ১৫–২৫ কেজি/হেক্টর, পাতলা করে প্রায় ৪,০০,০০০ গাছ/হেক্টর, সারি ২০–৩০ সেমি। BAU পরীক্ষার সর্বোত্তম ছিল ১৫ কেজি/হেক্টর। ঘন ফসলে লম্বা, সরু কাণ্ড — আঁশের জন্য ভালো, কিন্তু অতিরিক্ত ঘন হলে হেলে পড়ে।", s: "PROSEA; Nasreen et al. 2014" } },
    { id: "cut", en: { t: "Cut at ~50% flowering", b: "Cutting at about 50% flowering balances fibre quality and yield. Later cutting adds biomass but coarser fibre; seed production needs the crop left to mature instead.", s: "PROSEA" }, bn: { t: "প্রায় ৫০% ফুলে কাটুন", b: "প্রায় ৫০% ফুল ফোটার সময় কাটলে আঁশের মান ও ফলনের ভারসাম্য থাকে। দেরিতে কাটলে জৈবভর বাড়ে কিন্তু আঁশ মোটা হয়; বীজ উৎপাদনে ফসল পাকতে দিতে হয়।", s: "PROSEA" } },
    { id: "ret", en: { t: "Ret 10–15 days, clear warm water", b: "Ret bundles in clear water above 30 °C for about 10–15 days, then strip, wash and sun-dry the bast. Check daily near the end: over-retting weakens fibre, under-retting leaves it stiff.", s: "PROSEA" }, bn: { t: "১০–১৫ দিন পচান, পরিষ্কার গরম পানি", b: "পরিষ্কার পানিতে ৩০ °C-এর উপরে প্রায় ১০–১৫ দিন বান্ডল পচান, তারপর বাকল ছাড়িয়ে ধুয়ে রোদে শুকান। শেষের দিকে প্রতিদিন দেখুন: বেশি পচালে আঁশ দুর্বল, কম পচালে শক্ত থাকে।", s: "PROSEA" } },
    { id: "problems", en: { t: "Problems to watch (no doses here)", b: "Waterlogging at seedling stage, lodging in over-dense stands, and retting mistakes are the documented failure points. This guide gives no pesticide doses — follow BJRI/DAE local advice for pest and disease control.", s: "Univ. of Wisconsin bulletin; PROSEA; editorial policy" }, bn: { t: "নজর রাখার সমস্যা (এখানে মাত্রা নেই)", b: "চারা অবস্থায় জলাবদ্ধতা, অতিরিক্ত ঘন ফসলে হেলে পড়া, আর পচানোর ভুল — এগুলোই নথিভুক্ত ব্যর্থতার জায়গা। এই গাইডে কীটনাশকের মাত্রা নেই — পোকা ও রোগ নিয়ন্ত্রণে BJRI/DAE স্থানীয় পরামর্শ অনুসরণ করুন।", s: "Wisconsin বিশ্ববিদ্যালয় বুলেটিন; PROSEA; সম্পাদকীয় নীতি" } }
  ];

  /* Yield bands kept apart by source. t/ha dry fibre. */
  var BANDS = {
    national: { low: 2.0, high: 2.25, en: "National implied (0.08–0.09 Mt ÷ 0.04 Mha, secondary reporting)", bn: "জাতীয় অন্তর্নিহিত (০.০৮–০.০৯ Mt ÷ ০.০৪ Mha, মাধ্যমিক প্রতিবেদন)" },
    trial2024: { low: 3.6, high: 3.7, en: "BJRI 2024 trial, HC-95 early sowing (Kishoreganj–Rangpur)", bn: "BJRI ২০২৪ পরীক্ষা, HC-95 আগাম বপন (কিশোরগঞ্জ–রংপুর)" },
    bau2011: { low: 4.99, high: 7.21, en: "BAU 2011 trial range (HC-3 low – HC-2 @15 kg/ha high)", bn: "BAU ২০১১ পরীক্ষার পরিসর (HC-3 সর্বনিম্ন – HC-2 @১৫ কেজি/হেক্টর সর্বোচ্চ)" }
  };

  var UNITS = { hectare: 1, decimal: 1 / 247.105, bigha: 33 / 247.105, acre: 0.404686 };
  function areaToHa(v, unit) { return v * (UNITS[unit] || NaN); }
  function num(x) { return typeof x === "number" && isFinite(x); }

  function planField(o) {
    o = o || {};
    if (!num(o.area) || o.area <= 0) return { ok: false, err: "area" };
    if (!UNITS[o.unit]) return { ok: false, err: "unit" };
    if (!BANDS[o.band]) return { ok: false, err: "band" };
    if (!num(o.seedRate) || o.seedRate <= 0 || o.seedRate > 60) return { ok: false, err: "seedRate" };
    if (!num(o.price) || o.price < 0) return { ok: false, err: "price" };
    var ha = areaToHa(o.area, o.unit), b = BANDS[o.band];
    var fibreLow = ha * b.low * 1000, fibreHigh = ha * b.high * 1000;
    return { ok: true, ha: ha, seedKg: ha * o.seedRate,
      fibreLowKg: fibreLow, fibreHighKg: fibreHigh,
      /* bast is 21-36% of dry stem: implied dry stem range, labelled estimate */
      stemLowKg: fibreLow / 0.36, stemHighKg: fibreHigh / 0.21,
      valueLow: fibreLow * o.price, valueHigh: fibreHigh * o.price };
  }

  function plantPopulation(rowCm, plantCm) {
    if (!num(rowCm) || !num(plantCm) || rowCm <= 0 || plantCm <= 0 || rowCm > 500 || plantCm > 500) return { ok: false, err: "spacing" };
    return { ok: true, perHa: 100000000 / (rowCm * plantCm) };
  }

  function rettingPlan(o) {
    o = o || {};
    if (!num(o.bundles) || o.bundles <= 0 || o.bundles > 100000) return { ok: false, err: "bundles" };
    if (!num(o.tempC) || o.tempC < 0 || o.tempC > 60) return { ok: false, err: "temp" };
    var warm = o.tempC > 30;
    return { ok: true, bundles: o.bundles, warm: warm, daysLow: 10, daysHigh: 15,
      note: warm ? "in-range" : "cold" };
  }

  var QUIZ = [
    { en: { q: "Kenaf's scientific name?", o: ["Hibiscus cannabinus", "Corchorus capsularis", "Gossypium hirsutum", "Hibiscus sabdariffa"], a: 0 }, bn: { q: "কেনাফের বৈজ্ঞানিক নাম?", o: ["Hibiscus cannabinus", "Corchorus capsularis", "Gossypium hirsutum", "Hibiscus sabdariffa"], a: 0 } },
    { en: { q: "Which BJRI kenaf variety was released in 1977?", o: ["HC-95", "HC-2 (Joly)", "BJRI Kenaf-4", "HC-3"], a: 1 }, bn: { q: "কোন BJRI কেনাফ জাত ১৯৭৭ সালে ছাড়া?", o: ["HC-95", "HC-2 (জলি)", "BJRI কেনাফ-৪", "HC-3"], a: 1 } },
    { en: { q: "In the 2024 BJRI trials, which sowing won?", o: ["Mid-April", "Late March", "June", "October"], a: 1 }, bn: { q: "২০২৪ BJRI পরীক্ষায় কোন বপন জিতেছে?", o: ["এপ্রিলের মাঝামাঝি", "মার্চের শেষ", "জুন", "অক্টোবর"], a: 1 } },
    { en: { q: "BAU trial's promising seed rate?", o: ["5 kg/ha", "10 kg/ha", "15 kg/ha", "40 kg/ha"], a: 2 }, bn: { q: "BAU পরীক্ষার আশাব্যঞ্জক বীজের হার?", o: ["৫ কেজি/হেক্টর", "১০ কেজি/হেক্টর", "১৫ কেজি/হেক্টর", "৪০ কেজি/হেক্টর"], a: 2 } },
    { en: { q: "Cut for fibre quality at about…", o: ["10% flowering", "50% flowering", "Full seed maturity", "Leaf fall"], a: 1 }, bn: { q: "আঁশের মানের জন্য কাটুন প্রায়…", o: ["১০% ফুলে", "৫০% ফুলে", "বীজ পুরো পাকলে", "পাতা ঝরলে"], a: 1 } },
    { en: { q: "PROSEA retting guidance?", o: ["2–3 days, cold water", "10–15 days, clear water above 30 °C", "30 days, muddy water", "No retting needed"], a: 1 }, bn: { q: "PROSEA-এর পচানোর নির্দেশনা?", o: ["২–৩ দিন, ঠান্ডা পানি", "১০–১৫ দিন, ৩০ °C-এর উপরে পরিষ্কার পানি", "৩০ দিন, কাদা পানি", "পচানো লাগে না"], a: 1 } },
    { en: { q: "Bast fibre share of dry stem weight (PROSEA)?", o: ["5–7%", "21–36%", "60–70%", "90%"], a: 1 }, bn: { q: "শুকনো কাণ্ডের ওজনে বাকল-আঁশের ভাগ (PROSEA)?", o: ["৫–৭%", "২১–৩৬%", "৬০–৭০%", "৯০%"], a: 1 } },
    { en: { q: "Mesta is…", o: ["Another name for kenaf", "A different Hibiscus fibre crop", "A jute variety", "A cotton variety"], a: 1 }, bn: { q: "মেস্তা হলো…", o: ["কেনাফের আরেক নাম", "আলাদা Hibiscus আঁশ ফসল", "পাটের জাত", "তুলার জাত"], a: 1 } }
  ];

  var LOG_KINDS = ["sowing", "weeding", "cutting", "retting", "fibre", "sale", "other"];
  function validateLog(e) {
    if (!e || typeof e !== "object") return { ok: false, err: "entry" };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || "")) return { ok: false, err: "date" };
    var d = new Date(e.date + "T00:00:00Z");
    if (isNaN(d) || d.toISOString().slice(0, 10) !== e.date) return { ok: false, err: "date" };
    if (LOG_KINDS.indexOf(e.kind) < 0) return { ok: false, err: "kind" };
    if (!num(e.kg) || e.kg < 0 || e.kg > 1000000) return { ok: false, err: "kg" };
    if (typeof e.note !== "string" || e.note.length > 200) return { ok: false, err: "note" };
    return { ok: true, entry: { date: e.date, kind: e.kind, kg: e.kg, note: e.note } };
  }
  function logTotals(entries) {
    var t = { count: 0, fibreKg: 0, saleKg: 0 };
    (entries || []).forEach(function (e) { t.count++; if (e.kind === "fibre") t.fibreKg += e.kg; if (e.kind === "sale") t.saleKg += e.kg; });
    return t;
  }
  function parseImport(text) {
    var data;
    try { data = JSON.parse(text); } catch (e) { return { ok: false, err: "json" }; }
    if (!Array.isArray(data) || data.length > 5000) return { ok: false, err: "shape" };
    var out = [];
    for (var i = 0; i < data.length; i++) { var v = validateLog(data[i]); if (!v.ok) return { ok: false, err: "entry" + i }; out.push(v.entry); }
    return { ok: true, entries: out };
  }

  var api = { FACTS: FACTS, VARIETIES: VARIETIES, GROW: GROW, BANDS: BANDS, UNITS: UNITS,
    QUIZ: QUIZ, LOG_KINDS: LOG_KINDS, areaToHa: areaToHa, planField: planField,
    plantPopulation: plantPopulation, rettingPlan: rettingPlan,
    validateLog: validateLog, logTotals: logTotals, parseImport: parseImport };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KenafCore = api;
})(typeof window !== "undefined" ? window : globalThis);

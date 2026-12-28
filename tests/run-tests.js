/* Kenaf BD unit tests — node tests/run-tests.js */
const C = require("../js/core.js");
let pass = 0, fail = 0;
function check(name, ok) { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", name); }
function near(a, b, eps) { return Math.abs(a - b) <= (eps || 0.01); }

// data integrity
check("8 facts", C.FACTS.length === 8);
check("7 varieties", C.VARIETIES.length === 7);
check("6 grow cards", C.GROW.length === 6);
check("8 quiz", C.QUIZ.length === 8);
check("facts bilingual+sourced", C.FACTS.every(f => f.en.t && f.en.b && f.en.s && f.bn.t && f.bn.b && f.bn.s));
check("varieties bilingual+sourced", C.VARIETIES.every(v => v.en.n && v.en.d && v.en.s && v.bn.n && v.bn.d && v.bn.s));
check("grow bilingual+sourced", C.GROW.every(g => g.en.t && g.en.b && g.en.s && g.bn.t && g.bn.b && g.bn.s));
check("quiz answers in range", C.QUIZ.every(q => q.en.a >= 0 && q.en.a < 4 && q.bn.a === q.en.a && q.en.o.length === 4 && q.bn.o.length === 4));
check("HC-2 present", C.VARIETIES.some(v => v.id === "hc2"));
check("mesta contrast present", C.VARIETIES.some(v => v.id === "mesta" && v.cat === "contrast"));
check("bands kept apart", C.BANDS.national.high < C.BANDS.trial2024.low && C.BANDS.trial2024.high < C.BANDS.bau2011.high);

// area
check("hectare identity", C.areaToHa(2.5, "hectare") === 2.5);
check("247.105 decimal = 1 ha", near(C.areaToHa(247.105, "decimal"), 1, 1e-9));
check("bigha = 33 decimal", near(C.areaToHa(1, "bigha"), C.areaToHa(33, "decimal"), 1e-12));
check("acre", near(C.areaToHa(1, "acre"), 0.404686, 1e-9));

// planner: 1 ha, trial2024 band, 15 kg/ha, Tk60/kg
let r = C.planField({ area: 1, unit: "hectare", band: "trial2024", seedRate: 15, price: 60 });
check("plan ok", r.ok);
check("seed 15 kg", near(r.seedKg, 15));
check("fibre 3600-3700", near(r.fibreLowKg, 3600) && near(r.fibreHighKg, 3700));
check("stem estimate bounds", near(r.stemLowKg, 3600 / 0.36) && near(r.stemHighKg, 3700 / 0.21, 0.1));
check("value", near(r.valueLow, 216000) && near(r.valueHigh, 222000));
// 33 decimal national band
r = C.planField({ area: 33, unit: "decimal", band: "national", seedRate: 15, price: 0 });
check("bigha fibre low", near(r.fibreLowKg, (33 / 247.105) * 2000, 0.1));
check("zero price ok", r.ok && r.valueLow === 0);
// validation
check("area 0 rejected", !C.planField({ area: 0, unit: "decimal", band: "national", seedRate: 15, price: 1 }).ok);
check("negative area rejected", !C.planField({ area: -5, unit: "decimal", band: "national", seedRate: 15, price: 1 }).ok);
check("bad band rejected", !C.planField({ area: 1, unit: "hectare", band: "x", seedRate: 15, price: 1 }).ok);
check("bad unit rejected", !C.planField({ area: 1, unit: "kantha", band: "national", seedRate: 15, price: 1 }).ok);
check("seed 0 rejected", !C.planField({ area: 1, unit: "hectare", band: "national", seedRate: 0, price: 1 }).ok);
check("seed 61 rejected", !C.planField({ area: 1, unit: "hectare", band: "national", seedRate: 61, price: 1 }).ok);
check("negative price rejected", !C.planField({ area: 1, unit: "hectare", band: "national", seedRate: 15, price: -1 }).ok);
check("NaN area rejected", !C.planField({ area: NaN, unit: "hectare", band: "national", seedRate: 15, price: 1 }).ok);

// population: 25x10 cm = 400,000/ha (PROSEA guide)
r = C.plantPopulation(25, 10);
check("25x10 = 400k", r.ok && near(r.perHa, 400000, 1));
check("50x20 = 100k", near(C.plantPopulation(50, 20).perHa, 100000, 1));
check("spacing 0 rejected", !C.plantPopulation(0, 10).ok);
check("spacing huge rejected", !C.plantPopulation(501, 10).ok);

// retting
r = C.rettingPlan({ bundles: 100, tempC: 32 });
check("warm retting in range", r.ok && r.warm && r.daysLow === 10 && r.daysHigh === 15);
r = C.rettingPlan({ bundles: 100, tempC: 30 });
check("30C exactly is cold side", r.ok && !r.warm);
check("bundles 0 rejected", !C.rettingPlan({ bundles: 0, tempC: 32 }).ok);
check("temp 61 rejected", !C.rettingPlan({ bundles: 1, tempC: 61 }).ok);

// log
check("valid log", C.validateLog({ date: "2026-03-28", kind: "sowing", kg: 0, note: "HC-95" }).ok);
check("fake date rejected", !C.validateLog({ date: "2026-02-30", kind: "sowing", kg: 0, note: "" }).ok);
check("bad kind rejected", !C.validateLog({ date: "2026-03-28", kind: "spray", kg: 0, note: "" }).ok);
check("negative kg rejected", !C.validateLog({ date: "2026-03-28", kind: "fibre", kg: -1, note: "" }).ok);
check("long note rejected", !C.validateLog({ date: "2026-03-28", kind: "fibre", kg: 1, note: "x".repeat(201) }).ok);
const totals = C.logTotals([
  { date: "2026-08-01", kind: "fibre", kg: 120, note: "" },
  { date: "2026-08-05", kind: "sale", kg: 100, note: "" },
  { date: "2026-03-28", kind: "sowing", kg: 0, note: "" }]);
check("totals", totals.count === 3 && totals.fibreKg === 120 && totals.saleKg === 100);
check("import ok", C.parseImport(JSON.stringify([{ date: "2026-03-28", kind: "sowing", kg: 0, note: "কেনাফ" }])).ok);
check("import bad json", !C.parseImport("{nope").ok);
check("import bad entry", !C.parseImport(JSON.stringify([{ date: "x", kind: "sowing", kg: 0, note: "" }])).ok);
check("import non-array", !C.parseImport("{}").ok);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

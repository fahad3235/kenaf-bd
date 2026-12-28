import { spawn } from "node:child_process"; import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const shell = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright")).find((d) => d.startsWith("chromium_headless_shell"));
const bin = path.join(os.homedir(), ".cache/ms-playwright", shell, "chrome-linux", "headless_shell");
const url = "file://" + path.resolve("index.html"); let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", n); };
for (const width of [1280, 390]) {
  const port = width === 1280 ? 9995 : 9996;
  const chrome = spawn(bin, ["--headless", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
  try {
    let targets; for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await new Promise((r) => setTimeout(r, 200)); } }
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl); await new Promise((r) => ws.onopen = r);
    let id = 0; const pending = new Map(), errors = [], net = [];
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
      if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
      if (m.method === "Network.requestWillBeSent" && /^https?:/.test(m.params.request.url)) net.push(m.params.request.url); };
    const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await send("Page.navigate", { url }); await new Promise((r) => setTimeout(r, 700));
    const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); return r.result?.result?.value; };
    await ev(`localStorage.clear();location.reload()`); await new Promise((r) => setTimeout(r, 500));
    check(`${width} title`, await ev(`document.title.includes("Kenaf BD")`));
    check(`${width} 6 tabs`, await ev(`document.querySelectorAll("#tabs button").length===6`));
    check(`${width} bangla visible`, await ev(`document.body.textContent.includes("কেনাফ")`));
    check(`${width} 8 fact cards`, await ev(`document.querySelectorAll("#facts .card").length===8`));
    check(`${width} figures kept apart`, await ev(`document.getElementById("facts").textContent.includes("19,595")&&document.getElementById("facts").textContent.includes("shown apart")`));
    check(`${width} no overflow`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    await ev(`document.querySelector('[data-tab="varieties"]').click()`);
    check(`${width} varieties 7 cards`, await ev(`document.querySelectorAll("#varieties .card").length===7`));
    await ev(`document.getElementById("varCat").value="bjri";document.getElementById("varCat").dispatchEvent(new Event("change"))`);
    check(`${width} bjri filter 4`, await ev(`document.querySelectorAll("#varieties .card").length===4`));
    await ev(`document.getElementById("varCat").value="all";document.getElementById("varCat").dispatchEvent(new Event("change"));document.getElementById("varSearch").value="zzzz";document.getElementById("varSearch").dispatchEvent(new Event("input"))`);
    check(`${width} varieties empty state`, await ev(`document.querySelectorAll("#varieties .card").length===0&&!document.getElementById("varEmpty").hidden`));
    await ev(`document.querySelector('[data-tab="grow"]').click()`);
    check(`${width} grow 6 cards`, await ev(`document.querySelectorAll("#grow .card").length===6`));
    await ev(`document.querySelector('[data-tab="tools"]').click();document.getElementById("area").value="1";document.getElementById("unit").value="hectare";document.getElementById("band").value="trial2024";document.getElementById("seedRate").value="15";document.getElementById("price").value="60";document.getElementById("planForm").requestSubmit()`);
    check(`${width} plan fibre 3,600`, await ev(`document.getElementById("planOut").textContent.includes("3,600")`));
    check(`${width} plan value 216,000`, await ev(`document.getElementById("planOut").textContent.includes("216,000")`));
    await ev(`document.getElementById("area").value="-1";document.getElementById("planForm").requestSubmit()`);
    check(`${width} plan invalid`, await ev(`document.getElementById("planErr").textContent.length>0`));
    await ev(`document.getElementById("rowCm").value="25";document.getElementById("plantCm").value="10";document.getElementById("popForm").requestSubmit()`);
    check(`${width} population 400,000`, await ev(`document.getElementById("popOut").textContent.includes("400,000")`));
    await ev(`document.getElementById("bundles").value="100";document.getElementById("temp").value="32";document.getElementById("retForm").requestSubmit()`);
    check(`${width} retting warm`, await ev(`document.getElementById("retOut").textContent.includes("10–15")`));
    await ev(`document.getElementById("temp").value="28";document.getElementById("retForm").requestSubmit()`);
    check(`${width} retting cold warning`, await ev(`document.getElementById("retOut").textContent.includes("colder")`));
    await ev(`document.querySelector('[data-tab="log"]').click()`);
    check(`${width} log empty`, await ev(`document.body.textContent.includes("No entries yet")`));
    await ev(`document.getElementById("logDate").value="2026-03-28";document.getElementById("logKind").value="sowing";document.getElementById("logKg").value="0";document.getElementById("logNote").value="HC-95";document.getElementById("logForm").requestSubmit()`);
    check(`${width} log persisted`, await ev(`JSON.parse(localStorage.getItem("kenaf-log-v1")).length===1`));
    await ev(`document.getElementById("logKg").value="-5";document.getElementById("logForm").requestSubmit()`);
    check(`${width} log invalid rejected`, await ev(`JSON.parse(localStorage.getItem("kenaf-log-v1")).length===1&&document.getElementById("logErr").textContent.length>0`));
    await ev(`document.querySelector('[data-tab="quiz"]').click();document.querySelector(".opt").click()`);
    check(`${width} quiz answer marked`, await ev(`document.querySelector(".opt.right")!==null`));
    await ev(`document.getElementById("langBtn").click()`);
    check(`${width} bangla toggle`, await ev(`document.body.textContent.includes("কুইজ")`));
    check(`${width} no page errors ` + JSON.stringify(errors), errors.length === 0);
    check(`${width} zero network`, net.length === 0);
    ws.close();
  } finally { chrome.kill(); }
}
console.log(`\n${pass}/${pass + fail} passed`); process.exit(fail ? 1 : 0);

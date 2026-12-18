// Hearth: five tools, one home. Plain JS, hash routing, sample data below.
const TODAY = "2026-12-18";
const AREAS = { projects: "Projects", clients: "Clients", finance: "Finance", hiring: "Hiring", sales: "Sales" };
const ROLES = {
  all: { n: "Everyone", a: Object.keys(AREAS) },
  editor: { n: "Editor", a: ["projects", "clients"] },
  accounts: { n: "Accounts", a: ["clients", "finance", "sales"] },
};
const CLIENTS = [
  { id: "sunrise", name: "Sunrise Foods", contact: "Meera Rao, Brand lead", said: { who: "Meera Rao", text: "Can we move the Oats launch film to the 5th? Legal has not signed off the claims yet.", when: "Today, 9:12 am", via: "Email" } },
  { id: "kestrel", name: "Kestrel Motors", contact: "Dev Anand, Marketing head", said: { who: "Dev Anand", text: "The EV reel looks great. Please send the invoice so we can release payment this week.", when: "Yesterday, 4:40 pm", via: "WhatsApp" } },
  { id: "halo", name: "Halo Jewellers", contact: "Isha Kapoor, Founder", said: { who: "Isha Kapoor", text: "We are still thinking about the festive campaign. Will confirm budget after Monday.", when: "Tue, 11:05 am", via: "Call notes" } },
];
// a: area, c: client, w: who we are waiting on ("us" or "cl"), d: due date
const ITEMS = [
  { a: "projects", c: "sunrise", w: "cl", d: "2026-12-16", t: "Approve Oats launch film v2", n: "Sent for review on 10 Dec" },
  { a: "projects", c: "sunrise", w: "us", d: "2026-12-18", t: "Re-cut Chai 30s with new end card", n: "Editor: Priya S." },
  { a: "projects", c: "kestrel", w: "us", d: "2026-12-19", t: "Deliver all formats for EV reel", n: "6 of 9 exported" },
  { a: "projects", c: "halo", w: "us", d: "2026-12-23", t: "Moodboard for festive campaign", n: "Waiting for budget before we start" },
  { a: "projects", c: "kestrel", w: "cl", d: "2026-12-21", t: "Feedback on EV teaser captions", n: "Asked on 15 Dec" },
  { a: "finance", c: "kestrel", w: "us", d: "2026-12-17", t: "Send invoice #2041 (Rs 4.2 lakh)", n: "Client is ready to pay" },
  { a: "finance", c: "sunrise", w: "cl", d: "2026-12-12", t: "Invoice #2036 unpaid (Rs 2.8 lakh)", n: "Reminder sent twice" },
  { a: "finance", c: "halo", w: "us", d: "2026-12-30", t: "Prepare Q1 retainer estimate", n: "" },
  { a: "sales", c: "halo", w: "cl", d: "2026-12-22", t: "Festive campaign proposal: awaiting budget", n: "Rs 9 lakh quote sent" },
  { a: "sales", c: "sunrise", w: "us", d: "2026-12-20", t: "Draft 2027 renewal offer", n: "Contract ends 31 Jan" },
  { a: "sales", c: "kestrel", w: "us", d: "2026-12-24", t: "Add-on pitch: dealer videos", n: "" },
  { a: "hiring", c: "kestrel", w: "us", d: "2026-12-19", t: "Shortlist 3 freelance colourists", n: "Needed for the Kestrel Jan shoot" },
  { a: "hiring", c: "", w: "us", d: "2026-12-28", t: "Interview junior editor (2 candidates)", n: "" },
  { a: "hiring", c: "", w: "cl", d: "2026-12-21", t: "Offer letter: waiting on candidate reply", n: "Sent on 16 Dec" },
];

const $ = (s) => document.querySelector(s);
const day = (d) => Math.round((Date.parse(d) - Date.parse(TODAY)) / 864e5);
const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const cname = (id) => (CLIENTS.find((c) => c.id === id) || {}).name || "Internal";
const dueTxt = (d) => { const n = day(d); return n < 0 ? `${-n} day${n == -1 ? "" : "s"} late` : n == 0 ? "Due today" : fmt(d); };
const byDue = (a, b) => a.d.localeCompare(b.d);
let role = "all", tab = "all", theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
try { role = localStorage.getItem("role") || "all"; theme = localStorage.getItem("theme") || theme; } catch {}

// ---------- components ----------
const row = (it, showClient = true) => {
  const late = day(it.d) < 0;
  return `<a class="row ${it.w}" href="#/${it.c ? "client/" + it.c : it.a}">
    <span class="t">${it.t}</span><span class="d ${late ? "late" : ""}">${dueTxt(it.d)}</span>
    <span class="m"><span class="tag">${AREAS[it.a]}</span>${showClient ? cname(it.c) + (it.n ? ", " : "") : ""}${it.n}</span></a>`;
};
const empty = (t, p) => `<div class="empty"><h3>${t}</h3><p>${p}</p></div>`;
const col = (cls, title, list, showClient, none) =>
  `<section class="col ${cls}"><h2>${title} <span class="tag ${cls}">${list.length}</span></h2>${list.length ? list.sort(byDue).map((i) => row(i, showClient)).join("") : empty("Nothing here", none)}</section>`;

// ---------- screens ----------
function home() {
  const vis = ROLES[role].a, list = ITEMS.filter((i) => vis.includes(i.a));
  const late = list.filter((i) => day(i.d) < 0).length;
  return `<div class="head"><h1>Today, ${fmt(TODAY)}</h1><p class="muted">What needs attention across ${vis.length === 5 ? "all five tools" : "your " + vis.length + " tools"}.</p></div>
  ${late ? `<div class="alert" role="status"><strong>${late} item${late > 1 ? "s are" : " is"} overdue.</strong> They are listed first in each column.</div>` : ""}
  <div class="grid2">${col("us", "Waiting on us", list.filter((i) => i.w === "us"), true, "You are all caught up.")}
  ${col("cl", "Waiting on the client", list.filter((i) => i.w === "cl"), true, "No client replies pending.")}</div>`;
}

function clientsPage() {
  return `<div class="head"><h1>Clients</h1><p class="muted">Open a client to prepare for a call.</p></div><div class="cards">${CLIENTS.map((c) => {
    const l = ITEMS.filter((i) => i.c === c.id);
    return `<div class="card"><h3>${c.name}</h3><p class="small">${c.contact}</p>
    <p><span class="tag us">${l.filter((i) => i.w === "us").length} on us</span><span class="tag cl">${l.filter((i) => i.w === "cl").length} on client</span></p>
    <a class="btn" href="#/client/${c.id}">Before the call</a></div>`; }).join("")}</div>`;
}

function clientCall(id) {
  const c = CLIENTS.find((x) => x.id === id);
  if (!c) return empty("Client not found", "Go back to the clients list.");
  const all = ITEMS.filter((i) => i.c === id), list = tab === "all" ? all : all.filter((i) => i.a === tab);
  const tabs = ["all", "projects", "finance", "sales", "hiring"].map((k) =>
    `<button class="tab" role="tab" data-tab="${k}" aria-selected="${tab === k}">${k === "all" ? "Everything" : AREAS[k]}</button>`).join("");
  return `<div class="head"><p class="small">Call in 10 minutes</p><h1>${c.name}</h1><p class="muted">${c.contact}</p></div>
  <div class="card said"><p class="small">Last thing they said · ${c.said.when} · ${c.said.via}</p>
  <q>${c.said.text}</q><p class="small">${c.said.who}</p></div>
  <div class="tabs" role="tablist">${tabs}</div>
  <div class="grid2">${col("us", "Waiting on us", list.filter((i) => i.w === "us"), false, "Nothing owed to this client.")}
  ${col("cl", "Waiting on the client", list.filter((i) => i.w === "cl"), false, "Nothing pending from them.")}</div>`;
}

function areaPage(a) {
  const list = ITEMS.filter((i) => i.a === a).sort(byDue);
  return `<div class="head"><h1>${AREAS[a]}</h1><p class="muted">${list.length} open items.</p></div>` +
    (list.length ? list.map((i) => `<a class="row ${i.w}" href="#/${i.c ? "client/" + i.c : a}"><span class="t">${i.t}</span><span class="d ${day(i.d) < 0 ? "late" : ""}">${dueTxt(i.d)}</span>
    <span class="m"><span class="tag ${i.w}">${i.w === "us" ? "Waiting on us" : "Waiting on client"}</span>${cname(i.c)}${i.n ? ", " + i.n : ""}</span></a>`).join("")
      : empty("No items yet", "New work will show up here."));
}

function design() {
  const sw = ["--bg", "--sf", "--sf2", "--ink", "--ink2", "--line", "--acc", "--us", "--cl", "--late", "--ok"].map((v) => `<div style="background:var(${v});color:${["--ink", "--ink2", "--acc", "--us", "--cl", "--late", "--ok"].includes(v) ? "var(--bg)" : "var(--ink)"}">${v}</div>`).join("");
  const ty = [["h1 · Fraunces 32/37", "h1"], ["h2 · Fraunces 20", "h2"], ["h3 · Hanken Grotesk 16 semibold", "h3"]].map(([t, e]) => `<${e}>${t}</${e}>`).join("");
  return `<div class="ds"><div class="head"><h1>Design system</h1><p class="muted">Every screen in Hearth uses only what is on this page.</p></div>
  <section><h2>Colour</h2><div class="sw">${sw}</div><p class="small">Orange always means waiting on us. Blue always means waiting on the client.</p></section>
  <section><h2>Type scale</h2>${ty}<p>Body · Hanken Grotesk 15/22</p><p class="small">Small · 13/18</p></section>
  <section><h2>Spacing</h2>${[4, 8, 12, 16, 24, 32].map((n) => `<div class="stack"><div class="sp" style="width:${n * 4}px"></div><span class="small">${n}px</span></div>`).join("")}</section>
  <section><h2>Button</h2><div class="stack"><button class="btn">Primary</button><button class="btn sec">Secondary</button></div></section>
  <section><h2>Input</h2><input class="input" placeholder="Search clients" aria-label="Example input" style="max-width:320px"></section>
  <section><h2>Status tag</h2><div class="stack"><span class="tag us">Waiting on us</span><span class="tag cl">Waiting on client</span><span class="tag ok">Done</span><span class="tag">Projects</span></div></section>
  <section><h2>Table row</h2><div class="row us"><span class="t">Send invoice #2041</span><span class="d late">1 day late</span><span class="m"><span class="tag">Finance</span>Kestrel Motors</span></div></section>
  <section><h2>Card</h2><div class="card" style="max-width:320px"><h3>Card title</h3><p class="small">Supporting detail sits here.</p></div></section>
  <section><h2>Tabs</h2><div class="tabs" role="tablist"><button class="tab" aria-selected="true">Selected</button><button class="tab" aria-selected="false">Other</button></div></section>
  <section><h2>Alert</h2><div class="alert">2 items are overdue.</div></section>
  <section><h2>Empty state</h2>${empty("Nothing here", "Say what to do next.")}</section></div>`;
}

// ---------- shell ----------
function render() {
  document.documentElement.dataset.theme = theme;
  $("#theme").textContent = theme === "dark" ? "Light theme" : "Dark theme";
  const [, r = "home", arg] = location.hash.split("/");
  const vis = ROLES[role].a, cnt = (a) => ITEMS.filter((i) => i.a === a && i.w === "us").length;
  $("#nav").innerHTML = `<a class="navlink ${r === "home" ? "on" : ""}" href="#/home">Home</a>` +
    vis.map((a) => `<a class="navlink ${r === a || (a === "clients" && r === "client") ? "on" : ""}" href="#/${a}">${AREAS[a]}${a !== "clients" && cnt(a) ? `<b>${cnt(a)}</b>` : ""}</a>`).join("");
  $("#role").innerHTML = Object.entries(ROLES).map(([k, v]) => `<option value="${k}" ${k === role ? "selected" : ""}>${v.n}</option>`).join("");
  $("#role-note").textContent = `${vis.length} of 5 tools shown`;
  $("#app").innerHTML = r === "client" ? clientCall(arg) : r === "clients" ? clientsPage() : r === "design" ? design() : AREAS[r] ? areaPage(r) : home();
  document.title = "Hearth";
}
addEventListener("hashchange", () => { tab = "all"; render(); scrollTo(0, 0); });
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; render(); }
  if (e.target.id === "theme") { theme = theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", theme); } catch {} render(); }
});
$("#role").addEventListener("change", (e) => { role = e.target.value; try { localStorage.setItem("role", role); } catch {} render(); });
if (!location.hash) location.hash = "#/home"; else render();
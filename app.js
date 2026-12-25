const $ = s => document.querySelector(s);
function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
}
const list = items => el("ul", {}, ...items.map(i => el("li", {}, i)));

// Explain pasted text. Built from text nodes, so pasted HTML is never run.
const matcher = buildMatcher(TERMS);
function explain() {
  const parts = annotate($("#input").value, matcher);
  const seen = new Set(parts.filter(p => p.term).map(p => p.term));
  $("#output").replaceChildren(...parts.map(p => p.term ? el("mark", { title: p.term.plain }, p.text) : p));
  $("#notes").replaceChildren(...[...seen].map(t => el("div", {}, el("dt", {}, t.term), el("dd", {}, t.plain))));
  $("#count").textContent = !$("#input").value.trim() ? "Paste some text to begin."
    : seen.size ? `${seen.size} ${seen.size === 1 ? "term" : "terms"} explained below.`
    : "No glossary terms found in this text.";
}
$("#input").addEventListener("input", explain);
for (const [name, text] of Object.entries(SAMPLES)) {
  $("#samples").append(el("button", { type: "button", onclick() { $("#input").value = text; explain(); } }, name));
}
$("#input").value = SAMPLES["Reporting"];
explain();

// Guides
function showGuide(id, focus) {
  const g = GUIDES.find(x => x.id === id);
  for (const b of $("#tabs").children) {
    const on = b.id === "tab-" + id;
    b.setAttribute("aria-selected", on);
    b.tabIndex = on ? 0 : -1;
    if (on && focus) b.focus();
  }
  $("#guide").setAttribute("aria-labelledby", "tab-" + id);
  $("#guide").replaceChildren(
    el("p", { className: "kind" + (g.kind === "Voluntary" ? " vol" : "") }, g.kind),
    el("h3", {}, g.full), el("p", { className: "lead" }, g.short),
    el("div", { className: "cols" },
      el("div", {}, el("h4", {}, "Who it’s for"), list(g.who)),
      el("div", {}, el("h4", {}, "What you do"), list(g.does))),
    el("h4", {}, "Key dates"),
    el("dl", { className: "dates" }, ...g.dates.map(([d, t]) => el("div", {}, el("dt", {}, d), el("dd", {}, t)))),
    ...(g.note ? [el("p", { className: "note" }, g.note)] : []),
    el("p", {}, "Official source: ", ...g.links.flatMap(([t, href], i) => [i ? " · " : "", el("a", { href, rel: "noopener" }, t)])));
}
GUIDES.forEach((g, i) => {
  const b = el("button", { type: "button", id: "tab-" + g.id, onclick: () => showGuide(g.id) }, g.name);
  b.setAttribute("role", "tab");
  b.setAttribute("aria-controls", "guide");
  b.addEventListener("keydown", e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); showGuide(GUIDES[(i + step + GUIDES.length) % GUIDES.length].id, true); }
  });
  $("#tabs").append(b);
});
showGuide("csrd");

// Checker
const LEVELS = { likely: "Likely applies", unlikely: "Probably doesn’t apply directly", optional: "Your choice" };
function check() {
  const f = new FormData($("#form")), base = f.get("base");
  document.querySelectorAll("[data-for]").forEach(n => { n.hidden = n.dataset.for !== base; });
  $("#turnoverLegend").textContent = base === "eu" ? "What is your worldwide net turnover?" : "What is your net turnover in the EU?";
  const rules = checkRules({ base, staff: +f.get("staff"), turnover: +f.get("turnover"), branch: f.get("branch") === "yes", asked: f.get("asked") === "yes" });
  const kids = rules.map(r => el("div", { className: "row " + r.level },
    el("strong", {}, GUIDES.find(g => g.id === r.id).name), el("span", { className: "level" }, LEVELS[r.level]), el("span", {}, r.why)));
  if (rules[0].level === "unlikely") kids.push(el("p", { className: "note" }, "Larger customers may still ask you for sustainability data. The voluntary standard for smaller companies (VSME) is made for that."));
  $("#result").replaceChildren(...kids);
}
$("#form").addEventListener("change", check);
$("#form").addEventListener("submit", e => e.preventDefault());
check();

// Glossary
const sorted = [...TERMS].sort((a, b) => a.term.localeCompare(b.term));
for (const g of new Set(TERMS.map(t => t.group))) $("#group").append(el("option", { value: g }, g));
function glossary() {
  const hits = searchTerms(sorted, $("#search").value, $("#group").value);
  $("#found").textContent = hits.length ? `${hits.length} ${hits.length === 1 ? "term" : "terms"}` : "No terms match. Try a shorter word or choose all topics.";
  $("#terms").replaceChildren(...hits.map(t => el("div", {}, el("dt", {}, t.term), el("dd", {}, t.plain), el("dd", { className: "eg" }, t.example))));
}
$("#search").addEventListener("input", glossary);
$("#group").addEventListener("change", glossary);
glossary();
$("#checked").textContent = CHECKED;

// Pure functions, no page access. Covered by tests/index.html.
function buildMatcher(terms) {
  const lookup = new Map();
  const norm = s => s.toLowerCase().replace(/[\s-]+/g, " ");
  for (const t of terms) for (const name of [t.term, ...t.aliases]) lookup.set(norm(name), t);
  const patterns = [...lookup.keys()].sort((a, b) => b.length - a.length)
    .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "[\\s-]+"));
  const re = new RegExp("(^|[^\\p{L}\\p{N}])((" + patterns.join("|") + ")(?:s)?)(?![\\p{L}\\p{N}])", "giu");
  const find = s => lookup.get(norm(s));
  return { re, find };
}

// Splits text into plain strings and { text, term } matches. Joining the parts gives the original text back.
function annotate(text, matcher) {
  const parts = [];
  let last = 0, m;
  matcher.re.lastIndex = 0;
  while ((m = matcher.re.exec(text))) {
    const start = m.index + m[1].length;
    if (start > last) parts.push(text.slice(last, start));
    parts.push({ text: m[2], term: matcher.find(m[3]) });
    last = start + m[2].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function searchTerms(terms, query, group) {
  const q = query.trim().toLowerCase();
  return terms.filter(t => (!group || t.group === group) &&
    (!q || [t.term, t.plain, ...t.aliases].some(s => s.toLowerCase().includes(q))));
}

// a: { base: "eu"|"non", staff: 0|1|2, turnover: 0|1|2, branch: bool, asked: bool }
// staff: up to 1,000 / up to 5,000 / more. turnover: up to €450m / up to €1.5bn / more.
function checkRules(a) {
  const eu = a.base === "eu";
  const csrd = eu ? a.staff >= 1 && a.turnover >= 1 : a.turnover >= 1 && a.branch;
  const csddd = eu ? a.staff === 2 && a.turnover === 2 : a.turnover === 2;
  const out = [];
  out.push(csrd
    ? { id: "csrd", level: "likely", why: eu ? "You are above both size limits: 1,000 employees and €450 million turnover." : "Your EU turnover is above €450 million and you have a large enough EU subsidiary or branch." }
    : { id: "csrd", level: "unlikely", why: eu ? "You need to be above both 1,000 employees and €450 million turnover." : "You need more than €450 million of EU turnover, and an EU subsidiary or branch with more than €200 million." });
  if (csrd) {
    out.push({ id: "esrs", level: "likely", why: eu ? "This is the rulebook for your CSRD report." : "CSRD reports follow these standards, though the version for non-EU groups may differ." });
    if (eu) out.push({ id: "taxonomy", level: "likely", why: "Companies that report under CSRD also report their Taxonomy figures." });
  }
  out.push(csddd
    ? { id: "csddd", level: "likely", why: eu ? "You are above both 5,000 employees and €1.5 billion turnover." : "Your EU turnover is above €1.5 billion." }
    : { id: "csddd", level: "unlikely", why: eu ? "You need to be above both 5,000 employees and €1.5 billion turnover." : "You need more than €1.5 billion of EU turnover." });
  out.push({ id: "sbti", level: "optional", why: a.asked ? "It is voluntary, but it is a recognised way to answer customers and investors who ask about climate." : "It is voluntary for every company." });
  return out;
}

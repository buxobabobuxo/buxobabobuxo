// Generates the static, search-engine-readable pages from the recipe data used by index.html.
// Run from the repository root:  node tools/build.js   (needs: npm i jsdom)
// Output: <lang>/index.html, <lang>/<recipe>/index.html, sitemap.xml, robots.txt
const fs = require("fs"), path = require("path");
const { JSDOM } = require("jsdom");

const BASE = "https://buxobabobuxo.github.io/buxobabobuxo/"; // change when a custom domain is connected
const ROOT = path.resolve(__dirname, "..");
const SITE = "Buxo Babo Buxo";
const LANGS = [ // key in data, folder, hreflang, direction, native name
  ["kmr", "ku", "kmr", "ltr", "Kurmancî"], ["bad", "bad", "kmr-Arab", "rtl", "بادینی"],
  ["ckb", "ckb", "ckb", "rtl", "سۆرانی"], ["ar", "ar", "ar", "rtl", "العربية"], ["en", "en", "en", "ltr", "English"]];
const HOME = {
  kmr: ["Tarîfên xwarinên kurdî", "tarîfên malê bi wêne, bi pênc zimanan."],
  bad: ["ڕێکێن چێکرنا خوارنێن کوردی", "خوارنێن مالێ ب وێنە، ب پێنج زمانان."],
  ckb: ["ڕێچەتەی خواردنی کوردی", "خواردنی ماڵەوە بە وێنە، بە پێنج زمان."],
  ar: ["وصفات الأكلات الكردية", "وصفة منزلية بالصور، بخمس لغات."],
  en: ["Kurdish recipes", "home recipes with photos, in five languages."]};
const RT = { // recipe page title in the words people search with
  kmr: n => `${n} – tarîf bi kurdî`, bad: n => `${n} – ب کوردی`, ckb: n => `${n} – بە کوردی`, ar: n => `طريقة عمل ${n}`, en: n => `${n} recipe` };
const AKA = { kmr: "Bi zimanên din", bad: "ب زمانێن دی", ckb: "بە زمانەکانی تر", ar: "بلغات أخرى", en: "In other languages" };
const CREDIT = { kmr: "Wêne: Pexels", bad: "وێنە: Pexels", ckb: "وێنە: Pexels", ar: "الصور: Pexels", en: "Photos: Pexels" };
const TODAY = new Date().toISOString().slice(0, 10);
const CATS = ["soup", "main", "salad", "dough", "sweet", "drink"];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const qty = (v, u) => { if (u === "g" || u === "ml") return String(v >= 50 ? Math.round(v / 5) * 5 : Math.max(1, Math.round(v)));
  v = Math.round(v * 2) / 2; if (v < 0.5) v = 0.5; const w = Math.floor(v); return (w || "") + (v % 1 ? "½" : ""); };
const write = (rel, html) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };

function page({ L, dir, hl, d, up, title, desc, canonical, alternates, image, jsonld, body }) {
  return `<!DOCTYPE html>
<html lang="${hl}" dir="${d}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${alternates.map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${jsonld ? "article" : "website"}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}">
<meta property="og:site_name" content="${SITE}">
<link rel="icon" type="image/png" href="${up}img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,800&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600&family=Vazirmatn:wght@400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}site.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, "\\u003c")}</script>` : ""}
</head>
<body>
<header class="top"><div class="wrap bar">
  <a class="logo" href="${up}"><img src="${up}img/logo.png" width="671" height="214" alt="${SITE}"></a>
  <nav class="langs">${alternates.filter(a => a[0] !== "x-default").map(([h, u, n]) => `<a href="${u}"${h === hl ? ' aria-current="true"' : ""} lang="${h}">${n}</a>`).join("")}</nav>
</div></header>
${body}
<footer class="wrap"><span dir="ltr">${SITE} · 2026</span><a href="${up}">${esc(SITE)}</a><a href="https://www.pexels.com" rel="noopener">${esc(CREDIT[L])}</a></footer>
</body>
</html>
`;
}

(async () => {
  const dom = await JSDOM.fromFile(path.join(ROOT, "index.html"), { runScripts: "dangerously", resources: "usable", pretendToBeVisual: true });
  await new Promise(r => dom.window.addEventListener("load", r));
  const w = dom.window, R = w.eval("R"), ING = w.eval("ING"), UI = w.eval("UI");
  const urls = [[BASE, LANGS.map(([, dd, h]) => [h, `${BASE}${dd}/`]).concat([["x-default", BASE]])]];
  for (const [L, dir, hl, d] of LANGS) {
    const t = UI[L];
    const card = (r, up) => `<a class="card" href="${up}${dir}/${r.id}/"><img src="${up}img/${r.id}.jpg" width="1000" height="750" alt="" loading="lazy"><span class="c">${esc(t[r.cat])}</span><strong>${esc(r.name[L])}</strong><span class="m">${r.min} ${esc(t.min)} · ${esc(t[r.lvl])}</span></a>`;
    // language home: crawlable index of every recipe
    const homeAlt = LANGS.map(([, dd, h, , n]) => [h, `${BASE}${dd}/`, n]).concat([["x-default", BASE]]);
    write(`${dir}/index.html`, page({ L, dir, hl, d, up: "../", title: `${HOME[L][0]} | ${SITE}`, desc: `${R.length} ${HOME[L][1]}`, canonical: `${BASE}${dir}/`, alternates: homeAlt, image: `${BASE}img/yaprax.jpg`,
      body: `<main class="wrap"><h1>${esc(HOME[L][0])}</h1><p class="lead">${R.length} ${esc(HOME[L][1])}</p>
${CATS.map(c => `<section><h2>${esc(t[c])}</h2><div class="grid">${R.filter(r => r.cat === c).map(r => card(r, "../")).join("")}</div></section>`).join("\n")}</main>` }));
    urls.push([`${BASE}${dir}/`, homeAlt]);
    for (const r of R) {
      const url = `${BASE}${dir}/${r.id}/`, img = `${BASE}img/${r.id}.jpg`;
      const ings = r.ing.map(([k, v, u]) => [ING[k][L], `${qty(v, u)} ${t[u]}`]);
      const cook = r.min - r.prep;
      const jsonld = { "@context": "https://schema.org", "@type": "Recipe", name: r.name[L], description: r.desc[L], image: [img], inLanguage: hl,
        alternateName: LANGS.filter(a => a[0] !== L).map(a => r.name[a[0]]).filter((n, i, a) => n !== r.name[L] && a.indexOf(n) === i),
        author: { "@type": "Organization", name: SITE }, datePublished: "2026-12-14", recipeCategory: t[r.cat], recipeYield: `${r.base}`, prepTime: `PT${r.prep}M`, ...(cook > 0 ? { cookTime: `PT${cook}M` } : {}), totalTime: `PT${r.min}M`,
        recipeIngredient: ings.map(([n, q]) => `${q} ${n}`), recipeInstructions: r.steps[L].map(s => ({ "@type": "HowToStep", text: s })) };
      const recAlt = LANGS.map(([, dd, h, , n]) => [h, `${BASE}${dd}/${r.id}/`, n]).concat([["x-default", `${BASE}ku/${r.id}/`]]);
      const more = R.filter(x => x.cat === r.cat && x.id !== r.id).slice(0, 6);
      write(`${dir}/${r.id}/index.html`, page({ L, dir, hl, d, up: "../../", title: `${RT[L](r.name[L])} | ${SITE}`, desc: r.desc[L], canonical: url, image: img, jsonld,
        alternates: recAlt,
        body: `<main class="wrap"><p class="crumb"><a href="../">${esc(t.back)}</a> › ${esc(t[r.cat])}</p>
<article><h1>${esc(r.name[L])}</h1><p class="lead">${esc(r.desc[L])}</p>
<img class="hero" src="../../img/${r.id}.jpg" width="1000" height="750" alt="${esc(r.name[L])}">
<ul class="facts"><li>${esc(t.prep)} ${r.prep} ${esc(t.min)}</li>${cook > 0 ? `<li>${esc(t.cook)} ${cook} ${esc(t.min)}</li>` : ""}<li>${esc(t.serv)}: ${r.base}</li><li>${esc(t[r.lvl])}</li></ul>
<div class="cols"><section class="box"><h2>${esc(t.ing)}</h2><ul class="ing">${ings.map(([n, q]) => `<li><span>${esc(n)}</span><b>${esc(q)}</b></li>`).join("")}</ul></section>
<section class="box"><h2>${esc(t.method)}</h2><ol class="method">${r.steps[L].map(s => `<li>${esc(s)}</li>`).join("")}</ol></section></div>
<p class="aka">${esc(AKA[L])}: ${LANGS.filter(a => a[0] !== L).map(([k, dd, h, d2]) => `<a href="../../${dd}/${r.id}/" lang="${h}" dir="${d2}" hreflang="${h}">${esc(r.name[k])}</a>`).join(" · ")}</p></article>
<section><h2>${esc(t[r.cat])}</h2><div class="grid">${more.map(x => card(x, "../../")).join("")}</div></section></main>` }));
      urls.push([url, recAlt]);
    }
  }
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map(([u, alt]) => `<url><loc>${u}</loc><lastmod>${TODAY}</lastmod>${alt.map(([h, a]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${a}"/>`).join("")}</url>`).join("\n")}\n</urlset>\n`);
  write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
  console.log("pages", urls.length);
  w.close();
})();

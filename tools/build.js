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
  ["ckb", "ckb", "ckb", "rtl", "سۆرانی"], ["ar", "ar", "ar", "rtl", "العربية"], ["en", "en", "en", "ltr", "English"], ["tr", "tr", "tr", "ltr", "Türkçe"]];
const EMAIL = "buxobabobuxo@gmail.com";
const PAGES = JSON.parse(fs.readFileSync(path.join(__dirname, "pages.json"), "utf8"));
const SEP = d => (d === "ltr" ? ", " : "، ");
const HOME = {
  kmr: ["Tarîfên xwarinên kurdî", "tarîfên malê bi wêne, bi şeş zimanan."],
  bad: ["ڕێکێن چێکرنا خوارنێن کوردی", "خوارنێن مالێ ب وێنە، ب شەش زمانان."],
  ckb: ["ڕێچەتەی خواردنی کوردی", "خواردنی ماڵەوە بە وێنە، بە شەش زمان."],
  ar: ["وصفات الأكلات الكردية", "وصفة منزلية بالصور، بست لغات."],
  en: ["Kurdish recipes", "home recipes with photos, in six languages."],
  tr: ["Kürt yemek tarifleri", "fotoğraflı ev tarifi, altı dilde."]};
const RT = { // recipe page title in the words people search with
  kmr: n => `${n} – tarîf bi kurdî`, bad: n => `${n} – ب کوردی`, ckb: n => `${n} – بە کوردی`, ar: n => `طريقة عمل ${n}`, en: n => `${n} recipe`, tr: n => `${n} tarifi` };
const AKA = { kmr: "Bi zimanên din", bad: "ب زمانێن دی", ckb: "بە زمانەکانی تر", ar: "بلغات أخرى", en: "In other languages", tr: "Diğer dillerde" };
const CREDIT = { kmr: "Wêne: Pexels", bad: "وێنە: Pexels", ckb: "وێنە: Pexels", ar: "الصور: Pexels", en: "Photos: Pexels", tr: "Fotoğraflar: Pexels" };
const TX = { // action labels on recipe pages
  kmr: { share: "Parve bike", copy: "Lînkê kopî bike", copied: "Hat kopîkirin", print: "Çap bike", awake: "Ekranê vekirî bihêle", nf: "Rûpel nehat dîtin" },
  bad: { share: "پارڤە بکە", copy: "لینکێ کۆپی بکە", copied: "هاتە کۆپیکرن", print: "چاپ بکە", awake: "شاشێ ڤەکری بهێلە", nf: "لاپەڕ نەهاتە دیتن" },
  ckb: { share: "هاوبەشی بکە", copy: "لینکەکە کۆپی بکە", copied: "کۆپی کرا", print: "چاپی بکە", awake: "شاشەکە بە کراوەیی بهێڵەوە", nf: "پەڕەکە نەدۆزرایەوە" },
  ar: { share: "مشاركة", copy: "نسخ الرابط", copied: "تم النسخ", print: "طباعة", awake: "إبقاء الشاشة مضاءة", nf: "الصفحة غير موجودة" },
  en: { share: "Share", copy: "Copy link", copied: "Copied", print: "Print", awake: "Keep screen on", nf: "Page not found" },
  tr: { share: "Paylaş", copy: "Bağlantıyı kopyala", copied: "Kopyalandı", print: "Yazdır", awake: "Ekranı açık tut", nf: "Sayfa bulunamadı" } };
const VER = Date.now().toString(36);
const TODAY = new Date().toISOString().slice(0, 10);
const CATS = ["soup", "main", "salad", "dough", "sweet", "drink"];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const qty = (v, u) => { if (u === "g" || u === "ml") return String(v >= 50 ? Math.round(v / 5) * 5 : Math.max(1, Math.round(v)));
  v = Math.round(v * 2) / 2; if (v < 0.5) v = 0.5; const w = Math.floor(v); return (w || "") + (v % 1 ? "½" : ""); };
const write = (rel, html) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };

let UIX = {}, XS = {};
function page({ L, dir, hl, d, up, title, desc, canonical, alternates, image, jsonld, body, nav = "", ogtype = "website" }) {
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
<meta property="og:type" content="${ogtype}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}">
<meta property="og:site_name" content="${SITE}">
<link rel="icon" type="image/png" href="${up}img/favicon.png">
<link rel="apple-touch-icon" href="${up}img/icon-180.png">
<link rel="manifest" href="${up}manifest.webmanifest">
<meta name="theme-color" content="#fbf1e7">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Buxo Babo Buxo">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,800&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600&family=Vazirmatn:wght@400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}site.css?v=${VER}">
<script src="${up}site.js?v=${VER}" defer></script>
<script src="${up}ui.js?v=${VER}" defer></script>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, "\\u003c")}</script>` : ""}
</head>
<body>
<header class="top"><div class="wrap bar">
  <a class="logo" href="${up}"><img src="${up}img/logo.png" width="671" height="214" alt="${SITE}"></a>
  <nav class="langs">${alternates.filter(a => a[0] !== "x-default").map(([h, u, n]) => `<a href="${u}"${h === hl ? ' aria-current="true"' : ""} lang="${h}">${n}</a>`).join("")}</nav>
  <form class="sf" action="${up}" method="get" role="search"><input type="search" name="q" placeholder="${esc(UIX[L].search)}" aria-label="${esc(UIX[L].search)}" required><input type="hidden" name="l" value="${L}"><button type="submit" aria-label="${esc(UIX[L].search)}">⌕</button></form>
</div></header>
${nav}
${body}
<footer class="wrap"><span dir="ltr">${SITE} · 2026</span><nav class="fl">${["about", "contact", "privacy"].map(k => `<a href="${up}${dir}/${k}/">${esc(PAGES[L].labels[k])}</a>`).join("")}<a href="${up}${dir}/health/">${esc(XS[L].health)}</a><a href="${up}?l=${L}#shop">${esc(XS[L].shop)}</a><a href="${up}?l=${L}#plan">${esc(XS[L].plan)}</a></nav></footer>
</body>
</html>
`;
}

(async () => {
  const dom = await JSDOM.fromFile(path.join(ROOT, "index.html"), { runScripts: "dangerously", resources: "usable", pretendToBeVisual: true });
  await new Promise(r => dom.window.addEventListener("load", r));
  await new Promise(r => setTimeout(r, 300));
  const w = dom.window, R = w.eval("R"), ING = w.eval("ING"), UI = w.eval("UI"), COLLS = w.eval("COLLS"), nutrition = w.nutrition;
  UIX = UI; XS = w.XS;
  const urls = [[BASE, LANGS.map(([, dd, h]) => [h, `${BASE}${dd}/`]).concat([["x-default", BASE]])]];
  for (const [L, dir, hl, d] of LANGS) {
    const t = UI[L];
    const card = (r, up) => `<a class="card" href="${up}${dir}/${r.id}/"><img src="${up}img/s/${r.id}.webp" width="480" height="360" alt="" loading="lazy"><span class="c">${esc(t[r.cat])}</span><strong>${esc(r.name[L])}</strong><span class="m">${r.min} ${esc(t.min)} · ${esc(t[r.lvl])}</span></a>`;
    const nav = (up, cur) => `<nav class="cats wrap"><a href="${up}${dir}/"${cur ? "" : ' aria-current="page"'}>${esc(t.all)}</a>${CATS.map(c => `<a href="${up}${dir}/cat/${c}/"${cur === c ? ' aria-current="page"' : ""}>${esc(t[c])}</a>`).join("")}</nav>`;
    for (const c of CATS) {
      const list = R.filter(r => r.cat === c), url = `${BASE}${dir}/cat/${c}/`;
      const alt = LANGS.map(([, dd, h, , n]) => [h, `${BASE}${dd}/cat/${c}/`, n]).concat([["x-default", `${BASE}ku/cat/${c}/`]]);
      write(`${dir}/cat/${c}/index.html`, page({ L, dir, hl, d, up: "../../../", nav: nav("../../../", c), title: `${t[c]} – ${HOME[L][0]} | ${SITE}`,
        desc: `${list.length} · ${t[c]}: ${list.slice(0, 6).map(r => r.name[L]).join(SEP(d))}…`, canonical: url, alternates: alt, image: `${BASE}img/${list[0].id}.jpg`,
        jsonld: { "@context": "https://schema.org", "@type": "ItemList", name: t[c], itemListElement: list.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: `${BASE}${dir}/${r.id}/`, name: r.name[L] })) },
        body: `<main class="wrap"><p class="crumb"><a href="../../">${esc(t.back)}</a> › ${esc(t[c])}</p><h1>${esc(t[c])}</h1><p class="lead">${list.length} · ${esc(HOME[L][0])}</p><div class="grid">${list.map(r => card(r, "../../../")).join("")}</div></main>` }));
      urls.push([url, alt]);
    }
    for (const c of Object.keys(COLLS)) {
      const list = R.filter(COLLS[c][0]), url = `${BASE}${dir}/col/${c}/`;
      const alt = LANGS.map(([, dd, h, , n]) => [h, `${BASE}${dd}/col/${c}/`, n]).concat([["x-default", `${BASE}ku/col/${c}/`]]);
      write(`${dir}/col/${c}/index.html`, page({ L, dir, hl, d, up: "../../../", nav: nav("../../../", "-"), title: `${t[c]} – ${HOME[L][0]} | ${SITE}`,
        desc: `${list.length} · ${t[c]}: ${list.slice(0, 6).map(r => r.name[L]).join(SEP(d))}…`, canonical: url, alternates: alt, image: `${BASE}img/${COLLS[c][1]}.jpg`,
        jsonld: { "@context": "https://schema.org", "@type": "ItemList", name: t[c], itemListElement: list.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: `${BASE}${dir}/${r.id}/`, name: r.name[L] })) },
        body: `<main class="wrap"><p class="crumb"><a href="../../">${esc(t.back)}</a> › ${esc(t[c])}</p><h1>${esc(t[c])}</h1><p class="lead">${list.length} · ${esc(HOME[L][0])}</p><div class="grid">${list.map(r => card(r, "../../../")).join("")}</div>${["diab", "lowcal", "protein2", "dsweet"].includes(c) ? `<p class="hn">${esc(w.HEALTH[L].note)}</p>` : ""}</main>` }));
      urls.push([url, alt]);
    }
    { const url = `${BASE}${dir}/health/`, alt = LANGS.map(([, dd, h, , n]) => [h, `${BASE}${dd}/health/`, n]).concat([["x-default", `${BASE}ku/health/`]]), HH = w.HEALTH[L];
      write(`${dir}/health/index.html`, page({ L, dir, hl, d, up: "../../", nav: nav("../../", "-"), title: `${HH.title} – ${HOME[L][0]} | ${SITE}`, desc: HH.lead, canonical: url, alternates: alt, image: `${BASE}img/grillchicken.jpg`,
        body: `<main class="wrap prose"><p class="crumb"><a href="../">${esc(t.back)}</a></p>${w.healthHTML(L, XS[L])}</main><script type="application/json" id="hd">${JSON.stringify(R.map(r => { const n = nutrition(r); return { i: r.id, n: r.name[L], c: r.cat, k: n.kcal, p: n.p, s: w.eval("COLLS").dsweet[0](r) || w.eval("COLLS").natural[0](r) ? 0 : (r.cat === "sweet" || r.cat === "drink" ? 1 : 0) }; })).replace(/</g, "\\u003c")}</script><script src="../../health.js?v=${VER}" defer></script>` }));
      urls.push([url, alt]); }
    const mail = `<a href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a>`;
    for (const k of ["about", "contact", "privacy"]) {
      const P = PAGES[L], url = `${BASE}${dir}/${k}/`, alt = LANGS.map(([, dd, h, , n]) => [h, `${BASE}${dd}/${k}/`, n]).concat([["x-default", `${BASE}ku/${k}/`]]);
      const txt = k === "privacy" ? P.privacy.map(([b, x], i, a) => `<p>${b ? `<strong>${esc(b)}</strong> ` : ""}${esc(x)}${i === a.length - 1 ? " " + mail : ""}</p>`).join("")
        : P[k].map((x, i, a) => `<p>${esc(x)}${k === "about" && i === a.length - 1 ? " " + mail : ""}</p>`).join("") + (k === "contact" ? `<p class="mail">${mail}</p>` : "");
      write(`${dir}/${k}/index.html`, page({ L, dir, hl, d, up: "../../", nav: nav("../../", "-"), title: `${P.labels[k]} | ${SITE}`, desc: (k === "privacy" ? P.privacy[1][1] : P[k][0]).slice(0, 155), canonical: url, alternates: alt, image: `${BASE}img/yaprax.jpg`,
        body: `<main class="wrap prose"><p class="crumb"><a href="../">${esc(t.back)}</a></p><h1>${esc(P.labels[k])}</h1>${txt}</main>` }));
      urls.push([url, alt]);
    }
    // language home: crawlable index of every recipe
    const homeAlt = LANGS.map(([, dd, h, , n]) => [h, `${BASE}${dd}/`, n]).concat([["x-default", BASE]]);
    write(`${dir}/index.html`, page({ L, dir, hl, d, up: "../", nav: nav("../", null), title: `${HOME[L][0]} | ${SITE}`, desc: `${R.length} ${HOME[L][1]}`, canonical: `${BASE}${dir}/`, alternates: homeAlt, image: `${BASE}img/yaprax.jpg`,
      body: `<main class="wrap"><h1>${esc(HOME[L][0])}</h1><p class="lead">${R.length} ${esc(HOME[L][1])}</p>
<nav class="cats" style="flex-wrap:wrap;overflow:visible"><a href="health/" aria-current="page">${esc(XS[L].health)}</a>${Object.keys(COLLS).map(c => `<a href="col/${c}/">${esc(t[c])}</a>`).join("")}</nav>
${CATS.map(c => `<section><h2><a href="cat/${c}/" style="color:inherit;text-decoration:none">${esc(t[c])}</a></h2><div class="grid">${R.filter(r => r.cat === c).map(r => card(r, "../")).join("")}</div></section>`).join("\n")}</main>` }));
    urls.push([`${BASE}${dir}/`, homeAlt]);
    for (const r of R) {
      const url = `${BASE}${dir}/${r.id}/`, img = `${BASE}img/${r.id}.jpg`;
      const ings = r.ing.map(([k, v, u]) => [ING[k][L], `${qty(v, u)} ${t[u]}`, v, u]);
      const cook = r.min - r.prep;
      const x = TX[L], shareText = encodeURIComponent(`${r.name[L]} ${url}`), eu = encodeURIComponent(url);
      const nu = nutrition(r), X = XS[L];
      const tips = w.tipsFor(r, L);
      const jsonld = [{ "@context": "https://schema.org", "@type": "Recipe", name: r.name[L], description: r.desc[L], image: [img], inLanguage: hl,
        alternateName: LANGS.filter(a => a[0] !== L).map(a => r.name[a[0]]).filter((n, i, a) => n !== r.name[L] && a.indexOf(n) === i),
        author: { "@type": "Organization", name: SITE }, datePublished: "2026-12-14", recipeCategory: t[r.cat], recipeYield: `${r.base}`, prepTime: `PT${r.prep}M`, ...(cook > 0 ? { cookTime: `PT${cook}M` } : {}), totalTime: `PT${r.min}M`, nutrition: { "@type": "NutritionInformation", calories: `${nu.kcal} kcal`, proteinContent: `${nu.p} g`, fatContent: `${nu.f} g`, carbohydrateContent: `${nu.c} g` },
        recipeIngredient: ings.map(([n, q]) => `${q} ${n}`), recipeInstructions: r.steps[L].map(s => ({ "@type": "HowToStep", text: s })) },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [[HOME[L][0], `${BASE}${dir}/`], [t[r.cat], `${BASE}${dir}/cat/${r.cat}/`], [r.name[L], url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) }];
      const recAlt = LANGS.map(([, dd, h, , n]) => [h, `${BASE}${dd}/${r.id}/`, n]).concat([["x-default", `${BASE}ku/${r.id}/`]]);
      const more = R.filter(x => x.cat === r.cat && x.id !== r.id).slice(0, 8);
      write(`${dir}/${r.id}/index.html`, page({ L, dir, hl, d, up: "../../", title: `${RT[L](r.name[L])} | ${SITE}`, desc: r.desc[L], canonical: url, image: img, jsonld, ogtype: "article", nav: nav("../../", r.cat),
        alternates: recAlt,
        body: `<main class="wrap"><p class="crumb"><a href="../">${esc(t.back)}</a> › <a href="../cat/${r.cat}/">${esc(t[r.cat])}</a></p>
<article data-id="${r.id}" data-base="${r.base}"><h1>${esc(r.name[L])}</h1><p class="lead">${esc(r.desc[L])}</p>
<picture><source type="image/webp" srcset="../../img/w/${r.id}.webp"><img class="hero" src="../../img/${r.id}.jpg" width="1000" height="750" alt="${esc(r.name[L])}" fetchpriority="high"></picture>
<ul class="facts"><li>${esc(t.prep)} ${r.prep} ${esc(t.min)}</li>${cook > 0 ? `<li>${esc(t.cook)} ${cook} ${esc(t.min)}</li>` : ""}<li>${esc(t[r.lvl])}</li><li class="srv"><span>${esc(t.serv)}</span><button type="button" data-srv="-1" aria-label="−">−</button><output>${r.base}</output><button type="button" data-srv="1" aria-label="+">+</button></li></ul>
<div class="acts"><button type="button" data-act="fav" aria-pressed="false" data-off="${esc(t.save)}" data-on="${esc(t.fav)}">♥<span> ${esc(t.save)}</span></button><button type="button" data-act="shop" aria-pressed="false" data-off="${esc(X.addShop)}" data-on="${esc(X.inShop)}">${esc(X.addShop)}</button><a class="shoplink" href="../../?l=${L}#shop" hidden>${esc(X.shop)} →</a><a class="wa" href="https://wa.me/?text=${shareText}" target="_blank" rel="noopener">WhatsApp</a><a href="https://t.me/share/url?url=${eu}&amp;text=${encodeURIComponent(r.name[L])}" target="_blank" rel="noopener">Telegram</a><a href="https://www.facebook.com/sharer/sharer.php?u=${eu}" target="_blank" rel="noopener">Facebook</a><button type="button" data-act="share" hidden>${esc(x.share)}</button><button type="button" data-act="copy" data-done="${esc(x.copied)}">${esc(x.copy)}</button><button type="button" data-act="print">${esc(x.print)}</button><button type="button" data-act="awake" aria-pressed="false" hidden>${esc(x.awake)}</button></div>
<div class="cols"><section class="box"><h2>${esc(t.ing)}</h2><ul class="ing">${ings.map(([n, q, v, u]) => `<li><label><input type="checkbox"><span>${esc(n)}</span></label><b><span data-v="${v}" data-u="${u}">${esc(qty(v, u))}</span> ${esc(t[u])}</b></li>`).join("")}</ul></section>
<section class="box"><h2>${esc(t.method)}</h2><ol class="method">${r.steps[L].map(s => `<li><label><input type="checkbox"><span>${esc(s)}</span></label></li>`).join("")}</ol></section></div>
<section class="box nut"><h2>${esc(X.nutTitle)}</h2><div class="nutg"><div><b>${nu.kcal}</b><span>kcal</span></div><div><b>${nu.p} g</b><span>${esc(X.protein)}</span></div><div><b>${nu.f} g</b><span>${esc(X.fat)}</span></div><div><b>${nu.c} g</b><span>${esc(X.carbs)}</span></div></div></section>
${tips.length ? `<section class="box nut"><h2>${esc(X.tipsTitle)}</h2><ul class="tipl">${tips.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}
<p class="aka">${esc(AKA[L])}: ${LANGS.filter(a => a[0] !== L).map(([k, dd, h, d2]) => `<a href="../../${dd}/${r.id}/" lang="${h}" dir="${d2}" hreflang="${h}">${esc(r.name[k])}</a>`).join(" · ")}</p></article>
<section><h2>${esc(t[r.cat])}</h2><div class="grid">${more.map(x => card(x, "../../")).join("")}</div></section></main>` }));
      urls.push([url, recAlt]);
    }
  }
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map(([u, alt]) => `<url><loc>${u}</loc><lastmod>${TODAY}</lastmod>${alt.map(([h, a]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${a}"/>`).join("")}</url>`).join("\n")}\n</urlset>\n`);
  write("404.html", `<!DOCTYPE html><html lang="kmr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>404 | ${SITE}</title><link rel="icon" type="image/png" href="${BASE}img/favicon.png"><link rel="stylesheet" href="${BASE}site.css"></head><body><header class="top"><div class="wrap bar"><a class="logo" href="${BASE}"><img src="${BASE}img/logo.png" width="671" height="214" alt="${SITE}"></a></div></header><main class="wrap"><h1>404</h1>${LANGS.map(([k, dd, h, d2]) => `<p lang="${h}" dir="${d2}">${esc(TX[k].nf)} · <a href="${BASE}${dd}/">${esc(HOME[k][0])}</a></p>`).join("")}</main></body></html>\n`);
  write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
  console.log("pages", urls.length);
  w.close();
})();

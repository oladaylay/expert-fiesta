// Writes the public site into _site/, with a page for every category and product in products.js.
// Runs on every deploy. Preview locally: node build.js && python3 -m http.server -d _site
const fs = require("fs");
const vm = require("vm");

const SITE = "https://www.chowrep.com";
const OUT = "_site";
const PUBLIC = ["index.html", "checkout.html", "styles.css", "robots.txt", "CNAME", "google1a2c72a10edc03d0.html",
  "config.js", "products.js", "cart.js", "common.js", "shop.js", "script.js", "checkout.js", "images"];

const read = f => fs.readFileSync(f, "utf8");
const context = vm.createContext({ document: { addEventListener() {} } });
const fees = read("checkout.js").match(/const DELIVERY_FEES = \{[\s\S]*?\};/)[0];
const { PRODUCTS, CATEGORIES, FEES, productCard, categorySlug, formatNaira } = vm.runInContext(
  [read("config.js"), read("products.js"), read("shop.js"), fees].join("\n") +
  ";({ PRODUCTS, CATEGORIES: PRODUCT_CATEGORIES.filter(c => c !== 'All'), FEES: DELIVERY_FEES, productCard, categorySlug, formatNaira })",
  context);

// Page heading, search title and intro for each category.
const CATEGORY_COPY = {
  "Fresh Poultry": ["Fresh chicken delivered in Lagos", "Fresh Chicken Delivery in Lagos", "Fresh chicken cuts and whole chicken for home kitchens, restaurants and caterers."],
  "Smoked & Grilled": ["Smoked and marinated chicken in Lagos", "Smoked Chicken Delivery in Lagos", "Smoky chicken ready to eat, and marinated chicken ready for your grill."],
  "Turkey": ["Smoked and fresh turkey in Lagos", "Smoked & Fresh Turkey in Lagos", "Smoked turkey by the pack and fresh turkey by the kilo."],
  "Fish": ["Smoked fish and catfish in Lagos", "Smoked Fish & Catfish Delivery in Lagos", "Smoked catfish and mackerel, by the pack or by the box."],
  "Bulk Packs": ["Bulk chicken and turkey in Lagos", "Bulk Chicken & Turkey in Lagos", "5kg and 10kg boxes and bags for stocking up, events and businesses."],
  "Platters & Bundles": ["BBQ and grill platters in Lagos", "BBQ Platter Delivery in Lagos", "Grilled platters, sides and bundles made for sharing."],
  "Goat, Ram & Pork": ["Goat, ram and pork in Lagos", "Goat, Ram & Pork in Lagos", "Fresh and smoked goat, ram and pork."],
  "Eggs": ["Eggs by the crate in Lagos", "Crate of Eggs Delivery in Lagos", "Regular and extra-large eggs, sold by the crate."]
};

const AREAS = Object.keys(FEES).join(", ").replace(/, (?=[^,]*$)/, " and ");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const url = path => SITE + path;
const productPath = p => `/products/${p.id}.html`;
const categoryPath = c => `/shop/${categorySlug(c)}.html`;
// Generated pages sit in subfolders, so every local link must start at the site root.
const fromRoot = html => html.replace(/(href|src)="(?!https?:|mailto:|tel:|#|\/)/g, '$1="/').replace(/="\/index\.html/g, '="/');
const card = (p, eager) => {
  const html = fromRoot(productCard(p));
  return eager ? html.replace(' loading="lazy"', "") : html;
};
const grid = list => `<div class="product-grid">${list.map((p, i) => card(p, i < 3)).join("")}</div>`;
const tabs = current => `<nav class="tabs" aria-label="Product categories">${
  [["All", "/shop.html"], ...CATEGORIES.map(c => [c, categoryPath(c)])]
    .map(([name, path]) => `<a class="tab${name === current ? " active" : ""}" href="${path}">${esc(name)}</a>`).join("")
}</nav>`;

const shop = read("shop.html");
const header = fromRoot(shop.slice(shop.indexOf("<body>"), shop.indexOf("<main>")));
const footer = fromRoot(shop.slice(shop.indexOf('<footer class="site-footer">')));
const fonts = shop.match(/<link rel="preconnect"[\s\S]*?display=swap" rel="stylesheet">/)[0];

function breadcrumbs(trail) {
  return {
    html: `<nav class="breadcrumbs" aria-label="Breadcrumb">${
      trail.map(([name, path], i) => i < trail.length - 1 ? `<a href="${path}">${esc(name)}</a>` : `<span>${esc(name)}</span>`).join(" &rsaquo; ")
    }</nav>`,
    data: {
      "@type": "BreadcrumbList",
      itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(path) }))
    }
  };
}

function write(path, { title, description, image, data, main }) {
  const tags = { "og:type": "website", "og:site_name": "Chow Republic Ltd", "og:url": url(path), "og:title": title,
    "og:description": description, "og:image": url("/" + image), "og:locale": "en_NG" };
  fs.writeFileSync(OUT + path, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${url(path)}">
${Object.entries(tags).map(([k, v]) => `<meta property="${k}" content="${esc(v)}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/images/favicon.png">
${fonts}
<link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c")}</script>
</head>
${header}<main>
${main}
</main>

${footer}`);
}

const deliveryHtml = `
  <div class="delivery-box">
    <h2>Delivery in Lagos</h2>
    <ul>${Object.entries(FEES).map(([area, fee]) => `<li><span>${area}</span><span>${formatNaira(fee)}</span></li>`).join("")}</ul>
    <p>Somewhere else in Lagos? <a href="https://wa.me/2349079051194">Chat with us on WhatsApp</a> to arrange it.</p>
  </div>`;

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT + "/products", { recursive: true });
fs.mkdirSync(OUT + "/shop", { recursive: true });
PUBLIC.forEach(f => fs.cpSync(f, `${OUT}/${f}`, { recursive: true }));

fs.writeFileSync(OUT + "/shop.html", shop
  .replace("<!--tabs-->", () => tabs("All"))
  .replace("<!--products-->", () => grid(PRODUCTS)));

for (const category of CATEGORIES) {
  const [heading, title, intro] = CATEGORY_COPY[category] || [`${category} in Lagos`, `${category} in Lagos`, `${category}, delivered in Lagos.`];
  const list = PRODUCTS.filter(p => p.category === category);
  const inStock = list.filter(p => p.inStock !== false);
  const note = inStock.length ? "" : " Currently out of stock.";
  const trail = breadcrumbs([["Home", "/"], ["Shop", "/shop.html"], [category, categoryPath(category)]]);
  write(categoryPath(category), {
    title: `${title} | Chow Republic`,
    description: `${intro}${note} Delivered in Lagos by Chow Republic. No minimum order.`,
    image: (inStock[0] || list[0]).photo,
    data: [trail.data, { "@type": "ItemList", itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: url(productPath(p)) })) }],
    main: `
  <section class="shop-hero">
    <div class="container">
      ${trail.html}
      <h1>${esc(heading)}</h1>
      <p class="hero-sub">${esc(intro + note)} We deliver to ${AREAS}.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      ${tabs(category)}
      <h2 class="sr-only">Products</h2>
      ${grid(list)}
    </div>
  </section>`
  });
}

for (const p of PRODUCTS) {
  const available = p.inStock !== false;
  const price = `${formatNaira(p.price)} ${p.unit}`;
  const trail = breadcrumbs([["Home", "/"], ["Shop", "/shop.html"], [p.category, categoryPath(p.category)], [p.name, productPath(p)]]);
  const related = PRODUCTS.filter(o => o.category === p.category && o !== p && o.inStock !== false).slice(0, 3);
  const detail = card(p, true)
    .replace(/<a class="product-image"[^>]*>([\s\S]*?)<\/a>/, '<div class="product-image">$1</div>')
    .replace(/<h3>[\s\S]*?<\/h3>/, () => `<h1>${esc(p.name)}</h1>`);
  write(productPath(p), {
    title: `${p.name}${available ? " – Lagos Delivery" : ""} | Chow Republic`,
    description: available
      ? `${p.description} ${price}, delivered in Lagos by Chow Republic. No minimum order.`
      : `${p.description} Currently out of stock at Chow Republic, Lagos.`,
    image: p.photo,
    data: [trail.data, {
      "@type": "Product", name: p.name, sku: p.id, description: p.description, image: url("/" + p.photo),
      offers: { "@type": "Offer", url: url(productPath(p)), price: p.price, priceCurrency: "NGN",
        availability: `https://schema.org/${available ? "InStock" : "OutOfStock"}` }
    }],
    main: `
  <section class="section product-page">
    <div class="container">
      ${trail.html}
      <div class="product-detail">${detail}</div>
      ${deliveryHtml}
      ${related.length ? `<h2>More in ${esc(p.category)}</h2>\n      <div class="product-grid">${related.map(o => card(o)).join("")}</div>` : ""}
    </div>
  </section>`
  });
}

const paths = ["/", "/shop.html", ...CATEGORIES.map(categoryPath), ...PRODUCTS.map(productPath)];
fs.writeFileSync(OUT + "/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(p => `  <url><loc>${url(p)}</loc></url>`).join("\n")}
</urlset>
`);
console.log(`Built ${PRODUCTS.length} product pages and ${CATEGORIES.length} category pages into ${OUT}/`);

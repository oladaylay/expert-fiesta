// Featured products (index.html) — names and prices come from products.js so they never go stale.
const featured = document.getElementById('featuredGrid');
if (featured) {
  featured.innerHTML = [
    'platter-20pc-chicken', 'smoked-chicken-pack', 'platter-mixed-bbq-combo', 'platter-20pc-turkey',
    'bulk-10kg-fresh-turkey', 'fresh-goat-meat-pack', 'platter-fried-plantain', 'eggs-regular', 'smoked-catfish-pack'
  ].map(getProductById).filter(p => p && p.inStock !== false).slice(0, 8).map(p =>
    `<a class="featured" href="shop.html?category=${encodeURIComponent(p.category)}">
      <img src="${p.photo}" alt="${p.name}" loading="lazy">
      <strong>${p.name}</strong>
      <span>${formatNaira(p.price)}</span>
    </a>`).join('');
}

// Contact form (index.html only) — opens a pre-filled email, no data is stored or sent anywhere.
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || '';
    const business = data.get('business') || '';
    const reachback = data.get('reachback') || '';
    const message = data.get('message') || '';

    const subject = `Enquiry from ${name}${business ? ' (' + business + ')' : ''}`;
    const body =
      `Name: ${name}\n` +
      `Business: ${business}\n` +
      `Reach me at: ${reachback}\n\n` +
      `Message:\n${message}`;

    window.location.href =
      `mailto:republicchow@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

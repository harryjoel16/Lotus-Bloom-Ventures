const PRODUCTS = [
  { id: 1, name: "Voltic (bag of 30)", category: "Water", price: 27, hue: 270, image: "images/voltic.jpg", featured: true, description: "So refreshing." },
  { id: 2, name: "Bel-Aqua Water (15 x 750ml)", category: "Water", price: 33, hue: 280, image: "images/belaqua-750ml.jpg", featured: true, description: "Mineral water value pack." },
  { id: 3, name: "Bel-Aqua Water (15 x 500ml)", category: "Water", price: 40, hue: 290, image: "images/belaqua-500ml.jpg  ", featured: true, description: "Mineral water value pack." },
  { id: 4, name: "Bel-Cola (pack of 12)", category: "Beverages", price: 42, hue: 320, image: "images/bel-cola.jpg", featured: true, description: "Classic soft drink." },
  { id: 5, name: "Sprite (pack of 12)", category: "Beverages", price: 60, hue: 300, image: "images/sprite.jpg", featured: false, description: "Lemon-lime soft drink." },
  { id: 6, name: "Lipton Ice Tea (pack of 12)", category: "Beverages", price: 96, hue: 310, image: "images/Lipton.jpg", featured: false, description: "Refreshing iced tea." },
  { id: 7, name: "Rush Energy Drink (pack of 12)", category: "Beverages", price: 84, hue: 330, image: "images/rush.jpg", featured: false, description: "Ghana's popular energy drink." }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GH₵" + n.toFixed(2);
}

function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3>${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
`script src="js/carts.js"></script`
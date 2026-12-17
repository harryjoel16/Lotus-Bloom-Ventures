document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("featured-grid").innerHTML =
    PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");

  document.getElementById("category-grid").innerHTML = CATEGORIES.map(cat => {
    const sample = PRODUCTS.find(p => p.category === cat);
    return `<a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--h:${sample.hue}">${cat}</a>`;
  }).join("");
});
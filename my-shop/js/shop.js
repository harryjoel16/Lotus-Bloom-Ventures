document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("product-grid");
  const search = document.getElementById("search");
  const sort = document.getElementById("sort");
  const filters = document.getElementById("filters");
  const count = document.getElementById("result-count");

  const wanted = new URLSearchParams(location.search).get("category");
  let active = CATEGORIES.includes(wanted) ? wanted : "All";

  filters.innerHTML = ["All", ...CATEGORIES]
    .map(c => `<button class="chip" data-category="${c}">${c}</button>`).join("");

  function render() {
    const term = search.value.trim().toLowerCase();
    const list = PRODUCTS.filter(p =>
      (active === "All" || p.category === active) &&
      p.name.toLowerCase().includes(term));

    const sorters = {
      featured: (a, b) => b.featured - a.featured || a.id - b.id,
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name)
    };
    list.sort(sorters[sort.value]);

    filters.querySelectorAll(".chip").forEach(chip =>
      chip.classList.toggle("active", chip.dataset.category === active));

    count.textContent = `${list.length} item(s)`;
    grid.innerHTML = list.length ? list.map(productCard).join("") : "<p>No products found.</p>";
  }

  filters.addEventListener("click", e => {
    const chip = e.target.closest("[data-category]");
    if (!chip) return;
    active = chip.dataset.category;
    render();
  });
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  render();
});

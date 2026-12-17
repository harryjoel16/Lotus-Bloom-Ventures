const CART_KEY = "lotus-bloom-cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || {};
}

function changeQty(id, amount) {
  const cart = getCart();
  cart[id] = (cart[id] || 0) + amount;
  if (cart[id] <= 0) delete cart[id];
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

function cartEntries() {
  return Object.entries(getCart())
    .map(([id, qty]) => ({ product: PRODUCTS.find(p => p.id === Number(id)), qty }))
    .filter(e => e.product);
}

function cartTotal() {
  return cartEntries().reduce((sum, e) => sum + e.product.price * e.qty, 0);
}

function renderCart() {
  const entries = cartEntries();
  document.querySelector("[data-cart-count]").textContent =
    entries.reduce((sum, e) => sum + e.qty, 0);
  document.getElementById("cart-total").textContent = formatPrice(cartTotal());
  document.getElementById("cart-items").innerHTML = entries.length
    ? entries.map(({ product: p, qty }) => `
        <li class="cart-item">
          <span class="cart-info">${p.name}<br>${formatPrice(p.price)}</span>
          <button class="qty" data-qty="${p.id}" data-delta="-1">−</button>
          <span>${qty}</span>
          <button class="qty" data-qty="${p.id}" data-delta="1">+</button>
        </li>`).join("")
    : "<li>Your cart is empty.</li>";
}

document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) {
    changeQty(add.dataset.add, 1);
    document.body.classList.add("cart-open");
  }
  const qty = e.target.closest("[data-qty]");
  if (qty) changeQty(qty.dataset.qty, Number(qty.dataset.delta));

  if (e.target.closest("[data-cart-open]")) document.body.classList.add("cart-open");
  if (e.target.closest("[data-cart-close]")) document.body.classList.remove("cart-open");
  if (e.target.closest(".nav-toggle")) document.querySelector(".nav-links").classList.toggle("open");

  if (e.target.closest("[data-checkout]") && cartEntries().length) {
    const lines = cartEntries().map(x => `${x.qty} x ${x.product.name}`).join("\n");
    const message = `Hello, I would like to order:\n${lines}\nTotal: ${formatPrice(cartTotal())}`;
    window.open(`https://wa.me/233275785403?text=${encodeURIComponent(message)}`, "_blank");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  document.getElementById("year").textContent = new Date().getFullYear();
});
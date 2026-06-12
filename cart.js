/* ===================================================
   MEGADEATH — Carrito de Compras
=================================================== */

let cart = JSON.parse(localStorage.getItem("megadeath_cart") || "[]");

/* ---- Persistencia ---- */
function saveCart() {
  localStorage.setItem("megadeath_cart", JSON.stringify(cart));
}

/* ---- Agregar al carrito ---- */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1, image: product.image });
  }
  saveCart();
  updateCartUI();
  showToast(`✓ ${product.name} agregado al carrito`);
}

/* ---- Cambiar cantidad ---- */
function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  updateCartUI();
}

/* ---- Eliminar del carrito ---- */
function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
  showToast("Producto eliminado del carrito");
}

/* ---- Vaciar carrito ---- */
function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  showToast("Carrito vaciado");
}

/* ---- Calcular totales ---- */
function getCartTotals() {
  const subtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const total = subtotal; // Agregar lógica de envío aquí si se necesita
  return { subtotal, total };
}

/* ---- Actualizar UI del carrito ---- */
function updateCartUI() {
  const count = cart.reduce((a, i) => a + i.qty, 0);

  // Badge de cantidad
  const badge = document.getElementById("cartCount");
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  }

  // Lista de items
  const itemsEl = document.getElementById("cartItems");
  const footerEl = document.getElementById("cartFooter");
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="cart-empty">Tu carrito está vacío.</p>`;
    if (footerEl) footerEl.style.display = "none";
    return;
  }

  itemsEl.innerHTML = cart.map(item => {
    const imgHTML = item.image
      ? `<img class="ci-img" src="${item.image}" alt="${item.name}" />`
      : `<div class="ci-img" style="display:flex;align-items:center;justify-content:center;background:var(--gray-100);">
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gray-500)" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
         </div>`;
    return `
      <div class="cart-item">
        ${imgHTML}
        <div class="ci-info">
          <div class="ci-name">${item.name}</div>
          <div class="ci-price">${formatPrice(item.price)} c/u</div>
        </div>
        <div class="ci-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <button class="ci-remove" onclick="removeFromCart(${item.id})" title="Eliminar">×</button>
      </div>
    `;
  }).join("");

  // Totales
  const { subtotal, total } = getCartTotals();
  const subtotalEl = document.getElementById("cartSubtotal");
  const totalEl = document.getElementById("cartTotal");
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (totalEl) totalEl.textContent = formatPrice(total);
  if (footerEl) footerEl.style.display = "flex";
}

/* ---- Abrir / Cerrar carrito ---- */
function openCart() {
  document.getElementById("cartSidebar")?.classList.add("open");
  document.getElementById("cartOverlay")?.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cartSidebar")?.classList.remove("open");
  document.getElementById("cartOverlay")?.classList.remove("show");
  document.body.style.overflow = "";
}

/* ---- Toast ---- */
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 3000);
}

/* ---- Eventos del carrito ---- */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("cartBtn")?.addEventListener("click", openCart);
  document.getElementById("cartClose")?.addEventListener("click", closeCart);
  document.getElementById("cartOverlay")?.addEventListener("click", closeCart);
  document.getElementById("clearCartBtn")?.addEventListener("click", clearCart);
  updateCartUI();
});

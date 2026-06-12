/* ===================================================
   MEGADEATH — Catálogo de Productos
   Agregar, editar o eliminar productos aquí.
   Para cada producto, el campo "image" debe ser la
   ruta a la imagen (ej: "images/product-001.jpg")
   Si image es null, se muestra un placeholder.
=================================================== */

const PRODUCTS = [
  /* ─── ENVASES ─────────────────────────────────── */
  {
    id: 1,
    name: "Bidón 20 Litros",
    category: "envases",
    catLabel: "Envases",
    price: 4500,
    priceOld: null,
    description: "Bidón de plástico de alta densidad, apto para almacenamiento de agua y líquidos. Tapa con rosca hermética.",
    image: null,
    /* IMAGEN: image: "images/bidon-20l.jpg" — Tamaño recomendado: 400x300px */
    badge: null
  },
  {
    id: 2,
    name: "Botella PET 1 Litro",
    category: "envases",
    catLabel: "Envases",
    price: 350,
    priceOld: null,
    description: "Botella transparente PET de 1 litro. Ideal para envasado de bebidas, agua y líquidos de uso doméstico.",
    image: null,
    /* IMAGEN: image: "images/botella-pet-1l.jpg" — Tamaño recomendado: 400x300px */
    badge: "new"
  },
  {
    id: 3,
    name: "Recipiente Hermético 5 L",
    category: "envases",
    catLabel: "Envases",
    price: 2200,
    priceOld: 2800,
    description: "Recipiente hermético de polipropileno con cierre de seguridad. Apto para alimentos. Resistente a impactos.",
    image: null,
    /* IMAGEN: image: "images/recipiente-5l.jpg" — Tamaño recomendado: 400x300px */
    badge: "offer"
  },
  {
    id: 4,
    name: "Tarro Industrial 10 L",
    category: "envases",
    catLabel: "Envases",
    price: 3800,
    priceOld: null,
    description: "Tarro de uso industrial para líquidos y sólidos. Con asa reforzada y tapa con traba de seguridad.",
    image: null,
    /* IMAGEN: image: "images/tarro-industrial-10l.jpg" — Tamaño recomendado: 400x300px */
    badge: null
  },

  /* ─── PRODUCTOS PLÁSTICOS ──────────────────────── */
  {
    id: 5,
    name: "Cajón Apilable 50 L",
    category: "plasticos",
    catLabel: "Productos Plásticos",
    price: 5200,
    priceOld: null,
    description: "Cajón de polipropileno apilable, ideal para logística, almacenamiento y depósito. Alta resistencia.",
    image: null,
    /* IMAGEN: image: "images/cajon-apilable.jpg" — Tamaño recomendado: 400x300px */
    badge: null
  },
  {
    id: 6,
    name: "Paleta Plástica 1200x1000",
    category: "plasticos",
    catLabel: "Productos Plásticos",
    price: 18000,
    priceOld: null,
    description: "Paleta (pallet) plástica de alta resistencia. Soporta hasta 1500 kg estáticos. Reutilizable y lavable.",
    image: null,
    /* IMAGEN: image: "images/paleta-plastica.jpg" — Tamaño recomendado: 400x300px */
    badge: null
  },
  {
    id: 7,
    name: "Organizador de Gavetas",
    category: "plasticos",
    catLabel: "Productos Plásticos",
    price: 8500,
    priceOld: 10200,
    description: "Sistema modular de gavetas plásticas para organización de talleres, depósitos y oficinas. 12 gavetas.",
    image: null,
    /* IMAGEN: image: "images/organizador-gavetas.jpg" — Tamaño recomendado: 400x300px */
    badge: "offer"
  },
  {
    id: 8,
    name: "Maceta Jardín N°18",
    category: "plasticos",
    catLabel: "Productos Plásticos",
    price: 1200,
    priceOld: null,
    description: "Maceta plástica resistente a rayos UV. Ideal para interior y exterior. Disponible en varios colores.",
    image: null,
    /* IMAGEN: image: "images/maceta-18.jpg" — Tamaño recomendado: 400x300px */
    badge: null
  },
  {
    id: 9,
    name: "Cesto de Residuos 60 L",
    category: "plasticos",
    catLabel: "Productos Plásticos",
    price: 2800,
    priceOld: null,
    description: "Cesto de basura de 60 litros con pedal y tapa. Material polipropileno de primera calidad. Color a elección.",
    image: null,
    /* IMAGEN: image: "images/cesto-60l.jpg" — Tamaño recomendado: 400x300px */
    badge: "new"
  },

  /* ─── MOBILIARIO ESCOLAR ───────────────────────── */
  {
    id: 10,
    name: "Silla Escolar Infantil",
    category: "mobiliario",
    catLabel: "Mobiliario Escolar",
    price: 6500,
    priceOld: 8500,
    description: "Silla escolar de polipropileno color azul. Ergonómica, resistente y apilable. Apta para niños de 3 a 8 años.",
    image: null,
    /* IMAGEN: image: "images/silla-escolar-infantil.jpg" — Tamaño recomendado: 400x300px */
    badge: "offer"
  },
  {
    id: 11,
    name: "Mesa Escolar Rectangular",
    category: "mobiliario",
    catLabel: "Mobiliario Escolar",
    price: 12000,
    priceOld: 15000,
    description: "Mesa para aula escolar con estructura reforzada, tapa de plástico ABS de alta resistencia. Para 4 alumnos.",
    image: null,
    /* IMAGEN: image: "images/mesa-escolar.jpg" — Tamaño recomendado: 400x300px */
    badge: "offer"
  },
  {
    id: 12,
    name: "Banco de Jardín",
    category: "mobiliario",
    catLabel: "Mobiliario Escolar",
    price: 9800,
    priceOld: null,
    description: "Banco plástico para espacios exteriores de colegios. Resistente al agua y rayos UV. Sin mantenimiento.",
    image: null,
    /* IMAGEN: image: "images/banco-jardin.jpg" — Tamaño recomendado: 400x300px */
    badge: null
  },
  {
    id: 13,
    name: "Estantería Modular Escolar",
    category: "mobiliario",
    catLabel: "Mobiliario Escolar",
    price: 22000,
    priceOld: null,
    description: "Estantería plástica de 5 niveles para bibliotecas y aulas. Fácil armado, sin herramientas. Lavable.",
    image: null,
    /* IMAGEN: image: "images/estanteria-escolar.jpg" — Tamaño recomendado: 400x300px */
    badge: "new"
  }
];

/* Productos en oferta (se muestran en la sección Ofertas) */
const OFFER_PRODUCTS = PRODUCTS.filter(p => p.badge === "offer");

/* Formatear precio en pesos argentinos */
function formatPrice(amount) {
  return "$" + amount.toLocaleString("es-AR");
}

/* Generar HTML de una tarjeta de producto */
function buildProductCard(product, extraClass = "") {
  const badgeHTML = product.badge
    ? `<span class="product-badge ${product.badge === 'offer' ? 'badge-offer' : 'badge-new'}">${product.badge === 'offer' ? '% Oferta' : '✦ Nuevo'}</span>`
    : "";

  const imageHTML = product.image
    ? `<img src="${product.image}" alt="${product.name}" loading="lazy" />`
    : `<div class="product-img-placeholder-card">
         <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
         <span>Imagen del producto<br/><small>400 × 300 px</small></span>
       </div>`;

  const oldPriceHTML = product.priceOld
    ? `<span class="price-old">${formatPrice(product.priceOld)}</span>`
    : "";

  return `
    <div class="product-card animate-in ${extraClass}" data-category="${product.category}" data-id="${product.id}">
      <div class="product-img-wrap">
        ${imageHTML}
        ${badgeHTML}
      </div>
      <div class="product-body">
        <span class="product-cat">${product.catLabel}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <div class="product-price">
            ${oldPriceHTML}
            <span class="price-current">${formatPrice(product.price)}</span>
          </div>
          <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            Agregar
          </button>
        </div>
      </div>
    </div>
  `;
}

/* Renderizar grilla de productos */
function renderProducts(filter = "all") {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  const list = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  grid.innerHTML = list.map(p => buildProductCard(p)).join("");
  initAnimations();
}

/* Renderizar ofertas */
function renderOffers() {
  const grid = document.getElementById("offersGrid");
  if (!grid) return;
  grid.innerHTML = OFFER_PRODUCTS.map(p => buildProductCard(p)).join("");
  initAnimations();
}

/* Filtrar productos */
function filterProducts(cat) {
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach(b => b.classList.toggle("active", b.dataset.filter === cat));
  renderProducts(cat);
}

/* Init animations (Intersection Observer) */
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll(".animate-in:not(.visible)").forEach(el => observer.observe(el));
}

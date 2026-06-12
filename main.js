/* ===================================================
   MEGADEATH — JS Principal
=================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ── Navbar scroll ── */
  const navbar = document.getElementById("navbar");
  function handleScroll() {
    navbar?.classList.toggle("scrolled", window.scrollY > 40);
    // Active nav link por sección visible
    const sections = ["inicio","nosotros","productos","ofertas","contacto"];
    let current = "";
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 120) current = id;
    });
    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ── Hamburger ── */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  hamburger?.addEventListener("click", () => {
    navLinks?.classList.toggle("open");
    const open = navLinks?.classList.contains("open");
    hamburger.setAttribute("aria-expanded", String(open));
    // Animate spans
    const spans = hamburger.querySelectorAll("span");
    if (open) {
      spans[0].style.cssText = "transform: translateY(7px) rotate(45deg)";
      spans[1].style.cssText = "opacity: 0; transform: scaleX(0)";
      spans[2].style.cssText = "transform: translateY(-7px) rotate(-45deg)";
    } else {
      spans.forEach(s => s.style.cssText = "");
    }
  });

  // Cerrar menu al hacer click en un link
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks?.classList.remove("open");
      hamburger?.querySelectorAll("span").forEach(s => s.style.cssText = "");
    });
  });

  /* ── Renderizar productos y ofertas ── */
  renderProducts("all");
  renderOffers();

  /* ── Filtros de categoría ── */
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      filterProducts(btn.dataset.filter);
    });
  });

  /* ── Intersection Observer para animaciones ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".mvv-card, .contact-card, .timeline-item").forEach(el => {
    el.classList.add("animate-in");
    observer.observe(el);
  });

  /* ── Formulario de contacto ── */
  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const mensaje = form.mensaje.value.trim();

    // Limpiar errores previos
    ["nombre","email","mensaje"].forEach(f => {
      form[f].classList.remove("error");
    });
    document.getElementById("errorNombre").textContent = "";
    document.getElementById("errorEmail").textContent = "";
    document.getElementById("errorMensaje").textContent = "";

    if (!nombre || nombre.length < 2) {
      form.nombre.classList.add("error");
      document.getElementById("errorNombre").textContent = "El nombre es obligatorio.";
      valid = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      form.email.classList.add("error");
      document.getElementById("errorEmail").textContent = "Ingresá un email válido.";
      valid = false;
    }
    if (!mensaje || mensaje.length < 10) {
      form.mensaje.classList.add("error");
      document.getElementById("errorMensaje").textContent = "El mensaje debe tener al menos 10 caracteres.";
      valid = false;
    }

    if (!valid) return;

    // Simular envío
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    btn.textContent = "Enviando...";
    setTimeout(() => {
      form.reset();
      btn.disabled = false;
      btn.textContent = "Enviar Mensaje";
      const success = document.getElementById("formSuccess");
      if (success) {
        success.style.display = "block";
        setTimeout(() => success.style.display = "none", 5000);
      }
      showToast("✓ Mensaje enviado correctamente");
    }, 1200);
  });

  /* ── Smooth scroll para anclas ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

});

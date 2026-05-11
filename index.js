/**
 * FanMeet — interacciones: navbar, menú móvil, reveal on scroll, formulario de contacto
 */

(function () {
  "use strict";

  /* ---------- Navbar: fondo al scroll ---------- */
  const header = document.getElementById("siteHeader");
  const scrollThreshold = 24;

  function updateHeader() {
    if (!header) return;
    if (window.scrollY > scrollThreshold) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* ---------- Parallax suave (hero) + movimiento orgánico ---------- */
  const heroSection = document.getElementById("inicio");

  function parallaxScroll() {
    if (!heroSection) return;
    var rect = heroSection.getBoundingClientRect();
    var inView = rect.bottom > 0 && rect.top < window.innerHeight;
    if (!inView) return;
    var p = Math.min(1, Math.max(0, 1 - rect.top / (rect.height + window.innerHeight)));
    var y = (p - 0.35) * 42;
    heroSection.style.setProperty("--sy", y.toFixed(1) + "px");
  }

  window.addEventListener("scroll", parallaxScroll, { passive: true });
  parallaxScroll();

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (heroSection && !reduceMotion.matches) {
    heroSection.addEventListener(
      "mousemove",
      function (e) {
        var r = heroSection.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width - 0.5) * 18;
        var y = ((e.clientY - r.top) / r.height - 0.5) * 14;
        heroSection.style.setProperty("--mx", x.toFixed(2) + "px");
        heroSection.style.setProperty("--my", y.toFixed(2) + "px");
      },
      { passive: true }
    );
  }

  /* ---------- Menú móvil ---------- */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = navMenu ? navMenu.querySelectorAll("a") : [];

  function closeNav() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.remove("is-open");
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function openNav() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.add("is-open");
    navMenu.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      if (navMenu.classList.contains("is-open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 768px)").matches) {
          closeNav();
        }
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        closeNav();
      }
    });
  }

  /* ---------- Reveal on scroll (fade in) ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Año en footer ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Formulario de contacto ---------- */
  const form = document.getElementById("contactForm");
  const successEl = document.getElementById("formSuccess");

  const errNombre = document.getElementById("errorNombre");
  const errEmail = document.getElementById("errorEmail");
  const errMensaje = document.getElementById("errorMensaje");

  function clearErrors() {
    if (errNombre) errNombre.textContent = "";
    if (errEmail) errEmail.textContent = "";
    if (errMensaje) errMensaje.textContent = "";
  }

  function isValidEmail(value) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(value).trim());
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();

      if (successEl) {
        successEl.hidden = true;
      }

      var nombre = document.getElementById("nombre");
      var email = document.getElementById("email");
      var mensaje = document.getElementById("mensaje");

      var nameVal = nombre ? nombre.value.trim() : "";
      var emailVal = email ? email.value.trim() : "";
      var msgVal = mensaje ? mensaje.value.trim() : "";

      var valid = true;

      if (!nameVal) {
        if (errNombre) errNombre.textContent = "Ingresá tu nombre.";
        valid = false;
      }

      if (!emailVal) {
        if (errEmail) errEmail.textContent = "Ingresá tu email.";
        valid = false;
      } else if (!isValidEmail(emailVal)) {
        if (errEmail) errEmail.textContent = "Ingresá un email válido.";
        valid = false;
      }

      if (!msgVal) {
        if (errMensaje) errMensaje.textContent = "Escribí un mensaje.";
        valid = false;
      }

      if (!valid) {
        return;
      }

      /* Éxito simulado (sin backend) */
      form.reset();
      if (successEl) {
        successEl.hidden = false;
        successEl.focus({ preventScroll: true });
      }
    });
  }
})();

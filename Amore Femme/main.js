/* ============================================================
   AMORÉ FEMME — main.js
   Carousel | Nav | Scroll effects | Form | Reveal animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // -------------------------------------------------------
  // 1. NAV: sticky scroll effect
  // -------------------------------------------------------
  const header = document.querySelector('.header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  });

  // -------------------------------------------------------
  // 2. NAV: hamburger menu mobile
  // -------------------------------------------------------
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Cerrar menú al hacer click en un link
    navMenu.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', false);
      });
    });
  }

  // -------------------------------------------------------
  // 3. CAROUSEL HERO
  // -------------------------------------------------------
  const track    = document.getElementById('carouselTrack');
  const prevBtn  = document.getElementById('prevBtn');
  const nextBtn  = document.getElementById('nextBtn');
  const dots     = document.querySelectorAll('.hero__dot');

  if (track && dots.length > 0) {
    let currentIndex = 0;
    const total = dots.length;
    let autoPlayTimer;

    const goTo = (index) => {
      currentIndex = (index + total) % total;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, i) => {
        dot.classList.toggle('hero__dot--active', i === currentIndex);
      });
    };

    const startAutoPlay = () => {
      autoPlayTimer = setInterval(() => goTo(currentIndex + 1), 4500);
    };

    const resetAutoPlay = () => {
      clearInterval(autoPlayTimer);
      startAutoPlay();
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => { goTo(currentIndex - 1); resetAutoPlay(); });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => { goTo(currentIndex + 1); resetAutoPlay(); });
    }

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        goTo(parseInt(dot.dataset.index, 10));
        resetAutoPlay();
      });
    });

    // Swipe táctil
    let startX = 0;
    track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        goTo(diff > 0 ? currentIndex + 1 : currentIndex - 1);
        resetAutoPlay();
      }
    });

    startAutoPlay();
  }

  // -------------------------------------------------------
  // 4. REVEAL ANIMATIONS (Intersection Observer)
  // -------------------------------------------------------
  const reveals = document.querySelectorAll(
    '.catalog__header, .product-card, .about__content, .faq__item, .contact__info, .contact__form'
  );

  reveals.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // -------------------------------------------------------
  // 5. FORMULARIO DE CONTACTO
  // -------------------------------------------------------
  const form     = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombre  = form.nombre.value.trim();
      const email   = form.email.value.trim();
      const mensaje = form.mensaje.value.trim();

      if (!nombre || !email || !mensaje) {
        showFeedback('Por favor completá todos los campos obligatorios.', false);
        return;
      }

      if (!isValidEmail(email)) {
        showFeedback('El email ingresado no es válido.', false);
        return;
      }

      // Armar mensaje para WhatsApp como fallback (sin backend)
      const wa = `https://wa.me/54XXXXXXXXXX?text=${encodeURIComponent(
        `Hola! Me contacto desde la web.\n\nNombre: ${nombre}\nEmail: ${email}\nMensaje: ${mensaje}`
      )}`;

      showFeedback('¡Gracias! Te redirigimos a WhatsApp para finalizar el contacto.', true);

      setTimeout(() => {
        window.open(wa, '_blank', 'noopener,noreferrer');
        form.reset();
        if (feedback) feedback.textContent = '';
      }, 1800);
    });
  }

  function showFeedback(msg, isSuccess) {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.className = isSuccess ? 'form__feedback form__feedback--success' : 'form__feedback';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // -------------------------------------------------------
  // 6. NAV: smooth scroll con offset por el header fijo
  // -------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

});

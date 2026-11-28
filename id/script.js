// Año dinámico en el footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Marcar el enlace de navegación activo según la página actual
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('[data-nav]').forEach((link) => {
  const linkPage = link.getAttribute('href');
  link.classList.toggle('is-active', linkPage === currentPage);
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Fondo global: rotación + parallax al hacer scroll (todas las páginas) ----------
const pageBgSvg = document.querySelector('.page-bg svg');
let ticking = false;

const updatePageBg = () => {
  if (pageBgSvg) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    const angle = window.scrollY * 0.035;
    const drift = progress * 60;
    const scale = 1 + progress * 0.12;

    pageBgSvg.style.transform =
      `translate(-50%, calc(-50% + ${drift}px)) rotate(${angle}deg) scale(${scale})`;
  }
  ticking = false;
};

if (!prefersReducedMotion && pageBgSvg) {
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updatePageBg);
        ticking = true;
      }
    },
    { passive: true }
  );
  updatePageBg();
}

// ---------- Transición en las letras de los títulos ----------
const splitLetters = (el) => {
  const text = el.textContent;
  el.textContent = '';
  const words = text.trim().split(' ');

  words.forEach((word, wIndex) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'word';

    [...word].forEach((char, cIndex) => {
      const letterSpan = document.createElement('span');
      letterSpan.className = 'letter';
      letterSpan.textContent = char;
      letterSpan.style.setProperty('--i', wIndex * 4 + cIndex);
      wordSpan.appendChild(letterSpan);
    });

    el.appendChild(wordSpan);
    if (wIndex < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
};

const animatedTitles = document.querySelectorAll('[data-animate="letters"]');

if (animatedTitles.length) {
  animatedTitles.forEach(splitLetters);

  if (prefersReducedMotion) {
    animatedTitles.forEach((el) => el.classList.add('is-visible'));
  } else {
    const titleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            titleObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    animatedTitles.forEach((el) => titleObserver.observe(el));
  }
}

// ---------- Botones: efecto magnético + ripple al hacer clic ----------
const buttons = document.querySelectorAll('.btn-primary');

buttons.forEach((btn) => {
  if (!prefersReducedMotion) {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${relX * 0.18}px, ${relY * 0.35}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  }

  btn.addEventListener('click', (e) => {
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);

    ripple.className = 'btn-ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// ---------- Formulario de contacto (sin backend) ----------
const form = document.getElementById('contactForm');
if (form) {
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const mensaje = form.mensaje.value.trim();

    if (!nombre || !email || !mensaje) {
      status.textContent = 'Completa todos los campos antes de enviar.';
      return;
    }

    status.textContent = `Gracias, ${nombre}. Tu mensaje fue registrado y te responderemos pronto.`;
    form.reset();
  });
}

(function () {
  // ---- Filtros ----
  const filterButtons = document.querySelectorAll('.gallery-filter');
  const items = document.querySelectorAll('.gallery-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const filter = btn.dataset.filter;
      items.forEach((item) => {
        const match = filter === 'todos' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });

  // ---- Lightbox ----
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  items.forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').getAttribute('src');
      const alt = item.querySelector('img').getAttribute('alt');
      lightboxImg.setAttribute('src', src);
      lightboxImg.setAttribute('alt', alt);
      lightbox.classList.add('is-open');
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('is-open');
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
})();
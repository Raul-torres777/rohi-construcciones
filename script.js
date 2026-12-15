// ROHI Construcciones — Interactividad y Cotizador Directo WhatsApp
(function () {
  const WA_NUMBER = '528126405944';

  // 1. Año actual en footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Navbar con sombra al hacer scroll
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 3. Menú móvil
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
  }

  // 4. Palabras rotatorias en el Hero (inspiradas en el brochure oficial)
  const rotatingWordEl = document.getElementById('hero-rotating-word');
  if (rotatingWordEl) {
    const words = ['SUEÑOS', 'OPORTUNIDADES', 'CONFIANZA', 'HOGARES', 'FUTUROS'];
    let idx = 0;
    setInterval(() => {
      rotatingWordEl.classList.add('fading');
      setTimeout(() => {
        idx = (idx + 1) % words.length;
        rotatingWordEl.textContent = words[idx];
        rotatingWordEl.classList.remove('fading');
      }, 280);
    }, 2600);
  }

  // 5. Animación reveal al hacer scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  // 6. Botones de pilares y especialidades -> pre-llenan el cotizador y hacen scroll
  const serviceSelect = document.getElementById('q-service');
  const specInput = document.getElementById('q-spec');
  const contactSection = document.getElementById('contacto');
  const nameInput = document.getElementById('q-name');

  document.querySelectorAll('.pillar-link[data-service]').forEach(btn => {
    btn.addEventListener('click', () => {
      const srv = btn.getAttribute('data-service');
      if (serviceSelect && srv) serviceSelect.value = srv;
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => nameInput && nameInput.focus(), 550);
    });
  });

  document.querySelectorAll('.spec-pill[data-spec]').forEach(pill => {
    pill.addEventListener('click', () => {
      const spec = pill.getAttribute('data-spec');
      if (specInput && spec) {
        const current = specInput.value.trim();
        if (!current) {
          specInput.value = spec;
        } else if (!current.toLowerCase().includes(spec.toLowerCase())) {
          specInput.value = `${current}, ${spec}`;
        }
      }
      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => nameInput && nameInput.focus(), 550);
    });
  });

  // 7. Envío de formulario directo a WhatsApp oficial (81 2640 5944)
  const quoteForm = document.getElementById('rohi-quote-form');
  if (quoteForm) {
    quoteForm.addEventListener('submit', evt => {
      evt.preventDefault();
      const name = (document.getElementById('q-name')?.value || '').trim();
      const sector = (document.getElementById('q-sector')?.value || '').trim();
      const service = (document.getElementById('q-service')?.value || '').trim();
      const spec = (document.getElementById('q-spec')?.value || '').trim();
      const details = (document.getElementById('q-details')?.value || '').trim();

      if (!name || !details) return;

      const lines = [
        'Hola *ROHI Construcciones*, solicito una cotización desde su sitio web:',
        '',
        `*Nombre:* ${name}`,
        `*Tipo de espacio:* ${sector}`,
        `*Servicio principal:* ${service}`
      ];
      if (spec) lines.push(`*Especialidad:* ${spec}`);
      lines.push(`*Detalles del proyecto:* ${details}`);

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();

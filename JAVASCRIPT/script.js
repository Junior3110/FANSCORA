// script.js - interacciones accesibles y animaciones ligeras
document.addEventListener('DOMContentLoaded', () => {
  // Nav toggle accesible
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  // Año dinámico
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Botones "Preguntar" rellenan formulario y hacen scroll
  document.querySelectorAll('[data-action="inquire"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ref = btn.getAttribute('data-ref') || '';
      const eventInput = document.getElementById('event');
      if (eventInput) {
        eventInput.value = ref ? `Referencia: ${ref}` : '';
        eventInput.focus();
        document.getElementById('contact').scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // Form: validación ligera + envío simulado (sustituir por fetch a API real)
  const form = document.querySelector('.contact-form');
  const status = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const name = form.querySelector('[name="name"]');
      const contact = form.querySelector('[name="contact_method"]');
      const handle = form.querySelector('[name="handle"]');

      if (!name.value.trim() || !contact.value || !handle.value.trim()) {
        status.textContent = 'Por favor completa los campos obligatorios.';
        status.style.color = '#ff8a80';
        name.focus();
        return;
      }

      status.textContent = 'Enviando…';
      status.style.color = '#a8b3c7';

      // Simulación -> Reemplazar por fetch('/api/inquiry', {method:'POST', body: new FormData(form)})
      setTimeout(() => {
        status.textContent = '¡Listo! Te contactamos pronto por el medio seleccionado.';
        status.style.color = '#7bed9f';
        form.reset();
      }, 900);
    });
  }

  // Botón de WhatsApp: prepara mensaje corto y abre chat
  const waBtn = document.getElementById('contact-whatsapp');
  if (waBtn) {
    waBtn.addEventListener('click', () => {
      const name = document.getElementById('name').value || 'Hola';
      const eventVal = document.getElementById('event').value || '';
      const handle = document.getElementById('handle').value || '';
      const text = `${name} - Solicito info sobre: ${eventVal}. Contacto: ${handle}`;
      const encoded = encodeURIComponent(text);
      // Cambia el número por el oficial
      window.open(`https://wa.me/573000000000?text=${encoded}`, '_blank', 'noopener');
    });
  }

  // IntersectionObserver para "reveal" animations (respetando prefers-reduced-motion)
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12});

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else {
    // Si prefiere reducir movimiento, mostrar todo directamente
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }
});
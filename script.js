const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.site-nav a');

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formStatus = document.getElementById('form-status');

// Menú móvil: abrir/cerrar y reflejar estado ARIA.
function toggleMenu(forceState) {
  const isOpen = typeof forceState === 'boolean' ? forceState : !siteNav.classList.contains('is-open');
  siteNav.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
}

menuToggle.addEventListener('click', () => toggleMenu());

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) toggleMenu(false);
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) toggleMenu(false);
});

// Filtros de proyectos por categoría.
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove('is-active'));
    button.classList.add('is-active');

    projectCards.forEach((card) => {
      const matches = selectedCategory === 'all' || card.dataset.category === selectedCategory;
      card.hidden = !matches;
    });
  });
});

// Lightbox para ampliar imágenes de proyectos.
function openLightbox(src, alt, caption) {
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightboxCaption.textContent = caption;
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}

projectCards.forEach((card) => {
  const image = card.querySelector('img');
  const caption = card.querySelector('figcaption')?.textContent ?? '';

  image.addEventListener('click', () => {
    openLightbox(image.src, image.alt, caption);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
});

// Validación accesible del formulario en tiempo real.
const validations = {
  name: {
    input: nameInput,
    errorId: 'name-error',
    validate: (value) => value.trim().length > 0,
    message: 'El nombre es obligatorio.',
  },
  email: {
    input: emailInput,
    errorId: 'email-error',
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    message: 'Introduce un correo electrónico válido.',
  },
  message: {
    input: messageInput,
    errorId: 'message-error',
    validate: (value) => value.trim().length > 0,
    message: 'El mensaje es obligatorio.',
  },
};

function showFieldState(fieldKey) {
  const field = validations[fieldKey];
  const errorElement = document.getElementById(field.errorId);
  const isValid = field.validate(field.input.value);

  if (!isValid) {
    field.input.classList.add('invalid');
    field.input.setAttribute('aria-invalid', 'true');
    errorElement.textContent = field.message;
  } else {
    field.input.classList.remove('invalid');
    field.input.removeAttribute('aria-invalid');
    errorElement.textContent = '';
  }

  return isValid;
}

Object.keys(validations).forEach((fieldKey) => {
  const { input } = validations[fieldKey];
  input.addEventListener('input', () => {
    showFieldState(fieldKey);
    formStatus.textContent = '';
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const fieldKeys = Object.keys(validations);
  const results = fieldKeys.map((fieldKey) => showFieldState(fieldKey));
  const allValid = results.every(Boolean);

  if (!allValid) {
    formStatus.textContent = 'Revisa los campos marcados antes de enviar.';
    formStatus.style.color = '#b72a2a';
    return;
  }

  formStatus.textContent = 'Mensaje enviado correctamente. Gracias por contactar.';
  formStatus.style.color = '#0c9f7a';
  form.reset();
});

// Respaldo para navegadores sin scroll-behavior smooth.
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const targetId = anchor.getAttribute('href');
    const target = targetId ? document.querySelector(targetId) : null;

    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

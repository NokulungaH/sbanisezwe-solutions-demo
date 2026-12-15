document.documentElement.classList.add('js');

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close after choosing a link
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  // Close with Escape and return focus to the button
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
}

// Reveal-on-scroll
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Expandable service cards
// - Mouse (devices that can hover): open on hover, close when the pointer leaves.
// - Touch: tap a card to open it; tapping another card or elsewhere closes it.
// - Keyboard: the button in each heading toggles; tabbing out of a card closes it.
const expandables = [...document.querySelectorAll('.expandable')];
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');

const setCardOpen = (card, open) => {
  const btn = card.querySelector('.service-toggle');
  const panel = document.getElementById(btn.getAttribute('aria-controls'));
  btn.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
  card.classList.toggle('is-open', open);
};
const openOnly = (card) => {
  expandables.forEach((c) => setCardOpen(c, c === card));
};
const isOpen = (card) => card.classList.contains('is-open');

expandables.forEach((card) => {
  const btn = card.querySelector('.service-toggle');
  let hoverTimer;

  // Hover: short delay so sweeping the mouse across the grid doesn't flicker cards open
  card.addEventListener('mouseenter', () => {
    if (!canHover.matches) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => openOnly(card), 120);
  });
  card.addEventListener('mouseleave', () => {
    if (!canHover.matches) return;
    clearTimeout(hoverTimer);
    // stay open only if a keyboard user is focused inside the card
    if (!card.querySelector(':focus-visible')) setCardOpen(card, false);
  });

  // Click / tap / Enter / Space on the heading button
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    clearTimeout(hoverTimer);
    if (isOpen(card)) setCardOpen(card, false);
    else openOnly(card);
  });

  // Tap anywhere else on the card (not on its links or open panel)
  card.addEventListener('click', (e) => {
    if (e.target.closest('a, button, .service-more')) return;
    e.stopPropagation();
    if (canHover.matches) { openOnly(card); return; } // already open from hover; keep it open
    if (isOpen(card)) setCardOpen(card, false);
    else openOnly(card);
  });

  // Keyboard: close when focus leaves the card (unless the mouse is still over it)
  card.addEventListener('focusout', (e) => {
    if (card.contains(e.relatedTarget)) return;
    if (canHover.matches && card.matches(':hover')) return;
    setCardOpen(card, false);
  });
});

// Tap or click outside the cards closes any open card
document.addEventListener('click', (e) => {
  if (!e.target.closest('.expandable')) expandables.forEach((c) => setCardOpen(c, false));
});

// "Ask about…" and package buttons: pre-select that service in the contact form
document.querySelectorAll('[data-service]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const select = document.getElementById('service');
    if (select) select.value = btn.dataset.service;
    if (btn.dataset.service.startsWith('Website')) {
      const business = document.querySelector('input[name="type"][value="Business"]');
      if (business) business.checked = true;
    }
  });
});

// Contact form: no backend on GitHub Pages, so it opens the visitor's
// email app with the message prefilled (mailto). Swap for Formspree etc. later.
const form = document.getElementById('contact-form');
const errorEl = document.getElementById('form-error');
const CONTACT_EMAIL = 'lloyd.nzimande@sbanisezwesolutions.co.za';

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const get = (k) => String(data.get(k) || '').trim();
    const name = get('name');
    const phone = get('phone');
    const email = get('email');
    const service = get('service');
    const type = get('type');
    const message = get('message');

    let error = '';
    if (!name) error = 'Please enter your name.';
    else if (!phone && !email) error = 'Please give us a phone number or email so we can reply.';
    else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) error = 'Please enter a valid email address.';

    if (error) {
      errorEl.textContent = error;
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;

    const subject = `Website enquiry: ${service} (${type})`;
    const lines = [`Name: ${name}`];
    if (phone) lines.push(`Phone: ${phone}`);
    if (email) lines.push(`Email: ${email}`);
    lines.push(`Interested in: ${service}`, `For: ${type}`);
    if (message) lines.push('', message);
    const body = lines.join('\n');

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

const cover = document.querySelector('#cover');
const enter = document.querySelector('#enter');
const menuToggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('#nav');

enter.addEventListener('click', () => {
  document.body.classList.remove('locked');
  cover.classList.add('leaving');
  window.setTimeout(() => cover.remove(), 950);
});

cover.addEventListener('click', (event) => {
  if (event.target !== enter) enter.click();
});

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menu');
}));

const weddingDate = new Date('2027-09-25T16:00:00-03:00').getTime();
const units = [
  ['[data-days]', 86400000],
  ['[data-hours]', 3600000],
  ['[data-minutes]', 60000],
  ['[data-seconds]', 1000]
];
function updateCountdown() {
  let remaining = Math.max(0, weddingDate - Date.now());
  units.forEach(([selector, duration]) => {
    const element = document.querySelector(selector);
    element.textContent = String(Math.floor(remaining / duration)).padStart(2, '0');
    remaining %= duration;
  });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

const modals = [...document.querySelectorAll('.modal')];
let previousFocus;
function closeModal(modal) {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  previousFocus?.focus();
}
document.querySelectorAll('[data-modal-open]').forEach((button) => button.addEventListener('click', () => {
  const modal = document.getElementById(button.dataset.modalOpen);
  previousFocus = button;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
}));
modals.forEach((modal) => {
  modal.querySelector('.modal-close').addEventListener('click', () => closeModal(modal));
  modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(modal); });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') modals.filter((modal) => !modal.hidden).forEach(closeModal);
});
document.querySelector('.copy-pix').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  const feedback = button.parentElement.querySelector('.copy-feedback');
  try {
    await navigator.clipboard.writeText(button.dataset.pixKey);
    feedback.textContent = 'Chave Pix copiada.';
  } catch {
    feedback.textContent = 'Não foi possível copiar automaticamente. Selecione a chave acima.';
  }
});

const revealTargets = document.querySelectorAll(
  '.welcome > *, .program > h2, .program > .program-intro, .event-card, .dress > *, .details-art, .details-copy > *, .provider-card, .gifts > *, .rsvp > *, footer > *'
);
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach((element, index) => {
    element.classList.add('motion-reveal');
    element.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  revealTargets.forEach((element) => revealObserver.observe(element));
}

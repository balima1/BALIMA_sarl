/* Menu mobile et année du pied de page. */
(() => {
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  const toggle = (open) => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  };
  burger.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) toggle(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { toggle(false); burger.focus(); }
  });
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();

/* Diaporama de l'accueil : une image toutes les 5 secondes. */
(() => {
  const slides = document.querySelectorAll('.slide');
  const button = document.querySelector('.pause');
  if (slides.length < 2 || !button) return;
  let current = 0;
  let timer = null;
  const next = () => {
    slides[current].classList.remove('on');
    current = (current + 1) % slides.length;
    slides[current].classList.add('on');
  };
  const run = (on) => {
    clearInterval(timer);
    timer = on ? setInterval(next, 5000) : null;
    button.textContent = on ? '❚❚' : '▶';
  };
  button.addEventListener('click', () => run(!timer));
  run(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
})();

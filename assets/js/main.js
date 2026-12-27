/* Adresses des réseaux sociaux : modifiez-les ici, elles s'appliquent à toutes les pages. */
const SOCIAL = {
  whatsapp: 'https://wa.me/22677465226',
  linkedin: 'https://www.linkedin.com/', // <-- adresse de votre page LinkedIn
  facebook: 'https://www.facebook.com/', // <-- adresse de votre page Facebook
};
document.querySelectorAll('[data-social]').forEach((a) => { a.href = SOCIAL[a.dataset.social]; });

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
  run(true); // démarrage automatique ; le bouton pause permet d'arrêter
})();

/* Effets d'entrée : les blocs apparaissent quand on arrive à leur hauteur. */
(() => {
  if (!('IntersectionObserver' in window)) return;
  const SELECTOR = '.section-head, .split > *, .grid > li, .contact > *, .filters, .prose > h2, .split-cta > *, .page-hero .wrap > *, .hero-txt > *';
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.animationDelay = `${Math.min(i, 5) * 120}ms`;
      e.target.classList.add('in');
      observer.unobserve(e.target);
    });
  }, { threshold: 0.08 });

  const watch = (elements) => elements.forEach((el) => {
    el.classList.add('reveal');
    el.addEventListener('animationend', (e) => {
      if (e.target === el) el.classList.remove('reveal', 'in');
    });
    observer.observe(el);
  });

  watch(document.querySelectorAll(SELECTOR));
  // Les cartes des réalisations sont créées en JavaScript, après le chargement.
  const list = document.getElementById('projects');
  if (list) new MutationObserver(() => watch(list.querySelectorAll(':scope > li'))).observe(list, { childList: true });
})();

/* Mesure d'audience (GoatCounter, sans cookies). */
// Écrivez entre les apostrophes votre code GoatCounter (ex. 'mtpsarl'). Vide = désactivé.
const GOATCOUNTER = 'balima';
if (GOATCOUNTER) {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${GOATCOUNTER}.goatcounter.com/count`;
  document.body.append(s);
}

/* Nombre cumulé de visites (page À propos).
   Nécessite l'option « Allow adding visitor counts on your website » dans les réglages GoatCounter. */
(() => {
  const output = document.querySelector('[data-visits]');
  if (!output || !GOATCOUNTER) return;
  fetch(`https://${GOATCOUNTER}.goatcounter.com/counter/TOTAL.json`)
    .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
    .then(({ count }) => {
      const total = String(count).replace(/\D/g, '');
      if (!total) return;
      output.textContent = Number(total).toLocaleString('fr-FR');
      output.closest('li').hidden = false;
    })
    .catch(() => {}); // compteur indisponible : la case reste masquée
})();

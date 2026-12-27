/* Formulaire de contact (Formspree). */
// Collez entre les apostrophes l'identifiant (ou l'adresse complète) de votre formulaire Formspree.
const FORMSPREE_ID = 'https://formspree.io/f/xoewyzqe';

(() => {
  const form = document.getElementById('formulaire');
  const status = document.getElementById('status');
  const button = form.querySelector('[type=submit]');
  const fields = ['name', 'email', 'subject', 'message'].map((id) => document.getElementById(id));
  let statusKey = '';

  const objet = new URLSearchParams(location.search).get('objet');
  if (objet && [...form.subject.options].some((o) => o.value === objet)) form.subject.value = objet;

  const errorKey = (el) => {
    if (!el.value.trim()) return 'form.req';
    if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())) return 'form.mail';
    return '';
  };
  const FALLBACK = {
    'form.req': 'Ce champ est obligatoire.',
    'form.mail': 'Saisissez une adresse électronique valide.',
    'form.sending': 'Envoi en cours…',
    'form.ok': 'Merci, votre message a bien été envoyé.',
    'form.fail': 'L’envoi a échoué. Réessayez ou écrivez-nous directement par e-mail.',
    'form.noconfig': 'Le formulaire n’est pas encore activé. Votre message n’a pas été envoyé : écrivez-nous par e-mail.',
  };
  const text = (key) => (key ? window.i18n.t(key, FALLBACK[key]) : '');
  const show = (el) => {
    const key = errorKey(el);
    el.setAttribute('aria-invalid', Boolean(key));
    el.setAttribute('aria-describedby', `${el.id}-err`);
    const p = document.getElementById(`${el.id}-err`);
    p.textContent = text(key);
    p.dataset.key = key;
    return !key;
  };
  const say = (key, cls = '') => { statusKey = key; status.className = cls; status.textContent = text(key); };

  fields.forEach((el) => el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') show(el); }));
  document.addEventListener('langchange', () => {
    form.querySelectorAll('.err').forEach((p) => { p.textContent = text(p.dataset.key); });
    say(statusKey, status.className);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const invalid = fields.filter((el) => !show(el));
    if (invalid.length) { invalid[0].focus(); return; }
    if (form._gotcha.value) return; // robot détecté par le champ piège
    if (FORMSPREE_ID === 'VOTRE_ID') { say('form.noconfig', 'fail'); return; }
    button.disabled = true;
    say('form.sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID.trim().split('/').pop()}`, {
        method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      fields.forEach((el) => el.removeAttribute('aria-invalid'));
      say('form.ok', 'ok');
    } catch {
      say('form.fail', 'fail');
    } finally {
      button.disabled = false;
    }
  });
})();

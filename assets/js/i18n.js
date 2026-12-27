/* Gestion FR / EN. Les textes sont dans locales/fr.json et locales/en.json. */
(() => {
  const LANGS = ['fr', 'en'];
  const cache = {};
  const read = () => { try { return localStorage.getItem('lang'); } catch { return null; } };
  const save = (l) => { try { localStorage.setItem('lang', l); } catch { /* navigation privée */ } };

  const i18n = window.i18n = {
    lang: 'fr',
    dict: {},
    t(key, fallback = '') { return this.dict[key] ?? fallback; },
    apply(root = document) {
      root.querySelectorAll('[data-i18n]').forEach((el) => {
        const v = this.dict[el.dataset.i18n];
        if (v !== undefined) el.textContent = v;
      });
      root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
        el.dataset.i18nAttr.split(';').forEach((pair) => {
          const [attr, key] = pair.split(':');
          if (this.dict[key] !== undefined) el.setAttribute(attr, this.dict[key]);
        });
      });
    },
    async set(lang) {
      if (!LANGS.includes(lang)) lang = 'fr';
      try {
        if (!cache[lang]) {
          const res = await fetch(`locales/${lang}.json?v=4`);
          if (!res.ok) throw new Error(res.status);
          cache[lang] = await res.json();
        }
      } catch (err) {
        console.warn('Traductions indisponibles', err);
        if (lang !== 'fr') warn();
        return;
      }
      this.lang = lang;
      this.dict = cache[lang];
      save(lang);
      document.documentElement.lang = lang;
      this.apply();
      const page = document.documentElement.dataset.page;
      document.title = this.t(`meta.${page}.title`, document.title);
      document.querySelector('meta[name=description]')?.setAttribute('content', this.t(`meta.${page}.desc`));
      document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
      document.dispatchEvent(new CustomEvent('langchange'));
    },
  };

  function warn() {
    if (document.querySelector('.lang-warning')) return;
    const p = document.createElement('p');
    p.className = 'lang-warning';
    p.textContent = 'English requires a web server (see README). / La version anglaise nécessite un serveur web (voir README).';
    document.body.append(p);
    setTimeout(() => p.remove(), 7000);
  }

  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) { url.searchParams.delete('lang'); history.replaceState(null, '', url); }
    i18n.set(b.dataset.lang);
  }));

  const wanted = new URLSearchParams(location.search).get('lang') || read() || 'fr';
  i18n.set(wanted);
})();

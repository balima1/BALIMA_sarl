/* Cartes, filtres, fiche projet et lightbox. */
(() => {
  const list = document.getElementById('projects');
  const sheet = document.getElementById('sheet');
  const box = document.getElementById('lightbox');
  const CAT = { water: ['exp.water.t', 'Eau potable'], san: ['exp.san.t', 'Assainissement'], agri: ['exp.agri.t', 'Aménagements hydro-agricoles'] };
  let filter = 'all';
  let current = null;
  let shots = [];
  let index = 0;

  const t = (key, fr) => window.i18n.t(key, fr);
  const data = (p) => p[window.i18n.lang] || p.fr;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const path = (name, ext) => `assets/img/projects/${name}.${ext}`;
  const todo = (p, cls = '') => (p.placeholder ? `<span class="todo ${cls}">${esc(t('common.replace', 'À remplacer'))}</span>` : '');
  const picture = (name, alt) => `<picture><source type="image/webp" srcset="${path(`${name}-600`, 'webp')}"><img src="${path(`${name}-600`, 'jpg')}" alt="${esc(alt)}" width="600" height="375" loading="lazy"></picture>`;

  function render() {
    const items = window.PROJECTS.filter((p) => filter === 'all' || p.category === filter);
    list.innerHTML = items.map((p) => {
      const d = data(p);
      return `<li class="card media"><div class="frame">${picture(p.image, d.title)}<span class="tag ${p.category}">${esc(p.category === 'agri' ? t('pr.tag.agri', 'Hydro-agricole') : t(...CAT[p.category]))}</span>${todo(p, 'on-img')}</div>
        <div class="pad"><p class="where">${esc(d.location)}</p><h2 class="card-title">${esc(d.title)}</h2><p>${esc(d.summary)}</p>
        <button type="button" class="more" data-id="${esc(p.id)}">${esc(t('pr.open', 'Voir la fiche projet'))} →</button></div></li>`;
    }).join('');
    document.getElementById('count').textContent = items.length;
  }

  function openSheet(p) {
    current = p;
    const d = data(p);
    shots = [['main', 'Vue du projet', p.image], ['before', 'Avant travaux', p.photos?.before],
      ['during', 'Pendant les travaux', p.photos?.during], ['after', 'Après travaux', p.photos?.after]]
      .filter((s) => s[2]).map(([key, fr, name]) => ({ name, label: t(`pr.${key}`, fr) }));
    const rows = [['location', 'Localisation', d.location], ['client', 'Maître d’ouvrage', d.client], ['year', 'Année de réalisation', p.year],
      ['partners', 'Partenaires', d.partners], ['works', 'Nature des travaux', d.works], ['specs', 'Caractéristiques techniques', d.specs],
      ['results', 'Résultats et impacts', d.results]].filter((r) => r[2])
      .map(([k, fr, v]) => `<dt>${esc(t(`pr.${k}`, fr))}</dt><dd>${esc(v)}</dd>`).join('');
    sheet.innerHTML = `<button type="button" class="close">${esc(t('pr.close', 'Fermer'))}</button><div class="sheet-body">
      <h2 id="sheet-title">${esc(d.title)}</h2>${todo(p)}<p>${esc(d.summary)}</p><dl>${rows}</dl>
      <h3>${esc(t('pr.gallery', 'Photographies'))}</h3><div class="gallery">${shots.map((s, i) => `<button type="button" data-shot="${i}" title="${esc(t('pr.zoom', 'Agrandir'))}">${picture(s.name, s.label)}${esc(s.label)}</button>`).join('')}</div></div>`;
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
  }

  function showShot(i) {
    index = (i + shots.length) % shots.length;
    const s = shots[index];
    const img = box.querySelector('img');
    img.src = path(s.name, 'jpg');
    img.alt = s.label;
    box.querySelector('figcaption').textContent = `${s.label} (${index + 1}/${shots.length})`;
    box.querySelector('.todo').hidden = !current.placeholder;
  }

  document.querySelectorAll('[data-filter]').forEach((b) => b.addEventListener('click', () => {
    filter = b.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    render();
  }));
  list.addEventListener('click', (e) => {
    const card = e.target.closest('li');
    if (!card) return;
    const id = card.querySelector('[data-id]').dataset.id;
    openSheet(window.PROJECTS.find((p) => p.id === id));
  });
  sheet.addEventListener('click', (e) => {
    if (e.target === sheet || e.target.closest('.close')) sheet.close();
    const shot = e.target.closest('[data-shot]');
    if (shot) { showShot(Number(shot.dataset.shot)); box.showModal(); }
  });
  box.addEventListener('click', (e) => {
    if (e.target === box || e.target.closest('.close')) box.close();
    else if (e.target.closest('.prev')) showShot(index - 1);
    else if (e.target.closest('.next')) showShot(index + 1);
  });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showShot(index - 1);
    if (e.key === 'ArrowRight') showShot(index + 1);
  });
  document.addEventListener('langchange', () => {
    render();
    if (sheet.open) openSheet(current);
  });
  render();
})();

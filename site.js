const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[character]));

const renderInline = (value) => escapeHtml(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

const safeHref = (value) => {
  const href = String(value);
  if (href.startsWith('#') || href.startsWith('https://') || href.startsWith('mailto:') || href.endsWith('.html')) {
    return escapeHtml(href);
  }
  return '#';
};

const safeImageSrc = (value) => {
  const src = String(value);
  if (src.startsWith('img/') || src.startsWith('./img/') || src.startsWith('https://')) {
    return escapeHtml(src);
  }
  return '';
};

const renderSectionHead = (section, id) => {
  const accent = section.titleAccent ? ` <em>${renderInline(section.titleAccent)}</em>` : '';

  return `
  <div class="section-head">
    <p class="eyebrow">${escapeHtml(section.eyebrow)}</p>
    <h2 id="${id}-title">${renderInline(section.title)}${accent}</h2>
    <p class="lead">${renderInline(section.lead)}</p>
  </div>`;
};

const renderHero = (hero) => {
  const scheduleItems = hero.schedule.items.map((item) => `
    <li>
      <time datetime="${escapeHtml(item.time)}">${escapeHtml(item.time)}</time>
      <span>${escapeHtml(item.text)}</span>
    </li>`).join('');
  const titleAccent = hero.titleAccent ? `<br><em>${renderInline(hero.titleAccent)}</em>` : '';

  return `
  <section class="hero" id="top">
    <div class="shell hero-grid">
      <div>
        <p class="eyebrow">${escapeHtml(hero.eyebrow)}</p>
        <h1>${renderInline(hero.title)}${titleAccent}</h1>
        <p>${renderInline(hero.description)}</p>
        <div class="hero-actions">
          <a class="button button-primary" href="${safeHref(hero.primaryAction.href)}">${escapeHtml(hero.primaryAction.label)}</a>
          <a class="button button-secondary" href="${safeHref(hero.secondaryAction.href)}">${escapeHtml(hero.secondaryAction.label)}</a>
        </div>
      </div>
      <aside class="schedule" aria-labelledby="schedule-title">
        <p class="eyebrow">${escapeHtml(hero.schedule.eyebrow)}</p>
        <h2 id="schedule-title">${escapeHtml(hero.schedule.title)}</h2>
        <ol>${scheduleItems}</ol>
      </aside>
    </div>
  </section>`;
};

const renderHome = (content) => {
  const comics = content.home.comics.map((item) => `
    <figure class="comic-card">
      <img src="${safeImageSrc(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy">
      <figcaption>${renderInline(item.caption)}</figcaption>
    </figure>`).join('');

  return `
    ${renderHero(content.hero)}
    <section class="section" id="poze" aria-labelledby="poze-title">
      <div class="shell">
        <div class="section-head">
          <p class="eyebrow">${escapeHtml(content.home.eyebrow)}</p>
          <h2 id="poze-title">${renderInline(content.home.title)}</h2>
        </div>
        <div class="comic-gallery">${comics}</div>
      </div>
    </section>`;
};

const renderObservations = (section) => {
  const items = section.items.map((item) => `
    <article class="card">
      <span class="tag">${escapeHtml(item.tag)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.text)}</p>
    </article>`).join('');

  return `
  <section class="section" id="observatii" aria-labelledby="observatii-title">
    <div class="shell">
      ${renderSectionHead(section, 'observatii')}
      <div class="grid">${items}</div>
    </div>
  </section>`;
};

const renderProposals = (section) => {
  const items = section.items.map((item, index) => `
    <article class="proposal">
      <span class="number">${String(index + 1).padStart(2, '0')}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.text)}</p>
    </article>`).join('');

  return `
  <section class="section" id="propuneri" aria-labelledby="propuneri-title">
    <div class="shell">
      ${renderSectionHead(section, 'propuneri')}
      <div class="proposals">${items}</div>
    </div>
  </section>`;
};

const renderComparison = (section) => `
  <section class="section compare" id="comparatie" aria-labelledby="comparatie-title">
    <div class="shell">
      ${renderSectionHead(section, 'comparatie')}
      <div class="card">
        <p>${renderInline(section.text)}</p>
      </div>
    </div>
  </section>`;

const renderAbout = (section) => {
  const paragraphs = section.paragraphs.map((paragraph) => `<p>${renderInline(paragraph)}</p>`).join('');

  return `
  <section class="section about" id="despre" aria-labelledby="despre-title">
    <div class="shell">
      <p class="eyebrow">${escapeHtml(section.eyebrow)}</p>
      <h2 id="despre-title">${escapeHtml(section.title)}<br><em>${escapeHtml(section.titleAccent)}</em></h2>
      ${paragraphs}
    </div>
  </section>`;
};

const renderContact = (section) => {
  const email = escapeHtml(section.email);

  return `
  <section class="section contact" id="contact" aria-labelledby="contact-title">
    <div class="shell">
      <p class="eyebrow">${escapeHtml(section.eyebrow)}</p>
      <h2 id="contact-title">${escapeHtml(section.title)}</h2>
      <p>${escapeHtml(section.text)}</p>
      <a href="${safeHref(`mailto:${section.email}`)}">${email}</a>
    </div>
  </section>`;
};

const renderFooter = (footer) => `
  <div class="shell">
    <p>${escapeHtml(footer.text)}</p>
    <p class="disclaimer">${escapeHtml(footer.disclaimer)}</p>
  </div>`;

const renderManifest = (section) => {
  const sections = section.sections.map((item) => `
    <article class="manifest-section">
      <h3>${renderInline(item.title)}</h3>
      <p>${renderInline(item.text)}</p>
    </article>`).join('');

  return `
  <section class="section" id="manifest" aria-labelledby="manifest-title">
    <div class="shell">
      <div class="section-head">
        <p class="eyebrow">${escapeHtml(section.eyebrow)}</p>
        <h2 id="manifest-title">${renderInline(section.title)}</h2>
        <p class="lead">${renderInline(section.subtitle)}</p>
      </div>
      <div class="manifest">
        <p class="lead">${renderInline(section.lead)}</p>
        ${sections}
        <p class="manifest-closing">${renderInline(section.closing)}</p>
      </div>
    </div>
  </section>`;
};

const pageRenderers = {
  home: (content) => renderHome(content),
  observatii: (content) => renderObservations(content.observations),
  propuneri: (content) => renderProposals(content.proposals),
  comparatie: (content) => renderComparison(content.comparison),
  despre: (content) => renderAbout(content.about),
  manifest: (content) => renderManifest(content.manifest),
  contact: (content) => renderContact(content.contact)
};

const loadContent = async () => {
  const page = document.body.dataset.page || 'home';
  const renderPage = pageRenderers[page];
  if (!renderPage) {
    throw new Error(`Unknown page: ${page}`);
  }

  const response = await fetch('content/site-content.json');
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const content = await response.json();
  const pageTitle = content.metadata.pages && content.metadata.pages[page];
  document.title = pageTitle || content.metadata.title;
  document.querySelector('meta[name="description"]').setAttribute('content', content.metadata.description);
  document.getElementById('page-content').innerHTML = renderPage(content);
  document.getElementById('site-footer').innerHTML = renderFooter(content.footer);
};

loadContent().catch(() => {
  document.getElementById('page-content').innerHTML = `
    <div class="shell section">
      <h1>Conținutul nu a putut fi încărcat.</h1>
      <p class="lead">Verifică fișierul <code>content/site-content.json</code> și reîncarcă pagina.</p>
    </div>`;
});

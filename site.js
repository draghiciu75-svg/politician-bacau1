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
  if (href.startsWith('#') || href.startsWith('https://') || href.startsWith('mailto:')) {
    return escapeHtml(href);
  }
  return '#';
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

const renderComparison = (section) => {
  const headers = section.headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join('');
  const rows = section.rows.map((row) => `
    <tr>
      <th scope="row">${escapeHtml(row.label)}</th>
      <td>${escapeHtml(row.left)}</td>
      <td>${escapeHtml(row.right)}</td>
    </tr>`).join('');

  return `
  <section class="section compare" id="comparatie" aria-labelledby="comparatie-title">
    <div class="shell">
      ${renderSectionHead(section, 'comparatie')}
      <div class="table-wrap">
        <table>
          <caption>${escapeHtml(section.caption)}</caption>
          <thead><tr>${headers}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  </section>`;
};

const renderAbout = (section) => {
  const paragraphs = section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('');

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

const loadContent = async () => {
  const response = await fetch('content/site-content.json');
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const content = await response.json();
  document.title = content.metadata.title;
  document.querySelector('meta[name="description"]').setAttribute('content', content.metadata.description);
  document.getElementById('page-content').innerHTML = [
    renderHero(content.hero),
    renderObservations(content.observations),
    renderProposals(content.proposals),
    renderComparison(content.comparison),
    renderAbout(content.about),
    renderContact(content.contact)
  ].join('');
  document.getElementById('site-footer').innerHTML = renderFooter(content.footer);
};

loadContent().catch(() => {
  document.getElementById('page-content').innerHTML = `
    <div class="shell section">
      <h1>Conținutul nu a putut fi încărcat.</h1>
      <p class="lead">Verifică fișierul <code>content/site-content.json</code> și reîncarcă pagina.</p>
    </div>`;
});

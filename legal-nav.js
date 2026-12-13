(() => {
  const main = document.querySelector('main');
  if (!main) return;

  const documents = [
    { href: '../privacidadintegral/index.html', label: 'Privacidad integral' },
    { href: '../privacidad/index.html', label: 'Aviso de privacidad' },
    { href: '../terminos/index.html', label: 'Términos y condiciones' },
    { href: '../cookies/index.html', label: 'Política de cookies' },
    { href: '../contrato/index.html', label: 'Contrato de encargo' }
  ];
  const current = location.pathname.endsWith('.html') ? location.pathname : location.pathname.replace(/\/+$/, '') + '/index.html';
  const index = documents.findIndex(doc => current.endsWith(doc.href.replace('../','')));
  const slug = text => text.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

  const headings = [...main.querySelectorAll('h2, h3')].filter(h => !/nota interna\s*\(no publicar\)/i.test(h.textContent));
  headings.forEach((h, i) => {
    if (!h.id) h.id = slug(h.textContent) || 'seccion-' + (i + 1);
  });

  let toc = main.querySelector('.toc');
  if (!toc && headings.length) {
    toc = document.createElement('nav');
    toc.className = 'toc';
    const firstHeading = main.querySelector('h1');
    main.insertBefore(toc, firstHeading || main.firstChild);
  }
  if (toc && headings.length) {
    toc.setAttribute('aria-label','Índice navegable del documento');
    toc.innerHTML = '<div class="toc-heading"><span>GUÍA DE LECTURA</span><strong>Contenido del documento</strong><small>Selecciona un apartado para ir directamente a él.</small></div>';
    const list = document.createElement('ol');
    headings.forEach(h => {
      const li = document.createElement('li');
      if (h.tagName === 'H3') li.className = 'toc-sub';
      const a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent.trim();
      li.appendChild(a);
      list.appendChild(li);
    });
    toc.appendChild(list);
  }

  headings.forEach(h => {
    if (h.dataset.indexLink) return;
    const a = document.createElement('a');
    a.className = 'section-index-link';
    a.href = toc ? '#' + (toc.id || 'indice-documento') : '#';
    a.textContent = '↑ Volver al índice';
    a.setAttribute('aria-label','Volver al índice del documento');
    h.dataset.indexLink = '1';
    h.appendChild(a);
  });
  if (toc) toc.id = 'indice-documento';

  const nav = document.createElement('nav');
  nav.className = 'legal-pagination';
  nav.setAttribute('aria-label','Navegación entre documentos legales');
  const previous = documents[index - 1];
  const next = documents[index + 1];
  nav.innerHTML = `
    <a class="legal-page-link legal-prev" href="${previous ? previous.href : '../index.html'}">
      <span>← ANTERIOR</span><strong>${previous ? previous.label : 'Centro Legal'}</strong>
    </a>
    <a class="legal-page-home" href="../index.html">⌂ <span>Centro Legal</span></a>
    <a class="legal-page-link legal-next" href="${next ? next.href : '../index.html'}">
      <span>SIGUIENTE →</span><strong>${next ? next.label : 'Centro Legal'}</strong>
    </a>`;
  main.appendChild(nav);

  const top = document.createElement('a');
  top.className = 'legal-top';
  top.href = '#indice-documento';
  top.textContent = '↑ Índice';
  top.setAttribute('aria-label','Regresar al índice');
  document.body.appendChild(top);
  const updateTop = () => top.classList.toggle('visible', window.scrollY > 420);
  window.addEventListener('scroll', updateTop, { passive: true });
  updateTop();

  const style = document.createElement('style');
  style.textContent = 'html{scroll-padding-top:28px} main h2,main h3{scroll-margin-top:26px}';
  document.head.appendChild(style);
})();
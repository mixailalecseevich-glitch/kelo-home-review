(() => {
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const params = new URLSearchParams(location.search);
  try {
    const saved = JSON.parse(sessionStorage.getItem('kelo_attribution') || '{}');
    for (const key of keys) {
      const value = params.get(key);
      if (value) saved[key] = value.slice(0, 200);
    }
    sessionStorage.setItem('kelo_attribution', JSON.stringify(saved));
  } catch { /* The site still works when storage is blocked. */ }

  function record(name, detail = {}) {
    const event = new CustomEvent('kelo:interaction', {detail: {name, ...detail}});
    window.dispatchEvent(event);
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (link) {
      const href = link.getAttribute('href') || '';
      let name = '';
      if (href.startsWith('tel:')) name = 'phone_click';
      else if (href.includes('max.ru/u/')) name = 'max_click';
      else if (href.includes('wa.me/')) name = 'whatsapp_click';
      else if (href.includes('avito.ru/brands/')) name = 'avito_click';
      else if (/^project-\d+\.html/.test(href)) name = 'project_open';
      if (name) record(name, {destination: href});
    }
    if (event.target.closest('#quiz .choice')) record('quiz_start');
    if (event.target.closest('#next') && document.getElementById('result')?.hidden === false) record('quiz_complete');
  });
  if (/^project-\d+\.html$/.test(location.pathname.split('/').pop() || '')) record('project_view', {page: location.pathname.split('/').pop()});
})();

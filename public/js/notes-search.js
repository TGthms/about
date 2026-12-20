/* Fetch the public-only index on demand. No requests while simply reading. */
(function () {
  'use strict';
  var host = document.querySelector('[data-note-search]');
  if (!host || !window.fetch || (window.SiteRuntime && window.SiteRuntime.lightweight)) return;
  var input = host.querySelector('input'), status = host.querySelector('[role=status]'), list = host.querySelector('ol');
  var pending, timer, serial = 0;
  function pack() { return (TRANSLATIONS[document.documentElement.getAttribute('data-language')] || TRANSLATIONS.en).notes; }
  function normalize(value) { var s = String(value).toLocaleLowerCase(); return s.normalize ? s.normalize('NFKC') : s; }
  const topics = document.querySelector('.notes-topics');
  const current = topics && topics.querySelector('[aria-current]');
  const category = current && current.dataset.noteCategory;
  const label = host.querySelector('label span');
  const archive = document.querySelectorAll('.notes-year, main > .notes-list, .notes-pagination');
  const storageKey = 'notes-query:' + location.pathname;
  function run() {
    input.placeholder = pack().searchTitle + '…';
    label.textContent = category ? pack().searchTitle + ' · ' + current.textContent : pack().searchLabel;
    archive.forEach(element => { element.hidden = !!input.value.trim(); });
    var query = normalize(input.value.trim()), ticket = ++serial;
    list.replaceChildren(); status.textContent = '';
    if (!query) return;
    status.textContent = pack().searchLoading;
    if (!pending) pending = fetch(host.getAttribute('data-search-index')).then(function (response) {
      if (!response.ok) throw new Error('Unavailable'); return response.json();
    }).catch(function (error) { pending = null; throw error; });
    pending.then(function (index) {
      if (ticket !== serial) return;
      var language = document.documentElement.getAttribute('data-language') || 'en';
      var words = query.split(/\s+/), prefix = host.getAttribute('data-search-prefix');
      const localized = new Map();
      if (topics) topics.querySelectorAll('[data-note-category]').forEach(link => {
        localized.set(link.dataset.noteCategory, link.textContent);
      });
      var matches = index.map(function (post) {
        const categories = post.categories || {};
        if (category && !Object.hasOwn(categories,category)) return null;
        const names = Object.values(categories).concat(Object.keys(categories).map(key => localized.get(key)));
        var candidates = post.versions.filter(function (v) {
          const searchable = normalize([...names, v.title, v.summary, v.text].join(' '));
          return words.every(word => searchable.includes(word));
        });
        return {version:preferredNoteVersion(candidates, language, post.originalFirst)};
      }).filter(function (post) { return post && post.version; });
      status.textContent = matches.length === 1 ? pack().one : matches.length ? pack().searchCount.replace('{count}', matches.length) : pack().searchEmpty;
      matches.forEach(function (post) {
        var v = post.version;
        // The generated index uses local note paths only; never turn data into HTML.
        if (!/^notes\/[a-z0-9-]+(?:\.[a-zA-Z-]+)?\.html$/.test(v.url)) return;
        var li = document.createElement('li'), link = document.createElement('a'), desc = document.createElement('p');
        link.href = prefix + v.url; link.textContent = v.title; link.lang = v.language;
        desc.textContent = v.summary; desc.lang = v.language;
        li.appendChild(link); li.appendChild(desc); list.appendChild(li);
      });
    }).catch(function () { if (ticket === serial) { status.textContent = pack().searchFailed; archive.forEach(element => { element.hidden = false; }); } });
  }
  input.addEventListener('input', function () {
    clearTimeout(timer);
    serial++;
    timer = setTimeout(function () {
      try { history.replaceState({...history.state, [storageKey]:input.value}, ''); } catch (_) {}
      run();
    }, 220);
  });
  if (window.MutationObserver) new MutationObserver(run).observe(document.documentElement, {attributes:true, attributeFilter:['data-language']});
  // Browser history keeps the query on return without sending it in a URL.
  function restore() {
    input.value = history.state?.[storageKey] || '';
    run();
  }
  window.addEventListener('pageshow', restore);
  host.hidden = false;
  restore();
})();

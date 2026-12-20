// Archive, carousel, story links and search share one language preference.
function preferredNoteVersion(versions, lang, originalFirst) {
  const match = versions.find(version => version.language === lang);
  if (match || originalFirst) return match || versions[0];
  const otherScript = {zh:'zh-Hant', 'zh-Hant':'zh'}[lang];
  const related = otherScript && versions.find(version => version.language === otherScript);
  return related || versions.find(version => version.language === 'en') || versions[0];
}

/* Small enhancements only: every note remains readable without JavaScript. */
(function () {
  "use strict";
  var root = document.documentElement;
  var isPage = document.body.classList.contains("notes-page");
  var posterObserver;
  const currentLine = document.querySelector('[data-current-until]');
  if (currentLine && currentLine.dataset) {
    const updateStatus = () => {
      const remaining = Date.parse(currentLine.dataset.currentUntil) - Date.now();
      currentLine.hidden = !(remaining > 0);
      if (!currentLine.hidden) setTimeout(updateStatus, Math.min(remaining,2147483647));
    };
    updateStatus();
  }
  var contentsObserver;
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Only the featured entrance beneath About adds this navigation context. */
  if (isPage && window.location && /(?:^|[?&])from=about(?:&|$)/.test(window.location.search || "")) {
    document.querySelectorAll("[data-note-site-return]").forEach(function (link) {
      link.hidden = false;
      var article = document.querySelector('[data-article-key]');
      var key = article && article.dataset && article.dataset.articleKey;
      if (key) link.href = '../index.html?note=' + key + '#notes';
    });
    document.querySelectorAll("[data-note-version]").forEach(function (link) {
      var href = link.getAttribute("href");
      link.setAttribute("href", href + (href.indexOf("?") === -1 ? "?" : "&") + "from=about");
    });
  }

  function preparePosters() {
    if (posterObserver) posterObserver.disconnect();
    var connection = navigator.connection;
    if (!isPage || document.hidden || (window.SiteRuntime && window.SiteRuntime.lightweight) ||
      (connection && (connection.saveData || /^(slow-)?2g$/.test(connection.effectiveType || ""))) || !window.IntersectionObserver) return;
    var videos = document.querySelectorAll("video[data-note-poster]");
    if (!videos.length) return;
    posterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || document.hidden) return;
        var video = entry.target;
        video.setAttribute("poster", video.getAttribute("data-note-poster"));
        video.removeAttribute("data-note-poster");
        posterObserver.unobserve(video);
      });
    }, { rootMargin: "120px" });
    videos.forEach(function (video) { posterObserver.observe(video); });
  }

  function refresh() {
    var lang = root.getAttribute("data-language") || "en";
    var pack = TRANSLATIONS[lang] || TRANSLATIONS.en;
    if (isPage && document.body.getAttribute("data-notes-kind") === "index") {
      var pageTitle = pack.notes.title + " — Tim G";
      document.title = pageTitle;
      document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach(function (meta) { meta.setAttribute("content", pageTitle); });
      document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach(function (meta) { meta.setAttribute("content", pack.notes.intro); });
    }
    if (isPage && document.body.getAttribute("data-notes-kind") === "follow") {
      document.title = pack.notes.followTitle + " — Tim G";
      document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach(function (meta) { meta.setAttribute("content", document.title); });
      document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach(function (meta) { meta.setAttribute("content", pack.notes.followIntro); });
    }
    document.querySelectorAll("[data-note-versions]").forEach(function (link) {
      try {
        var variants = JSON.parse(link.getAttribute("data-note-versions"));
        var chosen = preferredNoteVersion(variants, lang, link.hasAttribute('data-original-first'));
        if (!chosen) return;
        let destination = chosen.href;
        if (link.classList && link.classList.contains('featured-card__story')) {
          destination += '?from=' + link.closest('[data-project]').dataset.project;
        }
        link.setAttribute("href", destination);
        link.querySelectorAll("[data-note-title], [data-note-summary]").forEach(function (element) {
          element.textContent = element.hasAttribute("data-note-title") ? chosen.title : chosen.summary;
          element.lang = chosen.language;
        });
        if (link.classList && link.classList.contains('notes-spotlight')) {
          let languageTag = link.querySelector('.spotlight-language');
          if (!languageTag) {
            languageTag = document.createElement('span');
            languageTag.className = 'spotlight-language';
            link.querySelector('.notes-spotlight__date').append(languageTag);
          }
          languageTag.hidden = chosen.language === lang;
          languageTag.textContent = Intl.DisplayNames ? new Intl.DisplayNames([lang], {type:'language'}).of(chosen.language) : chosen.language;
        }
        var label = link.querySelector("[data-note-language-name]");
        if (label) {
          link.hreflang = chosen.language;
          label.hidden = chosen.language === lang;
          try {
            label.textContent = new Intl.DisplayNames([lang], { type: "language" }).of(chosen.language);
            label.lang = lang;
          } catch (_) {
            var original = variants[0].language;
            label.textContent = chosen.language === original ? label.getAttribute("data-note-language-name") : chosen.language;
            label.lang = chosen.language;
          }
          var excerpt = link.querySelector("[data-note-summary]");
          excerpt.hidden = !chosen.summary || chosen.summary === chosen.title;
        }
      } catch (_) { /* The static original remains a usable fallback. */ }
    });
    document.querySelectorAll("[data-note-date]").forEach(function (element) {
      var value = element.getAttribute("datetime");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return;
      try { element.textContent = new Intl.DateTimeFormat(lang, { month: "short", day: "numeric", year: "numeric" }).format(new Date(value + "T12:00:00")); } catch (_) {}
    });
    document.querySelectorAll("[data-note-original]").forEach(function (element) {
      var language = element.getAttribute("data-note-original");
      var label = language;
      try { label = new Intl.DisplayNames([lang], { type: "language" }).of(language); } catch (_) {}
      element.textContent = pack.notes.original.replace("{language}", label);
    });
    document.querySelectorAll("[data-note-language-label]").forEach(function (element) { element.lang = root.lang; });
    document.querySelectorAll('[data-note-category]').forEach(function (element) {
      var key = element.getAttribute('data-note-category');
      var label = pack.notes['category' + key.charAt(0).toUpperCase() + key.slice(1)];
      if (!label) {
        const original = element.dataset.categoryName || element.textContent;
        element.dataset.categoryName = original;
        const names = JSON.parse(element.dataset.categoryLabels || '{}');
        label = names[lang] || pack.notes['category' + original] || original;
      }
      element.textContent = label;
    });
    if (isPage && document.body.getAttribute('data-notes-kind') === 'topic') {
      var category = document.querySelector('h1[data-note-category]');
      if (category) document.title = category.textContent + ' — ' + pack.notes.title + ' — Tim G';
    }
    if (window.NotesCarousel) window.NotesCarousel.refresh();
  }

  if (isPage) {
    if (typeof initTheme === "function") initTheme();
    var current = applyLanguage(detectLanguage());
    if (typeof initControlsPanel === "function") initControlsPanel();
    if (typeof initLanguageMenu === "function") initLanguageMenu(function (lang) {
      if (!lang || lang === current) return;
      current = applyLanguage(lang);
      refresh();
    });
    document.querySelectorAll("[data-host-pref]").forEach(function (control) {
      var section = control.closest(".controls-section");
      if (section) section.hidden = true;
    });
    var header = document.querySelector(".top-bar");
    function measure() {
      if (root.classList.contains("page-scroll-locked")) return;
      root.style.setProperty("--top-bar-h", (header ? header.getBoundingClientRect().height : 0) + "px");
    }
    measure();
    window.addEventListener("resize", measure, { passive: true });
    if (window.ResizeObserver && header && !(window.SiteRuntime && window.SiteRuntime.lightweight)) new ResizeObserver(measure).observe(header);
  }
  var contents = document.querySelector('.note-contents');
  if (contents && window.matchMedia) {
    var contentsWide = window.matchMedia('(min-width: 1200px)');
    contents.open = contentsWide.matches;
    if (contentsWide.addEventListener) contentsWide.addEventListener('change', function () { contents.open = contentsWide.matches; });
  }
  function prepareContents() {
    if (contentsObserver) contentsObserver.disconnect();
    if (!contents || document.hidden || !window.IntersectionObserver || (window.SiteRuntime && window.SiteRuntime.lightweight)) return;
    var links = contents.querySelectorAll('a[href^="#"]');
    contentsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          if (link.getAttribute('href') === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, {rootMargin:'-12% 0px -65% 0px',threshold:0});
    links.forEach(function (link) { var section = document.getElementById(link.getAttribute('href').slice(1)); if (section) contentsObserver.observe(section); });
  }
  refresh();
  preparePosters();
  prepareContents();
  /* Homepage language changes are owned by main.js. Observe only that attribute. */
  if (!isPage && window.MutationObserver) new MutationObserver(refresh).observe(root, { attributes: true, attributeFilter: ["data-language"] });
  window.addEventListener("pageshow", function () { refresh(); preparePosters(); prepareContents(); });
  window.addEventListener("pagehide", function () { if (posterObserver) posterObserver.disconnect(); if (contentsObserver) contentsObserver.disconnect(); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) refresh(); preparePosters(); prepareContents(); });

  var feedCopy = document.getElementById("feed-copy");
  if (feedCopy) {
    feedCopy.hidden = false;
    feedCopy.addEventListener("click", function () {
      var address = document.getElementById("feed-address");
      var status = document.getElementById("feed-status");
      var words = (TRANSLATIONS[root.getAttribute("data-language")] || TRANSLATIONS.en).notes;
      function failed() { address.focus(); address.select(); status.textContent = words.feedManual; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(address.value).then(function () { status.textContent = words.feedCopied; }, failed);
      else failed();
    });
  }

  var share = document.getElementById("note-share");
  if (!share) return;
  share.hidden = false;
  share.addEventListener("click", function () {
    var lang = root.getAttribute("data-language") || "en";
    var words = (TRANSLATIONS[lang] || TRANSLATIONS.en).notes;
    var status = document.getElementById("note-share-status");
    var location = window.location;
    var canonical = document.querySelector('link[rel="canonical"]');
    var url = /^https?:$/.test(location.protocol)
      ? location.origin + location.pathname
      : (canonical ? canonical.href : location.href);
    function failed() {
      var fallback = document.getElementById("note-share-fallback");
      fallback.hidden = false;
      var input = fallback.querySelector("input");
      input.value = url;
      input.focus();
      input.select();
      status.textContent = words.copyFailed;
    }
    if (navigator.share) {
      navigator.share({ title: document.title, url: url }).catch(function (error) { if (error.name !== "AbortError") failed(); });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { status.textContent = words.copied; }, failed);
    } else failed();
  });
})();

// Reading progress follows the writing, ending before reader responses.
(function () {
  const article = document.querySelector('article[data-article-key]');
  if (!article || !article.dataset || !article.querySelector) return;
  const body = article.querySelector('.note-body');
  if (!body) return;
  if (!article.querySelector('.note-duration') || window.SiteRuntime?.lightweight) return;
  const line = document.createElement('div');
  line.className = 'reading-line';
  document.querySelector('.top-bar').append(line);
  let scheduled = false;
  function update() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      const end = body.getBoundingClientRect().bottom + scrollY - innerHeight;
      line.style.transform = 'scaleX(' + Math.min(1, Math.max(0,scrollY / Math.max(1,end))) + ')';
    });
  }
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',update);
  if (window.ResizeObserver) new ResizeObserver(update).observe(body);
  update();
})();

(function () {
  const nav = document.querySelector('article .note-return');
  if (!nav || !nav.dataset) return;
  const from = new URLSearchParams(location.search).get('from');
  const projects = {kit:'Kit', 'signal-lab':'Signal Lab', duskline:'duskline'};
  if (!Object.hasOwn(projects,from)) return;
  const link = document.createElement('a');
  link.className = 'notes-back';
  link.href = '../index.html#project-' + from;
  link.textContent = '← ' + projects[from];
  nav.prepend(link);
  document.querySelectorAll('[data-note-version]').forEach(a => { a.href += '?from=' + from; });
})();

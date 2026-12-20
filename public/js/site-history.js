/* A small, local-first introduction and version history for the hub itself. */
(function () {
  "use strict";
  var opener = document.getElementById("site-history-open");
  var modal = document.getElementById("site-history-modal");
  var body = document.getElementById("site-history-body");
  if (!opener || !modal || !body || typeof PERSONAL_HUB === "undefined") return;
  var panel = body;
  var closeButton = modal.querySelector("button[data-site-history-close]");
  var isOpen = false;

  function language() {
    return document.documentElement.getAttribute("data-language") || "en";
  }
  function node(tag, className, text) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }
  function externalLink(text, url) {
    var link = node("a", "", text);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }
  function dateLabel(date, lang, day) {
    var locale = lang === "zh" ? "zh-Hans" : lang;
    return new Date(date + "T12:00:00").toLocaleDateString(locale, {
      year: "numeric", month: day ? "short" : "long", day: day ? "numeric" : undefined,
    });
  }

  const archive = {
    1: {height:302, en:'Centered sans-serif name on pale pink', es:'Nombre centrado en letra de palo seco sobre rosa claro', zh:'浅粉色背景上的居中无衬线名字', 'zh-Hant':'淡粉色背景上的置中無襯線名字', ja:'淡いピンクの背景に中央揃えの名前', ko:'연분홍색 배경에 가운데 정렬한 이름'},
    2: {height:344, en:'Serif name beneath a terracotta welcome label', es:'Nombre con serifa bajo un saludo de color terracota', zh:'陶土色欢迎标签下的衬线体名字', 'zh-Hant':'陶土色歡迎標籤下的襯線體名字', ja:'テラコッタ色の挨拶とセリフ体の名前', ko:'테라코타색 인사말 아래 세리프체 이름'},
    14: {height:276, en:'Golden Gate Bridge photograph behind the heading', es:'Fotografía del Golden Gate detrás del título', zh:'以金门大桥照片为背景的首页标题', 'zh-Hant':'以金門大橋相片為背景的首頁標題', ja:'ゴールデンゲートブリッジの写真を背景にした見出し', ko:'금문교 사진을 배경으로 한 제목'}
  };

  function render(lang) {
    var copy = PERSONAL_HUB.copy[lang] || PERSONAL_HUB.copy.en;
    body.replaceChildren();
    body.appendChild(node("p", "site-history-intro", copy.intro));
    var facts = node("dl", "site-history-facts");
    [[copy.builtWith, copy.stack], [copy.since, dateLabel("2026-07-10", lang, false)]].forEach(function (fact) {
      var item = node("div");
      item.append(node("dt", "", fact[0]), node("dd", "", fact[1]));
      facts.appendChild(item);
    });
    body.appendChild(facts);
    body.appendChild(node("h3", "site-history-heading", copy.history));
    var timeline = node("ol", "site-timeline");
    timeline.setAttribute("role", "list");
    PERSONAL_HUB.milestones.slice().reverse().forEach(function (milestone) {
      var words = milestone.copy[lang] || milestone.copy.en;
      var current = milestone.version === PERSONAL_HUB.currentVersion;
      var item = node("li", "site-timeline__item");
      var version = "v" + milestone.version;
      var label = milestone.commit
        ? externalLink(version, "https://github.com/TGthms/about/commit/" + milestone.commit)
        : node("span", "", version);
      label.className = "site-timeline__version";
      if (milestone.commit) label.setAttribute("aria-label", copy.viewChange + " " + version + ": " + words.title);
      var content = node("div", "site-timeline__content");
      var meta = node("div", "site-timeline__meta");
      var date = node("time", "", dateLabel(milestone.date, lang, true));
      date.dateTime = milestone.date;
      meta.appendChild(date);
      if (current) meta.appendChild(node("span", "site-timeline__current", copy.now));
      content.append(meta, node("h4", "", words.title), node("p", "", words.description));
      const capture = archive[milestone.version];
      if (capture && !window.SiteRuntime?.lightweight) {
        const image = node('img', 'site-timeline__image');
        image.alt = capture[lang] || capture.en;
        image.width = 840;
        image.height = capture.height;
        image.loading = 'lazy';
        image.decoding = 'async';
        image.src = 'assets/history/' + version + '.jpg';
        content.appendChild(image);
      }
      item.append(label, content);
      timeline.appendChild(item);
    });
    body.appendChild(timeline);
    var source = externalLink(copy.fullHistory + " ↗", "https://github.com/TGthms/about/commits/main/");
    source.className = "site-history-source";
    body.appendChild(source);
  }

  function open() {
    if (isOpen || (modal.classList && modal.classList.contains("is-closing"))) return;
    render(language());
    isOpen = true;
    modal.hidden = false;
    opener.setAttribute("aria-expanded", "true");
    if (typeof lockPageScroll === "function") lockPageScroll();
    if (typeof setBackgroundInert === "function") setBackgroundInert(modal, true);
    panel.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    function finish() {
      modal.hidden = true;
      opener.setAttribute("aria-expanded", "false");
      if (typeof setBackgroundInert === "function") setBackgroundInert(modal, false);
      if (typeof unlockPageScroll === "function") unlockPageScroll();
      opener.focus({ preventScroll: true });
    }
    if (typeof closeSiteDialog === "function") closeSiteDialog(modal, finish);
    else finish();
  }
  opener.addEventListener("click", open);
  modal.querySelectorAll("[data-site-history-close]").forEach(function (element) {
    element.addEventListener("click", close);
  });
  document.addEventListener("keydown", function (event) {
    if (!isOpen) return;
    handleReadingDialogKey(event, modal, close);
  });
  if (window.MutationObserver) {
    new MutationObserver(function () {
      if (!isOpen) return;
      var y = panel.scrollTop;
      render(language());
      panel.scrollTop = y;
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-language"] });
  }
})();

/* Load optional homepage dialogs when their buttons are used. */
(function () {
  "use strict";

  function load(source) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = source.getAttribute("data-feature-src");
      script.onload = function () { source.remove(); resolve(); };
      script.onerror = function () { script.remove(); reject(); };
      document.head.appendChild(script);
    });
  }

  // A language change rebuilds the Psalm trigger. Delegate from the document
  // so even a replacement button can retry a failed request.
  function onDemand(id, selector) {
    var status = document.getElementById(id + "-status");
    var pending = false;
    function open(event) {
      var button = event.target.closest(selector);
      if (!button) return;
      event.stopImmediatePropagation();
      if (pending) return;
      pending = true;
      button.setAttribute("aria-busy", "true");
      status.textContent = "";
      var scripts = Array.from(document.querySelectorAll('script[data-feature="' + id + '"]'));
      var entry = scripts.pop();
      Promise.allSettled(scripts.map(load)).then(function (results) {
        if (results.some(function (result) { return result.status === "rejected"; })) throw new Error("Feature dependencies unavailable");
        return load(entry);
      }).then(function () {
        document.removeEventListener("click", open, true);
        button.removeAttribute("aria-busy");
        var target = document.querySelector(selector);
        if (target && !target.closest("[inert]") && !document.documentElement.classList.contains("page-scroll-locked")) target.click();
      }, function () {
        pending = false;
        button.removeAttribute("aria-busy");
        var language = document.documentElement.getAttribute("data-language") || "en";
        status.textContent = (TRANSLATIONS[language] || TRANSLATIONS.en).featureLoadFailed;
      });
    }
    document.addEventListener("click", open, true);
  }

  onDemand("psalm", "[data-psalm-open]");
  ["site-history-open", "rally-open"].forEach(function (id) {
    if (id === "rally-open" && typeof document.createElement("canvas").getContext !== "function") return;
    document.getElementById(id).hidden = false;
    onDemand(id, "#" + id);
  });
})();

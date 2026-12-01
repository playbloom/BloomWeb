// Keep language selection, translated attributes, and metadata in one feature.
Bloom.language = {
  // Apply a locale to the page without resetting the current activity progress.
  update(next, updateUrl = true) {
    const { $, $$, locales, state, storage } = Bloom;
    state.language = next;
    const { page: dict, ui } = Bloom.getLocale();
    const fallback = locales.en.page;
    const alternateLanguage = next === "ar" ? "en" : "ar";
    const alternate = locales[alternateLanguage].ui;

    document.documentElement.lang = next;
    document.documentElement.dir = ui.direction;
    for (const element of $$("[data-i]")) {
      element.innerHTML =
        dict[element.dataset.i] ?? fallback[element.dataset.i];
    }
    for (const element of $$("[data-placeholder]")) {
      element.placeholder =
        dict[element.dataset.placeholder] ??
        fallback[element.dataset.placeholder];
    }
    for (const element of $$("[data-alt]")) {
      element.alt = dict[element.dataset.alt] ?? fallback[element.dataset.alt];
    }
    for (const element of $$("[data-aria]")) {
      element.setAttribute(
        "aria-label",
        dict[element.dataset.aria] ?? fallback[element.dataset.aria],
      );
    }
    $("#language-label").textContent = alternate.name;
    $("#language").setAttribute("aria-label", alternate.switchTo);
    $("#language-label").lang = alternateLanguage;
    $("#calm").title = dict.calmLabel;
    $("#navigation").setAttribute("aria-label", ui.navigation);
    for (const brand of $$(".brand")) {
      brand.setAttribute("aria-label", ui.brand);
    }
    document.title = "Bloom";
    $('meta[name="description"]').content = dict.heroDescription;
    $('meta[property="og:title"]').content = document.title;
    $('meta[property="og:description"]').content = dict.heroDescription;
    storage.set("bloom-language", next);
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set("lang", next);
      try {
        history.replaceState(null, "", url);
      } catch {
        // Local file previews may restrict history updates.
      }
    }
    Bloom.preferences.updateThemeLabel();
    Bloom.games.render();
  },

  // Switch between the existing Arabic and English language bundles.
  toggle() {
    Bloom.language.update(Bloom.state.language === "en" ? "ar" : "en");
  },

  // Attach the language switch to its existing button.
  init() {
    Bloom.$("#language").addEventListener("click", Bloom.language.toggle);
  },
};

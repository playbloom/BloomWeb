// Shared helpers and state used by the independent feature files.
window.Bloom = {
  locales: {},
  state: {
    language: "en",
  },
};

// Return the first element that matches a CSS selector.
Bloom.$ = function selectElement(selector) {
  return document.querySelector(selector);
};

// Return all matching elements as an array.
Bloom.$$ = function selectElements(selector) {
  return [...document.querySelectorAll(selector)];
};

Bloom.storage = {
  // Read a saved preference without failing when browser storage is unavailable.
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },

  // Save a preference while allowing restricted browser sessions to keep working.
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Preferences still work for this visit.
    }
  },
};

// Return the complete text bundle for the currently selected language.
Bloom.getLocale = function getLocale() {
  return Bloom.locales[Bloom.state.language];
};

// Subscribe to media preference changes in both current and older browsers.
Bloom.watchMedia = function watchMedia(query, listener) {
  if (typeof query.addEventListener === "function") {
    query.addEventListener("change", listener);
  } else if (typeof query.addListener === "function") {
    query.addListener(listener);
  }
};

const initialLanguage = new URLSearchParams(location.search).get("lang");
Bloom.state.language =
  (initialLanguage || Bloom.storage.get("bloom-language")) === "ar"
    ? "ar"
    : "en";

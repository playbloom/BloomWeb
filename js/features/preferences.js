Bloom.preferences = {
  prefersDark: matchMedia("(prefers-color-scheme: dark)"),
  prefersReduced: matchMedia("(prefers-reduced-motion: reduce)"),

  // Keep the theme button's label, tooltip, and pressed state in sync.
  updateThemeLabel() {
    const { $ } = Bloom;
    const { ui } = Bloom.getLocale();
    const dark = document.documentElement.dataset.theme === "dark";
    $("#theme").setAttribute("aria-label", ui.darkTheme);
    $("#theme").setAttribute("aria-pressed", String(dark));
    $("#theme").title = dark ? ui.switchLight : ui.switchDark;
  },

  // Apply a light or dark theme and optionally save the user's choice.
  setTheme(dark, persist = true) {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    Bloom.$('meta[name="theme-color"]').content = dark ? "#101013" : "#faf8f3";
    if (persist) Bloom.storage.set("bloom-theme", dark ? "dark" : "light");
    Bloom.preferences.updateThemeLabel();
  },

  // Toggle the current theme after the visitor presses the theme button.
  toggleTheme() {
    Bloom.preferences.setTheme(
      document.documentElement.dataset.theme !== "dark",
    );
  },

  // Follow operating system theme changes until the visitor saves a preference.
  handleThemeChange(event) {
    if (!Bloom.storage.get("bloom-theme")) {
      Bloom.preferences.setTheme(event.matches, false);
    }
  },

  // Enable or disable reduced motion and optionally save the preference.
  setCalm(enabled, persist = true) {
    document.documentElement.classList.toggle("calm", enabled);
    Bloom.$("#calm").setAttribute("aria-pressed", String(enabled));
    if (persist) Bloom.storage.set("bloom-calm", String(enabled));
  },

  // Toggle the existing reduced-motion control.
  toggleCalm() {
    Bloom.preferences.setCalm(
      !document.documentElement.classList.contains("calm"),
    );
  },

  // Follow system motion changes only while no explicit choice has been saved.
  handleMotionChange(event) {
    if (Bloom.storage.get("bloom-calm") === null) {
      Bloom.preferences.setCalm(event.matches, false);
    }
  },

  // Restore preferences and register their buttons and media-query listeners.
  init() {
    const { $, storage, watchMedia } = Bloom;
    const preferences = Bloom.preferences;
    preferences.setTheme(
      storage.get("bloom-theme")
        ? storage.get("bloom-theme") === "dark"
        : preferences.prefersDark.matches,
      false,
    );
    $("#theme").addEventListener("click", preferences.toggleTheme);
    watchMedia(preferences.prefersDark, preferences.handleThemeChange);
    preferences.setCalm(
      storage.get("bloom-calm") === null
        ? preferences.prefersReduced.matches
        : storage.get("bloom-calm") === "true",
      false,
    );
    $("#calm").addEventListener("click", preferences.toggleCalm);
    watchMedia(preferences.prefersReduced, preferences.handleMotionChange);
  },
};

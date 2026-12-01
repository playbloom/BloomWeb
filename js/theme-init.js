// Apply the saved or system theme before the stylesheet is painted.
(function applyInitialTheme() {
  try {
    const savedTheme = localStorage.getItem("bloom-theme");
    const darkTheme = savedTheme
      ? savedTheme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = darkTheme ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]').content = darkTheme
      ? "#101013"
      : "#faf8f3";
  } catch {
    // Leave the existing light theme in place when preferences cannot be read.
  }
})();

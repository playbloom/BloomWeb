Bloom.navigation = {
  // Update the section offset to match the actual sticky header height.
  updateHeaderOffset() {
    const header = Bloom.$(".header");
    document.documentElement.style.setProperty(
      "--header-offset",
      `${Math.ceil(header.getBoundingClientRect().height) + 18}px`,
    );
  },

  // Scroll to an existing section while respecting motion settings and modifier keys.
  followSection(event) {
    const link = event.currentTarget;
    const target = document.getElementById(link.getAttribute("href").slice(1));
    if (
      !target ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    const offset = Bloom.$(".header").getBoundingClientRect().height + 18;
    const top = Math.max(
      0,
      window.scrollY + target.getBoundingClientRect().top - offset,
    );
    const smooth =
      !Bloom.preferences.prefersReduced.matches &&
      !document.documentElement.classList.contains("calm");
    try {
      window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
    } catch {
      window.scrollTo(0, top);
    }
    try {
      history.pushState(null, "", link.getAttribute("href"));
    } catch {
      // Navigation works even with restricted history.
    }
  },

  // Observe header resizing and connect all existing in-page section links.
  init() {
    const navigation = Bloom.navigation;
    if (typeof ResizeObserver === "function") {
      new ResizeObserver(navigation.updateHeaderOffset).observe(
        Bloom.$(".header"),
      );
    }
    window.addEventListener("resize", navigation.updateHeaderOffset);
    navigation.updateHeaderOffset();
    for (const link of Bloom.$$('a[href^="#"]')) {
      link.addEventListener("click", navigation.followSection);
    }
  },
};

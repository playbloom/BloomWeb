// Initialize the existing features in their original order after the DOM is ready.
(function initializeWebsite() {
  "use strict";
  Bloom.language.init();
  Bloom.preferences.init();
  Bloom.navigation.init();
  Bloom.games.init();
  Bloom.dialogs.init();
  Bloom.booking.init();
  Bloom.faq.init();
  Bloom.language.update(Bloom.state.language, false);
})();

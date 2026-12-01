Bloom.faq = {
  // Close the other FAQ answers when the visitor opens an answer.
  handleToggle(event) {
    const detail = event.currentTarget;
    if (detail.open) {
      for (const other of Bloom.$$(".faq-list details")) {
        if (other !== detail) other.open = false;
      }
    }
  },

  // Register the existing single-open behavior for all FAQ entries.
  init() {
    for (const detail of Bloom.$$(".faq-list details")) {
      detail.addEventListener("toggle", Bloom.faq.handleToggle);
    }
  },
};

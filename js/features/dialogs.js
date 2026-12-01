Bloom.dialogs = {
  trigger: null,

  // Open a native dialog and remember the control that should regain focus.
  open(id, trigger) {
    Bloom.dialogs.trigger = trigger;
    document.getElementById(id).showModal();
    document.body.classList.add("modal-open");
  },

  // Open the demo request dialog from its existing call-to-action button.
  openDemo(event) {
    Bloom.dialogs.open("demo-dialog", event.currentTarget);
  },

  // Open the privacy dialog from the footer.
  openPrivacy(event) {
    Bloom.dialogs.open("privacy-dialog", event.currentTarget);
  },

  // Close the dialog identified by a close button's data attribute.
  closeFromButton(event) {
    document.getElementById(event.currentTarget.dataset.close).close();
  },

  // Restore page scrolling and return focus when a dialog closes.
  handleClose() {
    document.body.classList.remove("modal-open");
    Bloom.dialogs.trigger?.focus({ preventScroll: true });
  },

  // Dismiss a dialog only when a click falls outside its visible rectangle.
  handleBackdropClick(event) {
    const dialog = event.currentTarget;
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      dialog.close();
    }
  },

  // Attach dialog open, close, and backdrop handlers.
  init() {
    const { $, $$ } = Bloom;
    const dialogs = Bloom.dialogs;
    $("#open-demo").addEventListener("click", dialogs.openDemo);
    $("#privacy-open").addEventListener("click", dialogs.openPrivacy);
    for (const button of $$("[data-close]")) {
      button.addEventListener("click", dialogs.closeFromButton);
    }
    for (const dialog of $$("dialog")) {
      dialog.addEventListener("close", dialogs.handleClose);
      dialog.addEventListener("click", dialogs.handleBackdropClick);
    }
  },
};

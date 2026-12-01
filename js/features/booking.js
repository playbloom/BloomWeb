Bloom.booking = {
  emailDraft: "",

  // Validate the form and prepare the same localized email and copyable fallback.
  handleSubmit(event) {
    event.preventDefault();
    const { $ } = Bloom;
    const locale = Bloom.getLocale();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    if (!name) {
      form.elements.name.setCustomValidity(locale.ui.nameRequired);
      form.elements.name.reportValidity();
      return;
    }
    const email = String(data.get("email")).trim();
    const role = form.elements.role.selectedOptions[0].textContent;
    const message = String(data.get("message")).trim();
    Bloom.booking.emailDraft = locale.email.compose({
      name,
      email,
      role,
      message,
    });
    $("#request-text").value = Bloom.booking.emailDraft;
    $("#email-fallback").hidden = false;
    $("#copy-status").textContent = "";
    const mailto = `mailto:bloom26qa@gmail.com?subject=${encodeURIComponent(locale.email.subject)}&body=${encodeURIComponent(Bloom.booking.emailDraft)}`;
    const link = document.createElement("a");
    link.href = mailto;
    link.click();
  },

  // Clear the custom name validation message as the visitor edits the field.
  clearNameValidation(event) {
    event.target.setCustomValidity("");
  },

  // Copy the prepared request, or select it for manual copying if access is denied.
  async copyRequest() {
    const { $ } = Bloom;
    try {
      await navigator.clipboard.writeText(Bloom.booking.emailDraft);
      $("#copy-status").textContent = Bloom.getLocale().ui.copied;
    } catch {
      $("#request-text").focus();
      $("#request-text").select();
      $("#copy-status").textContent = Bloom.getLocale().ui.copyFallback;
    }
  },

  // Connect the existing booking form, validation, and copy-request controls.
  init() {
    const form = Bloom.$("#demo-form");
    form.addEventListener("submit", Bloom.booking.handleSubmit);
    form.elements.name.addEventListener(
      "input",
      Bloom.booking.clearNameValidation,
    );
    Bloom.$("#copy-request").addEventListener(
      "click",
      Bloom.booking.copyRequest,
    );
  },
};

Bloom.games = {
  current: "bag",
  selected: new Set(),
  feedbackKey: "",

  // Build an activity option with the same icon, label, and selection state.
  makeItem(label, svg, value, extra = "", color = "") {
    const chosen = Bloom.games.selected.has(value);
    return `<button class="item-button${chosen ? " selected" : ""}" data-item="${value}"${chosen ? ' disabled aria-pressed="true"' : ' aria-pressed="false"'}${color ? ` style="color:${color}"` : ""}>${svg}<span>${label}</span>${extra}</button>`;
  },

  // Render the active preview using its original markup and current locale.
  render() {
    const { $, $$, icons: icon } = Bloom;
    const {
      current: currentGame,
      selected,
      feedbackKey,
      makeItem,
    } = Bloom.games;
    const copy = Bloom.getLocale().games[currentGame];
    $("#game-location").textContent = copy.location;
    $("#game-title").innerHTML = copy.title;
    $("#game-description").textContent = copy.body;
    const chips = [];
    for (const text of copy.skills) {
      const span = document.createElement("span");
      span.textContent = text;
      chips.push(span);
    }
    $("#game-skills").replaceChildren(...chips);
    let stage = "",
      options = "";
    if (currentGame === "bag") {
      const items = ["book", "water", "pencil"];
      let checklist = "";
      for (const [index, label] of copy.items.entries()) {
        checklist += `<span class="${selected.has(items[index]) ? "done" : ""}"><b aria-hidden="true">${selected.has(items[index]) ? "✓" : "○"}</b>${label}</span>`;
      }
      stage = `<div class="packing-list"><strong>${copy.list}</strong>${checklist}</div><div class="backpack" aria-hidden="true"><i></i><b></b><span></span></div>`;
      for (const [index, item] of items.entries()) {
        options += makeItem(copy.items[index], icon[item], item);
      }
      for (const [item, label] of Object.entries(copy.distractors)) {
        options += makeItem(label, icon[item], item);
      }
    } else if (currentGame === "laundry") {
      stage = `<div class="laundry-shirt">${icon.shirt}</div><span aria-hidden="true" style="color:#b2a88c;font-size:28px">${selected.has("blue") ? "✓" : "→"}</span><div class="laundry-basket" aria-hidden="true">${selected.has("blue") ? "✓" : "?"}</div>`;
      options =
        makeItem(copy.items[0], icon.basket, "blue", "", "#93abc7") +
        makeItem(copy.items[1], icon.basket, "pink", "", "#cea4b4");
    } else {
      stage = `<div class="coin-display"><div class="coin-stack">${copy.budgetAmount}</div><small>${copy.budget} · ${copy.currency}</small></div><div style="width:65px;height:65px">${icon.apple}</div>`;
      options =
        makeItem(
          copy.items[0],
          icon.apple,
          "apple",
          `<span class="market-price">${copy.applePrice} ${copy.currency}</span>`,
        ) +
        makeItem(
          copy.items[1],
          icon.smoothie,
          "smoothie",
          `<span class="market-price">${copy.smoothiePrice} ${copy.currency}</span>`,
        );
    }
    $("#preview-content").innerHTML =
      `<h4 class="preview-question">${copy.question}</h4><p class="preview-instruction">${copy.instruction}</p><div class="preview-stage">${stage}</div><div class="item-options${currentGame === "bag" ? " item-options-bag" : ""}">${options}</div>`;
    if (
      (currentGame === "laundry" && selected.has("blue")) ||
      (currentGame === "market" && selected.has("apple"))
    ) {
      for (const button of $$("#preview-content button")) {
        button.disabled = true;
      }
    }
    $("#game-feedback").textContent = copy[feedbackKey] || copy.start;
    $("#game-feedback").classList.toggle(
      "bag-retry",
      currentGame === "bag" && feedbackKey === "retry",
    );
  },

  // Select an activity, clear its progress, and update the accessible tabs.
  choose(game) {
    Bloom.games.current = game;
    Bloom.games.selected = new Set();
    Bloom.games.feedbackKey = "";
    for (const button of Bloom.$$("[data-game]")) {
      const active = button.dataset.game === game;
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    }
    Bloom.$("#game-panel").setAttribute("aria-labelledby", `tab-${game}`);
    Bloom.games.render();
  },

  // Open the activity associated with a clicked or tapped tab.
  handleTabClick(event) {
    Bloom.games.choose(event.currentTarget.dataset.game);
  },

  // Move between activity tabs with Home, End, and direction-aware arrow keys.
  handleTabKeydown(event) {
    const tabs = Bloom.$$("[data-game]");
    let index = tabs.indexOf(event.currentTarget);
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home") index = 0;
    else if (event.key === "End") index = tabs.length - 1;
    else {
      const direction =
        (event.key === "ArrowRight" ? 1 : -1) *
        (Bloom.state.language === "ar" ? -1 : 1);
      index = (index + direction + tabs.length) % tabs.length;
    }
    Bloom.games.choose(tabs[index].dataset.game);
    tabs[index].focus();
  },

  // Restart the active preview without changing its selected tab.
  reset() {
    Bloom.games.selected.clear();
    Bloom.games.feedbackKey = "";
    Bloom.games.render();
  },

  // Apply the original activity rules and preserve focus for keyboard activation.
  handleItemClick(event) {
    const { $ } = Bloom;
    const games = Bloom.games;
    const button =
      event.target instanceof Element
        ? event.target.closest("[data-item]")
        : null;
    if (!button || button.disabled) return;
    const item = button.dataset.item;
    if (games.current === "bag") {
      if (["book", "water", "pencil"].includes(item)) {
        games.selected.add(item);
        games.feedbackKey = games.selected.size === 3 ? "success" : "progress";
      } else {
        games.feedbackKey = "retry";
      }
    } else {
      const correct = games.current === "laundry" ? "blue" : "apple";
      if (item === correct) {
        games.selected.add(item);
        games.feedbackKey = "success";
      } else {
        games.feedbackKey = "retry";
      }
    }
    games.render();
    if (event.detail === 0) {
      const sameButton = $(`#preview-content [data-item="${item}"]`);
      const nextButton =
        sameButton && !sameButton.disabled
          ? sameButton
          : $("#preview-content button:not(:disabled)");
      (nextButton || $("#reset-game")).focus({ preventScroll: true });
    }
  },

  // Register the existing mouse, touch, keyboard, and reset interactions.
  init() {
    for (const button of Bloom.$$("[data-game]")) {
      button.addEventListener("click", Bloom.games.handleTabClick);
      button.addEventListener("keydown", Bloom.games.handleTabKeydown);
    }
    Bloom.$("#reset-game").addEventListener("click", Bloom.games.reset);
    Bloom.$("#preview-content").addEventListener(
      "click",
      Bloom.games.handleItemClick,
    );
  },
};

const { categories = [], tools = [] } = window.AF_DATA || {};

const state = {
  query: "",
  category: "all"
};

const selectors = {
  header: document.querySelector("[data-header]"),
  pillbar: document.querySelector("[data-pillbar]"),
  menuButton: document.querySelector("[data-menu-button]"),
  mobileMenu: document.querySelector("[data-mobile-menu]"),
  searchInput: document.querySelector("#tool-search"),
  searchForm: document.querySelector("#tool-search-form"),
  clearSearch: document.querySelector("[data-clear-search]"),
  searchKbd: document.querySelector("[data-search-kbd]"),
  resultCount: document.querySelector("#result-count"),
  heroToolCount: document.querySelector("#hero-tool-count"),
  heroCategoryCount: document.querySelector("#hero-category-count"),
  categoryFilters: document.querySelector("#category-filters"),
  searchResults: document.querySelector("#search-results"),
  searchResultsTitle: document.querySelector("#search-results-title"),
  searchResultsSub: document.querySelector("#search-results-sub"),
  searchResultsList: document.querySelector("#search-results-list"),
  freeToolsList: document.querySelector("#free-tools-list"),
  categoryList: document.querySelector("#category-list"),
  toolList: document.querySelector("#tool-list"),
  toolsTitle: document.querySelector("#tools-title"),
  toolsSubtitle: document.querySelector("#tools-subtitle"),
  clearFilter: document.querySelector("#clear-filter"),
  emptyState: document.querySelector("#empty-state")
};

const badgeLabels = {
  free: "Darmowe",
  new: "Nowe",
  oss: "Open Source",
  limited: "Free limits"
};

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[-_./]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getSearchableText(tool) {
  return normalizeText([
    tool.name,
    tool.description,
    tool.tagline,
    tool.category,
    tool.tag,
    tool.tags,
    tool.pricing,
    tool.badgeKind,
    badgeLabels[tool.badgeKind],
    ...(tool.badges || [])
  ].flat().filter(Boolean).join(" "));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function plTools(count) {
  if (count === 1) return "narzedzie";
  const lastDigit = count % 10;
  const lastTwo = count % 100;
  if (lastDigit >= 2 && lastDigit <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) return "narzedzia";
  return "narzedzi";
}

function getToolLink(tool) {
  return tool.affiliateUrl || tool.url;
}

function getInitials(name) {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getCategoryByName(name) {
  return categories.find((category) => category.name === name);
}

function isFreeTool(tool) {
  return tool.badgeKind === "free" || normalizeText(tool.pricing).includes("100");
}

function createTile({ grad, glyph, image, label }) {
  const tile = document.createElement("span");
  tile.className = "letter-tile";
  tile.style.setProperty("--tile-a", grad?.[0] || "#a78bfa");
  tile.style.setProperty("--tile-b", grad?.[1] || "#7c3aed");
  tile.setAttribute("aria-hidden", "true");

  if (image) {
    const logo = document.createElement("img");
    logo.className = "tool-logo";
    logo.src = image;
    logo.alt = "";
    tile.append(logo);
  } else {
    tile.textContent = glyph || getInitials(label);
  }

  return tile;
}

function createBadge(kind) {
  const badge = document.createElement("span");
  badge.className = `badge badge-${kind || "new"}`;
  badge.textContent = badgeLabels[kind] || "Nowe";
  return badge;
}

function createToolCard(tool) {
  const article = document.createElement("article");
  article.className = "tool-card";
  article.dataset.toolId = tool.id;
  article.dataset.category = tool.category;

  const top = document.createElement("div");
  top.className = "card-top";
  top.append(
    createTile({ grad: tool.grad, glyph: tool.glyph, image: tool.image, label: tool.name }),
    createBadge(tool.badgeKind)
  );

  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML = `
    <h3>${escapeHtml(tool.name)}</h3>
    <p class="tool-description">${escapeHtml(tool.tagline)}</p>
  `;

  const foot = document.createElement("div");
  foot.className = "card-foot";
  foot.innerHTML = `
    <span class="card-tag">${escapeHtml(tool.tag || tool.category)} - ${escapeHtml(tool.pricing)}</span>
    <a class="card-cta" href="${escapeHtml(getToolLink(tool))}" target="_blank" rel="noopener sponsored">
      Otworz <span aria-hidden="true">-></span>
    </a>
  `;

  article.append(top, body, foot);
  return article;
}

function renderTools(target, items) {
  const fragment = document.createDocumentFragment();
  items.forEach((tool) => fragment.append(createToolCard(tool)));
  target.replaceChildren(fragment);
}

function renderCategories() {
  const fragment = document.createDocumentFragment();

  categories.forEach((category) => {
    const matchingTools = tools.filter((tool) => tool.category === category.name);
    const card = document.createElement("button");
    card.className = "category-card";
    card.type = "button";
    card.dataset.category = category.id;

    const tile = createTile({ grad: category.grad, glyph: category.glyph, label: category.name });
    const text = document.createElement("span");
    text.className = "category-text";
    text.innerHTML = `
      <span class="category-name">${escapeHtml(category.name)}</span>
      <span class="category-blurb">${escapeHtml(category.description)}</span>
    `;

    const count = document.createElement("span");
    count.className = "category-count";
    count.textContent = matchingTools.length;

    card.append(tile, text, count);
    fragment.append(card);
  });

  selectors.categoryList.replaceChildren(fragment);
}

function renderCategoryFilters() {
  const filters = [
    { id: "all", name: "Wszystkie" },
    { id: "free", name: "Darmowe" },
    ...categories.map((category) => ({ id: category.id, name: category.name }))
  ];
  const fragment = document.createDocumentFragment();

  filters.forEach((filter) => {
    const button = document.createElement("button");
    button.className = `filter-pill${filter.id === "free" ? " is-free" : ""}`;
    button.type = "button";
    button.textContent = filter.name;
    button.dataset.category = filter.id;
    button.setAttribute("aria-pressed", String(filter.id === state.category));
    fragment.append(button);
  });

  selectors.categoryFilters.replaceChildren(fragment);
}

function getFilteredTools() {
  const query = normalizeText(state.query);
  const isSearching = query.length > 0;

  return tools.filter((tool) => {
    const category = getCategoryByName(tool.category);
    const matchesCategory =
      isSearching ||
      state.category === "all" ||
      (state.category === "free" && isFreeTool(tool)) ||
      category?.id === state.category;

    return matchesCategory && getSearchableText(tool).includes(query);
  });
}

function getCategoryTitle() {
  if (state.category === "all") return "Wszystkie narzedzia AI";
  if (state.category === "free") return "Darmowe narzedzia AI";
  return `Narzedzia: ${categories.find((category) => category.id === state.category)?.name || "AI"}`;
}

function updateFilterButtons() {
  selectors.categoryFilters.querySelectorAll(".filter-pill").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.category === state.category));
  });
}

function updateSearchChrome() {
  const hasQuery = state.query.trim().length > 0;
  selectors.clearSearch.hidden = !hasQuery;
  selectors.searchKbd.hidden = hasQuery;
}

function updateDirectory() {
  const filteredTools = getFilteredTools();
  const searching = state.query.trim().length > 0;

  selectors.searchResults.hidden = !searching;
  if (searching) {
    selectors.searchResultsTitle.textContent = filteredTools.length
      ? `${filteredTools.length} ${plTools(filteredTools.length)} dla "${state.query.trim()}"`
      : `Brak wynikow dla "${state.query.trim()}"`;
    selectors.searchResultsSub.textContent = filteredTools.length
      ? "Wynik globalny - aktywny filtr kategorii jest ignorowany podczas wyszukiwania."
      : "Sprobuj ogolniejszego hasla albo wybierz inna kategorie.";
    renderTools(selectors.searchResultsList, filteredTools);
    selectors.emptyState.hidden = filteredTools.length > 0;
  }

  selectors.toolsTitle.textContent = getCategoryTitle();
  selectors.toolsSubtitle.textContent = `${filteredTools.length} ${plTools(filteredTools.length)}${state.category !== "all" ? " w tym widoku" : " i wciaz przybywa"}.`;
  selectors.clearFilter.hidden = state.category === "all";
  selectors.resultCount.textContent = `${filteredTools.length} ${plTools(filteredTools.length)} znaleziono`;

  renderTools(selectors.toolList, filteredTools);
  updateFilterButtons();
  updateSearchChrome();
}

function setCategory(category, scrollToTools = false) {
  state.category = category;
  updateDirectory();

  if (scrollToTools) {
    document.querySelector("#all-tools").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function closeMobileMenu() {
  selectors.mobileMenu.hidden = true;
  selectors.menuButton.setAttribute("aria-expanded", "false");
}

function bindEvents() {
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY > 12;
    selectors.header.classList.toggle("is-scrolled", scrolled);
    selectors.pillbar.classList.toggle("is-stuck", scrolled);
  }, { passive: true });

  selectors.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  selectors.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    updateDirectory();
  });

  selectors.clearSearch.addEventListener("click", () => {
    selectors.searchInput.value = "";
    state.query = "";
    selectors.searchInput.focus();
    updateDirectory();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && document.activeElement !== selectors.searchInput) {
      event.preventDefault();
      selectors.searchInput.focus();
    }
  });

  selectors.categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    setCategory(button.dataset.category);
  });

  selectors.categoryList.addEventListener("click", (event) => {
    const card = event.target.closest("[data-category]");
    if (!card) return;
    setCategory(card.dataset.category, true);
  });

  selectors.clearFilter.addEventListener("click", () => {
    setCategory("all");
  });

  document.addEventListener("click", (event) => {
    const filterLink = event.target.closest("[data-filter-link]");
    if (!filterLink) return;
    const category = filterLink.dataset.filterLink;
    if (!category) return;
    setCategory(category, true);
    closeMobileMenu();
  });

  selectors.menuButton.addEventListener("click", () => {
    const expanded = selectors.menuButton.getAttribute("aria-expanded") === "true";
    selectors.mobileMenu.hidden = expanded;
    selectors.menuButton.setAttribute("aria-expanded", String(!expanded));
  });

  selectors.mobileMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMobileMenu();
  });
}

function init() {
  selectors.heroToolCount.textContent = tools.length;
  selectors.heroCategoryCount.textContent = categories.length;

  renderCategoryFilters();
  renderCategories();
  renderTools(selectors.freeToolsList, tools.filter(isFreeTool).slice(0, 4));
  updateDirectory();
  bindEvents();
}

init();

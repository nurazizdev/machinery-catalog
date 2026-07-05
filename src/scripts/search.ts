interface SearchItem {
  slug: string;
  name: string;
  shortDescription: string;
  category: string;
  categoryName: string;
  image: string;
}

function getLangPrefix(): string {
  return location.pathname.startsWith("/ru") ? "/ru" : "";
}

let indexPromise: Promise<SearchItem[]> | null = null;
function loadIndex(): Promise<SearchItem[]> {
  if (!indexPromise) {
    indexPromise = fetch(`${getLangPrefix()}/search-index.json`).then((r) => r.json());
  }
  return indexPromise;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}

function renderResults(resultsEl: HTMLElement, items: SearchItem[], q: string, noResultsText: string) {
  if (!q) {
    resultsEl.classList.add("hidden");
    resultsEl.innerHTML = "";
    return;
  }
  const matches = items
    .filter(
      (it) =>
        it.name.toLowerCase().includes(q) ||
        it.shortDescription.toLowerCase().includes(q) ||
        it.categoryName.toLowerCase().includes(q)
    )
    .slice(0, 8);

  const productBase = `${getLangPrefix()}/products`;
  if (matches.length === 0) {
    resultsEl.innerHTML = `<p class="p-4 text-sm text-ink-500">${escapeHtml(noResultsText)}</p>`;
  } else {
    resultsEl.innerHTML = matches
      .map(
        (m) => `
        <a href="${productBase}/${m.slug}" class="flex items-center gap-3 border-b border-ink-100 p-3 last:border-b-0 hover:bg-accent-50 transition-colors">
          <img src="${m.image}" alt="" width="48" height="48" class="h-12 w-12 shrink-0 rounded-md object-cover bg-ink-50" />
          <span class="min-w-0">
            <span class="block truncate text-sm font-semibold text-ink-900">${escapeHtml(m.name)}</span>
            <span class="block text-xs text-accent-600">${escapeHtml(m.categoryName)}</span>
          </span>
        </a>`
      )
      .join("");
  }
  resultsEl.classList.remove("hidden");
}

function wireSearchInput(input: HTMLInputElement, resultsEl: HTMLElement, noResultsText: string) {
  let debounceTimer: number;
  input.addEventListener("input", () => {
    window.clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(async () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        resultsEl.classList.add("hidden");
        resultsEl.innerHTML = "";
        return;
      }
      const items = await loadIndex();
      renderResults(resultsEl, items, q, noResultsText);
    }, 150);
  });
  input.addEventListener("focus", () => {
    if (input.value.trim() && resultsEl.innerHTML) resultsEl.classList.remove("hidden");
  });
}

document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  document.querySelectorAll<HTMLElement>("[data-search-results]").forEach((el) => {
    if (!target.closest("[data-search-form]")) el.classList.add("hidden");
  });
});

document.querySelectorAll<HTMLFormElement>("[data-search-form]").forEach((form) => {
  const input = form.querySelector<HTMLInputElement>("input[type='search']");
  const resultsEl = form.querySelector<HTMLElement>("[data-search-results]");
  const noResultsText = form.dataset.noResults ?? "No results";
  if (input && resultsEl) wireSearchInput(input, resultsEl, noResultsText);
});

import { normalizeSearchValue, searchEntries } from './search-query.js';

const form = document.querySelector('[data-search-form]');
const input = document.querySelector('[data-search-input]');
const count = document.querySelector('[data-search-count]');
const empty = document.querySelector('[data-search-empty]');
const rows = [...document.querySelectorAll('[data-recipe-id]')];
const sections = [...document.querySelectorAll('[data-chapter-section]')];
if (form && input && count && empty && rows.length) {
  const originalSectionRows = new Map(sections.map((section) => [section, [...section.querySelectorAll('[data-recipe-id]')]]));
  let entries = [];
  let pendingFrame = 0;

  const updateUrl = (query) => {
    const url = new URL(window.location.href);
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  };

  const setCount = (query, visibleCount) => {
    count.textContent = query ? `${visibleCount} results found` : `${rows.length} recipes`;
  };

  const restoreOrder = () => {
    for (const [section, sectionRows] of originalSectionRows) {
      const list = section.querySelector('.recipe-list');
      for (const row of sectionRows) list.append(row);
    }
  };

  const applySearch = (query, shouldUpdateUrl = true) => {
    const normalizedQuery = normalizeSearchValue(query);
    if (shouldUpdateUrl) updateUrl(normalizedQuery);

    if (!normalizedQuery) {
      restoreOrder();
      for (const row of rows) row.hidden = false;
      for (const section of sections) section.hidden = false;
      empty.hidden = true;
      setCount('', rows.length);
      return;
    }

    const scored = searchEntries(entries, normalizedQuery);
    const visibleIds = new Set(scored.map((item) => item.entry.id));
    const scoreRankById = new Map(scored.map((item, index) => [item.entry.id, index]));

    for (const row of rows) row.hidden = !visibleIds.has(row.dataset.recipeId);
    for (const section of sections) {
      const visibleRows = [...section.querySelectorAll('[data-recipe-id]')].filter((row) => !row.hidden);
      section.hidden = visibleRows.length === 0;
      visibleRows
        .sort((a, b) => scoreRankById.get(a.dataset.recipeId) - scoreRankById.get(b.dataset.recipeId))
        .forEach((row) => section.querySelector('.recipe-list').append(row));
    }

    empty.hidden = scored.length > 0;
    setCount(normalizedQuery, scored.length);
  };

  const scheduleSearch = () => {
    window.cancelAnimationFrame(pendingFrame);
    pendingFrame = window.requestAnimationFrame(() => applySearch(input.value));
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const firstVisibleRow = rows.find((row) => !row.hidden);
    if (firstVisibleRow) window.location.href = firstVisibleRow.href;
  });
  input.addEventListener('input', scheduleSearch);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      input.value = '';
      applySearch('');
    }
  });
  window.addEventListener('popstate', () => {
    input.value = new URLSearchParams(window.location.search).get('q') ?? '';
    applySearch(input.value, false);
  });

  fetch('assets/search-index.json')
    .then((response) => response.json())
    .then((index) => {
      entries = index.recipes ?? [];
      input.value = new URLSearchParams(window.location.search).get('q') ?? '';
      applySearch(input.value, false);
    })
    .catch(() => {
      empty.hidden = false;
      empty.textContent = '검색 데이터를 불러오지 못했습니다.';
      setCount('', rows.length);
    });
}

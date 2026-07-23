const storageKeys = {
  recent: 'aeMotionRecipe.recentlyViewed',
  favorites: 'aeMotionRecipe.favorites',
  pins: 'aeMotionRecipe.pins',
};
const maxRecent = 10;

const readJson = (key, fallback) => {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};
const writeJson = (key, value) => {
  window.localStorage.setItem(key, JSON.stringify(value));
};
const unique = (values) => [...new Set(values)];
const readIds = (key) => readJson(key, []).filter((id) => typeof id === 'string');
const writeIds = (key, ids) => writeJson(key, unique(ids));

const findRecipe = (recipes, id) => recipes.find((recipe) => recipe.id === id);
const setPressed = (button, value) => {
  button.setAttribute('aria-pressed', String(value));
  button.dataset.active = String(value);
};

const updateRecipeButtons = (recipeId) => {
  const favorites = readIds(storageKeys.favorites);
  const pins = readIds(storageKeys.pins);
  for (const button of document.querySelectorAll('[data-favorite-button]')) setPressed(button, favorites.includes(recipeId));
  for (const button of document.querySelectorAll('[data-pin-button]')) setPressed(button, pins.includes(recipeId));
};

const toggleId = (key, id) => {
  const ids = readIds(key);
  const next = ids.includes(id) ? ids.filter((item) => item !== id) : [id, ...ids];
  writeIds(key, next);
  return next.includes(id);
};


const setCopyStatus = (button, status, label) => {
  const statusElement = document.querySelector('[data-copy-status]');
  button.textContent = label;
  if (statusElement) statusElement.textContent = status;
};

const fallbackCopy = (text) => {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.append(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    textarea.remove();
    return copied;
  } catch {
    return false;
  }
};

const copyExpression = async (button) => {
  const source = document.querySelector('[data-copy-source]');
  if (!source) return;
  try {
    const text = source.textContent;
    try {
      if (window.navigator.clipboard?.writeText) {
        await window.navigator.clipboard.writeText(text);
      } else if (!fallbackCopy(text)) {
        throw new Error('Fallback copy failed');
      }
    } catch {
      if (!fallbackCopy(text)) throw new Error('Copy failed');
    }
    setCopyStatus(button, 'Copied', 'Copied ✓');
    window.setTimeout(() => setCopyStatus(button, '', 'Copy'), 1600);
  } catch {
    setCopyStatus(button, 'Copy failed', 'Copy');
  }
};

const recordRecent = (recipe) => {
  if (!recipe?.id) return;
  const current = readJson(storageKeys.recent, []);
  const next = [recipe, ...current.filter((item) => item.id !== recipe.id)].slice(0, maxRecent);
  if (JSON.stringify(current) !== JSON.stringify(next)) writeJson(storageKeys.recent, next);
};

const recipeCard = (recipe, actionLabel = '') => `<a class="recipe-row" href="${recipe.href}"><span>#${recipe.number}</span><strong>${recipe.title}</strong><em>${actionLabel || recipe.chapter?.title || ''}</em></a>`;
const renderList = ({ container, ids, recipes, emptyLabel }) => {
  const items = ids.map((id) => findRecipe(recipes, id)).filter(Boolean);
  if (!items.length) {
    container.innerHTML = `<p class="empty-state">${emptyLabel}</p>`;
    return;
  }
  container.innerHTML = items.map((recipe) => recipeCard(recipe)).join('');
};
const renderRecent = ({ container, recent }) => {
  if (!recent.length) {
    container.innerHTML = '<p class="empty-state">최근 본 레시피가 없습니다.</p>';
    return;
  }
  container.innerHTML = recent.map((recipe) => recipeCard(recipe, 'Recently viewed')).join('');
};

const initRecipePage = () => {
  const recipeElement = document.querySelector('[data-current-recipe]');
  if (!recipeElement) return;
  const recipe = {
    id: recipeElement.dataset.recipeId,
    number: recipeElement.dataset.recipeNumber,
    title: recipeElement.dataset.recipeTitle,
    href: recipeElement.dataset.recipeUrl,
    chapter: { title: recipeElement.dataset.chapterTitle },
  };
  recordRecent(recipe);
  updateRecipeButtons(recipe.id);

  document.addEventListener('click', (event) => {
    const copyButton = event.target.closest('[data-copy-button]');
    const favoriteButton = event.target.closest('[data-favorite-button]');
    const pinButton = event.target.closest('[data-pin-button]');
    if (copyButton) {
      copyExpression(copyButton);
      return;
    }
    if (!favoriteButton && !pinButton) return;
    const active = favoriteButton
      ? toggleId(storageKeys.favorites, recipe.id)
      : toggleId(storageKeys.pins, recipe.id);
    setPressed(favoriteButton ?? pinButton, active);
  });
};

const initHomePage = () => {
  const pinnedContainer = document.querySelector('[data-pinned-recipes]');
  const favoritesContainer = document.querySelector('[data-favorite-recipes]');
  const recentContainer = document.querySelector('[data-recent-recipes]');
  if (!pinnedContainer || !favoritesContainer || !recentContainer) return;

  fetch('assets/search-index.json')
    .then((response) => response.json())
    .then((index) => {
      const recipes = index.recipes ?? [];
      renderList({ container: pinnedContainer, ids: readIds(storageKeys.pins), recipes, emptyLabel: '고정한 레시피가 없습니다.' });
      renderList({ container: favoritesContainer, ids: readIds(storageKeys.favorites), recipes, emptyLabel: '즐겨찾기한 레시피가 없습니다.' });
      renderRecent({ container: recentContainer, recent: readJson(storageKeys.recent, []) });
    });
};

initRecipePage();
initHomePage();

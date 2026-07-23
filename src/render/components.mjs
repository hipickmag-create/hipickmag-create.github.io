import { escapeHtml } from './html.mjs';
import { renderMarkdownBlocks } from './markdown.mjs';
import { recipeHref } from '../routing/recipes.mjs';

export const siteHeader = (prefix = '', extraLinks = '') => `<header class="site-header">
  <nav class="nav">
    <a class="brand" href="${prefix}index.html"><span class="brand-mark">AE</span> AE Motion Recipe</a>
    <div class="nav-links"><a href="${prefix}chapter.html">Chapters</a>${extraLinks}</div>
  </nav>
</header>`;

export const searchPanel = ({ action = 'chapter.html', countLabel = '', emptyLabel = '검색 결과가 없습니다.' } = {}) => `<form class="search-panel" action="${action}" data-search-form><span class="search-icon">⌘</span><label class="sr-only" for="q">익스프레션 검색</label><input id="q" name="q" placeholder="익스프레션 검색" data-search-input autocomplete="off" /><button>Search</button></form><p class="search-status" data-search-count aria-live="polite">${escapeHtml(countLabel)}</p><p class="search-empty" data-search-empty hidden>${escapeHtml(emptyLabel)}</p>`;

export const recipeRow = (recipe, prefix = '') => `<a class="recipe-row" href="${recipeHref(recipe, prefix)}" data-recipe-id="${escapeHtml(recipe.id)}"><span>#${escapeHtml(recipe.number)}</span><strong>${escapeHtml(recipe.title)}</strong><em>${escapeHtml(recipe.description)}</em></a>`;

export const chapterSection = (chapter, recipes, prefix = '') => `<section class="chapter-section" data-chapter-section data-chapter-id="${escapeHtml(chapter.number)}" data-chapter-title="${escapeHtml(chapter.title)}" data-chapter-subtitle="${escapeHtml(chapter.subtitle)}" data-chapter-description="${escapeHtml(chapter.description ?? chapter.recipes[0]?.description ?? chapter.subtitle)}">
  <p class="eyebrow">Chapter ${escapeHtml(chapter.number)}</p>
  <h2>${escapeHtml(chapter.title)}</h2>
  <p>${escapeHtml(chapter.subtitle)}</p>
  <div class="recipe-list">${recipes.map((recipe) => recipeRow(recipe, prefix)).join('')}</div>
</section>`;

export const breadcrumbs = (items) => `<nav class="breadcrumbs" aria-label="Breadcrumb">${items.map((item, index) => {
  const label = escapeHtml(item.label);
  return index === items.length - 1 ? `<span aria-current="page">${label}</span>` : `<a href="${item.href}">${label}</a>`;
}).join('<span aria-hidden="true">/</span>')}</nav>`;

export const recipeActions = () => `<div class="recipe-actions" aria-label="Recipe actions"><button type="button" data-favorite-button aria-pressed="false">☆ Favorite</button><button type="button" data-pin-button aria-pressed="false">📌 Pin</button></div>`;

export const recipeBadges = ({ property, difficulty, tags }) => `<div class="recipe-badges"><span class="badge">${escapeHtml(property)}</span>${difficulty ? `<span class="badge">${escapeHtml(difficulty)}</span>` : ''}${tags.length ? tags.map((tag) => `<span class="badge">${escapeHtml(tag)}</span>`).join('') : '<span class="badge muted">No tags</span>'}</div>`;

export const resultPreview = (preview) => {
  if (!preview?.src) return '<div class="preview-placeholder" aria-label="No preview available">No Preview Available</div>';
  const alt = escapeHtml(preview.alt ?? 'Recipe preview');
  if (preview.type === 'mp4') return `<video class="recipe-preview-media" src="${preview.src}" aria-label="${alt}" muted loop playsinline controls></video>`;
  return `<img class="recipe-preview-media" src="${preview.src}" alt="${alt}" loading="lazy" />`;
};

export const controlCards = (controls) => controls.length ? `<div class="control-grid">${controls.map((control) => `<div class="control-card"><strong>${escapeHtml(control['값'] ?? control.name ?? '')}</strong><span>${escapeHtml(control['의미'] ?? control.description ?? '')}</span><em>${escapeHtml(control['추천'] ?? control.recommended ?? '')}</em></div>`).join('')}</div>` : '';

export const codeBlock = (recipe) => `<div class="code-panel"><div class="code-toolbar"><span>Expression</span><button type="button" data-copy-button>Copy</button></div><pre><code data-copy-source>${escapeHtml(recipe.expression)}</code></pre><p class="copy-status" data-copy-status aria-live="polite"></p></div>`;

export const adjacentRecipeNavigation = ({ previousRecipe, nextRecipe }) => `<nav class="recipe-adjacent" aria-label="Recipe navigation"><div>${previousRecipe ? `<a href="${recipeHref(previousRecipe, '../')}">← Previous Recipe<br><strong>${escapeHtml(previousRecipe.title)}</strong></a>` : ''}</div><div>${nextRecipe ? `<a href="${recipeHref(nextRecipe, '../')}">Next Recipe →<br><strong>${escapeHtml(nextRecipe.title)}</strong></a>` : ''}</div></nav>`;

export const relatedRecipes = (recipes) => recipes.length ? `<section class="related-recipes"><h2>Related Recipes</h2><div class="recipe-list">${recipes.map((recipe) => recipeRow(recipe, '../')).join('')}</div></section>` : '';

export const userRecipeSection = ({ title, target, empty }) => `<section class="user-recipes"><div class="section-heading"><p class="eyebrow">${escapeHtml(title)}</p><h2>${escapeHtml(title)}</h2></div><div class="recipe-list" data-${target}><p class="empty-state">${escapeHtml(empty)}</p></div></section>`;

export const recipeDetail = (model) => {
  const { recipe, experience } = model;
  return `<main class="recipe-detail" data-current-recipe data-recipe-id="${escapeHtml(recipe.id)}" data-recipe-number="${escapeHtml(recipe.number)}" data-recipe-title="${escapeHtml(recipe.title)}" data-recipe-url="${escapeHtml(model.canonicalUrl)}" data-chapter-title="${escapeHtml(model.chapter.title)}">
  ${breadcrumbs(model.navigation.breadcrumbs)}
  <a class="back-link" href="../chapter.html">← Back to chapters</a>
  <p class="eyebrow">${escapeHtml(model.eyebrow)}</p>
  <h1>${escapeHtml(model.heading)}</h1>
  <p class="hero-description">${escapeHtml(experience.summary)}</p>
  ${recipeBadges(experience)}
  ${recipeActions()}
  <dl class="recipe-meta"><div><dt>적용 속성</dt><dd>${escapeHtml(recipe.property)}</dd></div><div><dt>결과</dt><dd>${escapeHtml(recipe.result)}</dd></div></dl>
  <h2>Result Preview</h2>
  ${resultPreview(experience.preview)}
  <h2>Expression</h2>
  ${codeBlock(recipe)}
  <h2>조절 가능한 값</h2>
  ${controlCards(experience.controls)}
  <div class="markdown-block">${renderMarkdownBlocks(recipe.controls)}</div>
  <h2>활용 예시</h2>
  <div class="markdown-block">${escapeHtml(recipe.examples)}</div>
  <h2>주의사항</h2>
  <div class="markdown-block">${escapeHtml(recipe.cautions)}</div>
  <h2>초보 TIP</h2>
  <div class="markdown-block">${escapeHtml(recipe.tip)}</div>
  <h2>함께 쓰면 좋은 레시피</h2>
  <div class="markdown-block">${escapeHtml(recipe.pairs)}</div>
  ${relatedRecipes(model.relatedRecipes)}
  ${adjacentRecipeNavigation(model.navigation)}
</main>`;
};

export const footer = () => '';

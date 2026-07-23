import { escapeHtml, renderDocument } from './html.mjs';
import { chapterSection, footer, recipeDetail, searchPanel, siteHeader, userRecipeSection } from './components.mjs';

export const renderHomePage = (model) => {
  const extraLinks = '<a href="#workflow">Workflow</a><a href="#preview">Preview</a>';
  const [firstChapter, lastChapter] = model.chapterCards;
  const body = `${siteHeader('./', extraLinks)}
  <main>
    <section class="hero"><div><p class="eyebrow">${escapeHtml(model.eyebrow)}</p><h1>${model.heading}</h1><p class="hero-description">${escapeHtml(model.description)}</p><form class="search-panel" action="chapter.html"><span class="search-icon">⌘</span><label class="sr-only" for="q">익스프레션 검색</label><input id="q" name="q" placeholder="익스프레션 검색" /><button>Search</button></form><div class="hero-meta"><span>${escapeHtml(model.chapterCountLabel)}</span><span>${escapeHtml(model.recipeCountLabel)}</span><span>Copy-ready Expressions</span></div></div><aside class="hero-card"><div class="card-window-bar"><span></span><span></span><span></span></div><div class="recipe-preview-header"><p>Featured Recipe</p><strong>${escapeHtml(model.featuredRecipeTitle)}</strong></div><pre><code>${escapeHtml(model.featuredExpression)}</code></pre></aside></section>
    ${userRecipeSection({ title: 'Pinned Recipes', target: 'pinned-recipes', empty: '고정한 레시피가 없습니다.' })}
    ${userRecipeSection({ title: 'Favorite Recipes', target: 'favorite-recipes', empty: '즐겨찾기한 레시피가 없습니다.' })}
    ${userRecipeSection({ title: 'Recently Viewed', target: 'recent-recipes', empty: '최근 본 레시피가 없습니다.' })}
    <section class="section"><div class="section-heading"><p class="eyebrow">Recipe Chapters</p><h2>움직임의 목적에 맞춰 빠르게 고르세요.</h2><p>기본 움직임부터 실무 모션까지, 현장에서 바로 쓰기 쉬운 흐름으로 정리했습니다.</p></div><div class="chapter-grid"><a class="chapter-card" href="${firstChapter.href}"><span class="chapter-number">${escapeHtml(firstChapter.number)}</span><span class="arrow">→</span><h3>${escapeHtml(firstChapter.title)}</h3><p>${escapeHtml(firstChapter.subtitle)}</p><strong>${escapeHtml(firstChapter.countLabel)}</strong></a><a class="chapter-card" href="${lastChapter.href}"><span class="chapter-number">${escapeHtml(lastChapter.number)}</span><span class="arrow">→</span><h3>${escapeHtml(lastChapter.title)}</h3><p>${escapeHtml(lastChapter.subtitle)}</p><strong>${escapeHtml(lastChapter.countLabel)}</strong></a></div></section>
    <section id="workflow" class="workflow"><div><span>01</span><h3>Find</h3><p>목적에 맞는 챕터와 레시피를 빠르게 찾습니다.</p></div><div><span>02</span><h3>Copy</h3><p>정리된 익스프레션 코드를 그대로 복사합니다.</p></div><div><span>03</span><h3>Adjust</h3><p>숫자만 바꿔 원하는 타이밍과 강도로 조정합니다.</p></div></section>
    <section id="preview" class="preview-panel"><p class="eyebrow">Built for motion designers</p><h2>AI 도구처럼 보이지 않는, 프로덕션용 레퍼런스 경험.</h2><p>불필요한 장식은 덜고 정보 구조와 복사 흐름이 먼저 보이도록 구성했습니다.</p></section>
  </main>${footer()}`;
  return renderDocument({ title: model.title, titleSuffix: '', body, prefix: './', scripts: ['assets/productivity.js'] });
};

export const renderChapterPage = (model, prefix = '') => {
  const chapterCards = model.chapters.map((chapter) => chapterSection(chapter, chapter.recipes, prefix)).join('\n');
  const body = `${siteHeader(prefix)}
  <main><section class="hero compact"><div><p class="eyebrow">${escapeHtml(model.eyebrow)}</p><h1>${escapeHtml(model.heading)}</h1><p class="hero-description">${escapeHtml(model.description)}</p>${searchPanel({ countLabel: `${model.search.count} recipes` })}</div></section>${chapterCards}</main>${footer()}`;
  return renderDocument({ title: model.title, body, prefix, scripts: ['assets/search.js'] });
};

export const renderRecipePage = (model) => renderDocument({
  title: model.title,
  prefix: '../',
  body: `${siteHeader('../')}
  ${recipeDetail(model)}${footer()}`,
  scripts: ['assets/productivity.js'],
});

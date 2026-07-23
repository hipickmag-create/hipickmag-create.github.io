import { createChapterNavigation } from './navigation.mjs';

export const createChapterPageModel = (repository) => ({
  type: 'chapter-index',
  title: 'Chapters',
  description: `${repository.getRecipeCount()}개 레시피를 목적별로 탐색하고 상세 페이지에서 바로 복사하세요.`,
  heading: '챕터별 익스프레션 레시피',
  eyebrow: 'Recipe Index',
  navigation: createChapterNavigation(),
  chapter: null,
  relatedRecipes: [],
  search: { query: '', results: [], count: repository.getRecipeCount() },
  canonicalUrl: 'chapter.html',
  relativeUrl: 'chapter.html',
  chapters: repository.getAllChapters().map((chapter) => ({
    number: chapter.number,
    title: chapter.title,
    subtitle: chapter.subtitle,
    recipes: repository.getRecipesByChapter(chapter),
  })),
});

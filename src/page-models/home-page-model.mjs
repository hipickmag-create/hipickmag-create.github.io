import { createHomeNavigation } from './navigation.mjs';

const featuredExpression = `amp = .08;
freq = 4.5;
decay = 7;

value * (1 + amp * Math.sin(freq * time) / Math.exp(decay * time));`;

const chapterDescription = (chapter) => chapter.description ?? chapter.summary ?? chapter.recipes[0]?.description ?? chapter.subtitle;

export const createHomePageModel = (repository) => {
  const chapters = repository.getAllChapters();
  return {
    type: 'home',
    title: 'AE Motion Recipe — After Effects Expression Library',
    description: '70+개의 익스프레션을 카테고리별로 정리했습니다.',
    heading: '필요한 익스프레션을<br>30초 안에 찾고,<br>바로 복사하세요.',
    eyebrow: 'After Effects Expression Library',
    navigation: createHomeNavigation(),
    chapter: null,
    relatedRecipes: [],
    canonicalUrl: 'index.html',
    relativeUrl: 'index.html',
    chapterCountLabel: `${repository.getChapterCount()} Chapters`,
    recipeCountLabel: '70+ Recipes',
    featuredRecipeTitle: 'Elastic Pop-in',
    featuredExpression,
    chapterCards: chapters.map((chapter) => ({
      number: chapter.number,
      title: chapter.title,
      subtitle: chapter.subtitle,
      description: chapterDescription(chapter),
      countLabel: `${chapter.recipes.length} Recipes →`,
      href: `chapter.html?id=${chapter.number}`,
    })),
  };
};

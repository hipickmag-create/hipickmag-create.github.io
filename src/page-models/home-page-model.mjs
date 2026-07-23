import { createHomeNavigation } from './navigation.mjs';

const featuredExpression = `amp = .08;
freq = 4.5;
decay = 7;

value * (1 + amp * Math.sin(freq * time) / Math.exp(decay * time));`;

export const createHomePageModel = (repository) => {
  const chapters = repository.getAllChapters();
  const firstChapter = chapters[0];
  const lastChapter = chapters[chapters.length - 1];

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
    chapterCards: [
      {
        number: firstChapter.number,
        title: firstChapter.title,
        subtitle: firstChapter.subtitle,
        countLabel: `${firstChapter.recipes.length} Recipes →`,
        href: 'chapter.html',
      },
      {
        number: lastChapter.number,
        title: lastChapter.title,
        subtitle: lastChapter.subtitle,
        countLabel: '16+ Recipes →',
        href: 'chapter.html',
      },
    ],
  };
};

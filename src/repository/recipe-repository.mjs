import { recipeSlug } from '../routing/recipes.mjs';

const buildMap = (items, keySelector, label) => {
  const map = new Map();
  for (const item of items) {
    const key = keySelector(item);
    if (map.has(key)) throw new Error(`Duplicate ${label}: ${key}`);
    map.set(key, item);
  }
  return map;
};

export const createRecipeRepository = (recipeBook) => {
  const recipes = Object.freeze([...recipeBook.recipes]);
  const chapters = Object.freeze([...recipeBook.chapters]);
  const recipesById = buildMap(recipes, (recipe) => recipe.id, 'recipe id');
  const recipesBySlug = buildMap(recipes, recipeSlug, 'recipe slug');
  const chaptersByNumber = buildMap(chapters, (chapter) => chapter.number, 'chapter number');
  const chapterRecipesByNumber = new Map();

  for (const chapter of chapters) {
    chapterRecipesByNumber.set(
      chapter.number,
      Object.freeze(chapter.recipes.map((item) => recipesById.get(item.id)).filter(Boolean)),
    );
  }

  return Object.freeze({
    source: recipeBook.source,
    getRecipeCount: () => recipes.length,
    getChapterCount: () => chapters.length,
    getAllRecipes: () => recipes,
    getAllChapters: () => chapters,
    getRecipeById: (id) => recipesById.get(id),
    getRecipeBySlug: (slug) => recipesBySlug.get(slug),
    getChapter: (number) => chaptersByNumber.get(number),
    getRecipesByChapter: (chapterOrNumber) => {
      const chapterNumber = typeof chapterOrNumber === 'string' ? chapterOrNumber : chapterOrNumber.number;
      return chapterRecipesByNumber.get(chapterNumber) ?? Object.freeze([]);
    },
  });
};

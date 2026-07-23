import { createChapterPageModel } from './chapter-page-model.mjs';
import { createHomePageModel } from './home-page-model.mjs';
import { createRecipePageModel } from './recipe-page-model.mjs';

export const createPageModels = (repository) => ({
  home: createHomePageModel(repository),
  chapter: createChapterPageModel(repository),
  recipes: repository.getAllRecipes().map((recipe) => createRecipePageModel(repository, recipe)),
});

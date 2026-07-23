import { renderChapterPage, renderHomePage, renderRecipePage } from '../render/pages.mjs';

export const createPageManifest = (models) => ({
  home: renderHomePage(models.home),
  chapter: renderChapterPage(models.chapter),
  recipes: models.recipes.map((model) => ({
    recipe: model.recipe,
    html: renderRecipePage(model),
  })),
});

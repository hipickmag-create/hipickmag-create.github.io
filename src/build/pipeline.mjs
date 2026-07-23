import { createPageModels } from '../page-models/index.mjs';
import { createRecipeRepository } from '../repository/recipe-repository.mjs';
import { loadRecipeBook } from '../data/content.mjs';
import { validateRecipeBook } from '../data/validation.mjs';
import { createSearchIndex } from '../search/search-index.mjs';
import { createPageManifest } from './page-manifest.mjs';
import { writeSite } from './output.mjs';

export const loadContentStage = (root) => loadRecipeBook(root);

export const validateContentStage = (recipeBook) => {
  const validationErrors = validateRecipeBook(recipeBook);
  if (validationErrors.length) {
    const message = ['Content validation failed:', ...validationErrors.map((error) => `- ${error}`)].join('\n');
    throw new Error(message);
  }
  return recipeBook;
};

export const buildRepositoryStage = (recipeBook) => createRecipeRepository(recipeBook);

export const buildSearchIndexStage = (repository) => createSearchIndex(repository);

export const buildPageModelsStage = (repository) => createPageModels(repository);

export const renderPagesStage = (pageModels) => createPageManifest(pageModels);

export const writeFilesStage = ({ root, dist, pages, searchIndex }) => Promise.all([
  writeSite({ root, targetRoot: root, pages, searchIndex }),
  writeSite({ root, targetRoot: dist, pages, searchIndex }),
]);

export const runBuildPipeline = async ({ root, dist }) => {
  const recipeBook = await loadContentStage(root);
  validateContentStage(recipeBook);
  const repository = buildRepositoryStage(recipeBook);
  const searchIndex = buildSearchIndexStage(repository);
  const pageModels = buildPageModelsStage(repository);
  const pages = renderPagesStage(pageModels);
  await writeFilesStage({ root, dist, pages, searchIndex });
  return { recipeCount: repository.getRecipeCount(), dist };
};

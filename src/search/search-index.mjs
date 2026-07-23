import { recipeHref, recipeSlug } from '../routing/recipes.mjs';

const normalize = (value = '') => String(value).toLowerCase().replace(/\s+/g, ' ').trim();

const buildSearchText = (parts) => normalize(parts.filter(Boolean).join(' '));

export const createSearchIndex = (repository) => repository.getAllRecipes().map((recipe) => {
  const chapter = repository.getChapter(recipe.chapter);
  const slug = recipeSlug(recipe);
  const tags = recipe.tags ?? [];
  const difficulty = recipe.difficulty ?? '';
  const fields = {
    number: recipe.number,
    title: recipe.title,
    slug,
    summary: recipe.summary,
    description: recipe.description,
    chapter: [chapter?.number, chapter?.title, chapter?.subtitle].filter(Boolean).join(' '),
    property: recipe.property,
    tags: tags.join(' '),
    difficulty,
  };

  return {
    id: recipe.id,
    number: recipe.number,
    title: recipe.title,
    slug,
    href: recipeHref(recipe),
    chapter: chapter ? { number: chapter.number, title: chapter.title, subtitle: chapter.subtitle } : null,
    property: recipe.property,
    tags,
    difficulty,
    fields,
    searchText: buildSearchText(Object.values(fields)),
  };
});

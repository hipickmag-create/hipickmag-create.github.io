import { recipeHref, recipeSlug } from '../routing/recipes.mjs';

const rootCrumb = { label: 'Home', href: 'index.html' };
const chaptersCrumb = { label: 'Chapters', href: 'chapter.html' };

export const createHomeNavigation = () => ({
  breadcrumbs: [rootCrumb],
  canonicalPath: 'index.html',
  relativePath: 'index.html',
});

export const createChapterNavigation = () => ({
  breadcrumbs: [rootCrumb, chaptersCrumb],
  canonicalPath: 'chapter.html',
  relativePath: 'chapter.html',
});

export const createRecipeNavigation = ({ recipe, chapter, previousRecipe, nextRecipe }) => ({
  breadcrumbs: [
    { label: rootCrumb.label, href: '../index.html' },
    { label: chaptersCrumb.label, href: '../chapter.html' },
    { label: chapter.title, href: '../chapter.html' },
    { label: recipe.title, href: recipeHref(recipe, '../') },
  ],
  previousRecipe,
  nextRecipe,
  parentChapter: chapter,
  chapterNumber: chapter.number,
  recipeNumber: recipe.number,
  slug: recipeSlug(recipe),
  canonicalPath: recipeHref(recipe),
  relativePath: recipeHref(recipe, '../'),
});

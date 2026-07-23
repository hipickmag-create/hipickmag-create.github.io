import { createRecipeNavigation } from './navigation.mjs';
import { createRecipeExperience } from './recipe-experience.mjs';
import { createRelatedRecipes } from './related-recipes.mjs';
import { recipeHref } from '../routing/recipes.mjs';

const findRecipePosition = (recipes, recipe) => recipes.findIndex((item) => item.id === recipe.id);

export const createRecipePageModel = (repository, recipe) => {
  const chapter = repository.getChapter(recipe.chapter);
  const chapterRecipes = repository.getRecipesByChapter(chapter);
  const recipeIndex = findRecipePosition(chapterRecipes, recipe);
  const previousRecipe = recipeIndex > 0 ? chapterRecipes[recipeIndex - 1] : null;
  const nextRecipe = recipeIndex >= 0 && recipeIndex < chapterRecipes.length - 1 ? chapterRecipes[recipeIndex + 1] : null;
  const navigation = createRecipeNavigation({ recipe, chapter, previousRecipe, nextRecipe });
  const relatedRecipes = createRelatedRecipes(repository, recipe);
  const experience = createRecipeExperience(recipe);

  return {
    type: 'recipe',
    title: recipe.title,
    description: recipe.description || recipe.summary,
    heading: recipe.title,
    eyebrow: `Recipe #${recipe.number}`,
    navigation,
    chapter,
    relatedRecipes,
    experience,
    canonicalUrl: recipeHref(recipe),
    relativeUrl: recipeHref(recipe, '../'),
    recipe,
    recipeNumber: recipe.number,
    chapterNumber: chapter.number,
    slug: navigation.slug,
  };
};

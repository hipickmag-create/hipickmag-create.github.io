const asciiSlugOverrides = new Map([
  ['70', 'cheat-sheet'],
  ['71', 'combination-preset'],
]);

export const recipeSlug = (recipe) => {
  const base = asciiSlugOverrides.get(recipe.number)
    ?? recipe.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${recipe.number}-${base || recipe.id}`;
};

export const recipeHref = (recipe, prefix = '') => `${prefix}recipes/${recipeSlug(recipe)}.html`;

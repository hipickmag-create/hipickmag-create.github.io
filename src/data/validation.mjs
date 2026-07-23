const requiredRecipeFields = ['id', 'number', 'title', 'chapter', 'expression'];
const requiredChapterFields = ['number', 'title', 'subtitle', 'recipes'];

const duplicateValues = (values) => {
  const seen = new Set();
  const duplicates = new Set();
  for (const value of values) {
    if (seen.has(value)) duplicates.add(value);
    seen.add(value);
  }
  return [...duplicates];
};

export const validateRecipeBook = (recipeBook) => {
  const errors = [];
  if (!Array.isArray(recipeBook.chapters)) errors.push('Recipe book must include a chapters array.');
  if (!Array.isArray(recipeBook.recipes)) errors.push('Recipe book must include a recipes array.');
  if (errors.length) return errors;

  for (const chapter of recipeBook.chapters) {
    for (const field of requiredChapterFields) {
      if (chapter[field] === undefined || chapter[field] === '') errors.push(`Chapter is missing required field: ${field}`);
    }
    if (!Array.isArray(chapter.recipes)) errors.push(`Chapter ${chapter.number ?? '(unknown)'} recipes must be an array.`);
  }

  for (const recipe of recipeBook.recipes) {
    for (const field of requiredRecipeFields) {
      if (recipe[field] === undefined || recipe[field] === '') errors.push(`Recipe ${recipe.id ?? '(unknown)'} is missing required field: ${field}`);
    }
  }

  for (const field of ['id', 'number']) {
    const duplicates = duplicateValues(recipeBook.recipes.map((recipe) => recipe[field]));
    for (const value of duplicates) errors.push(`Duplicate recipe ${field}: ${value}`);
  }

  const recipesById = new Set(recipeBook.recipes.map((recipe) => recipe.id));
  const chapterNumbers = new Set(recipeBook.chapters.map((chapter) => chapter.number));
  for (const chapter of recipeBook.chapters) {
    for (const item of chapter.recipes ?? []) {
      if (!recipesById.has(item.id)) errors.push(`Chapter ${chapter.number} references missing recipe: ${item.id}`);
    }
  }
  for (const recipe of recipeBook.recipes) {
    if (!chapterNumbers.has(recipe.chapter)) errors.push(`Recipe ${recipe.id} references missing chapter: ${recipe.chapter}`);
  }

  return errors;
};

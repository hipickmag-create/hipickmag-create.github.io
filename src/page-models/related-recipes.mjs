const tagOverlap = (left = [], right = []) => left.filter((tag) => right.includes(tag)).length;

const scoreRelatedRecipe = ({ recipe, candidate, chapter }) => {
  let score = 0;
  if (candidate.chapter === chapter.number) score += 8;
  if (candidate.property && recipe.property && candidate.property === recipe.property) score += 4;
  score += tagOverlap(candidate.tags, recipe.tags) * 3;
  return score;
};

export const createRelatedRecipes = (repository, recipe, limit = 5) => {
  const chapter = repository.getChapter(recipe.chapter);
  return repository.getAllRecipes()
    .filter((candidate) => candidate.id !== recipe.id)
    .map((candidate) => ({ candidate, score: scoreRelatedRecipe({ recipe, candidate, chapter }) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.candidate.number.localeCompare(b.candidate.number))
    .slice(0, limit)
    .map((item) => item.candidate);
};

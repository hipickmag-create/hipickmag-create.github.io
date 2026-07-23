const firstSentence = (value = '') => String(value).split(/(?<=[.!?。！？])\s+/)[0].trim();

const parseControlsTable = (value = '') => {
  const lines = String(value).split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (lines.length < 3 || !lines[0].startsWith('|')) return [];
  const cells = (line) => line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
  const headers = cells(lines[0]);
  return lines.slice(2)
    .filter((line) => line.startsWith('|'))
    .map((line) => {
      const values = cells(line);
      return Object.fromEntries(headers.map((header, index) => [header, values[index] ?? '']));
    });
};

const difficultyLabels = {
  beginner: '⭐ Beginner',
  intermediate: '⭐⭐ Intermediate',
  advanced: '⭐⭐⭐ Advanced',
};

export const createRecipeExperience = (recipe) => {
  const difficulty = recipe.difficulty ? difficultyLabels[String(recipe.difficulty).toLowerCase()] ?? recipe.difficulty : '';
  return {
    summary: firstSentence(recipe.summary || recipe.description),
    property: recipe.property,
    difficulty,
    tags: recipe.tags ?? [],
    preview: recipe.preview ?? null,
    controls: parseControlsTable(recipe.controls),
  };
};

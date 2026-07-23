import { readFile } from 'node:fs/promises';

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const home = await readFile('index.html', 'utf8');
const firstRecipe = await readFile('recipes/01-float.html', 'utf8');
const middleRecipe = await readFile('recipes/02-wiggle.html', 'utf8');
const client = await readFile('assets/productivity.js', 'utf8');

assert(home.includes('data-pinned-recipes'), 'Homepage should render pinned recipes container.');
assert(home.includes('data-favorite-recipes'), 'Homepage should render favorite recipes container.');
assert(home.includes('data-recent-recipes'), 'Homepage should render recently viewed recipes container.');
assert(home.includes('고정한 레시피가 없습니다.'), 'Pinned empty state should be localized.');
assert(home.includes('즐겨찾기한 레시피가 없습니다.'), 'Favorite empty state should be localized.');
assert(home.includes('최근 본 레시피가 없습니다.'), 'Recently viewed empty state should be localized.');
assert(firstRecipe.includes('aria-label="Breadcrumb"'), 'Recipe page should render breadcrumbs.');
assert(firstRecipe.includes('Related Recipes'), 'Recipe page should render related recipes.');
assert(firstRecipe.includes('Next Recipe'), 'First recipe should link to the next recipe.');
assert(middleRecipe.includes('Previous Recipe') && middleRecipe.includes('Next Recipe'), 'Middle recipe should include previous and next navigation.');
assert(firstRecipe.includes('data-favorite-button') && firstRecipe.includes('data-pin-button'), 'Recipe page should include favorite and pin controls.');
assert(client.includes('aeMotionRecipe.recentlyViewed'), 'Client should persist recently viewed recipes.');
assert(client.includes('aeMotionRecipe.favorites'), 'Client should persist favorites.');
assert(client.includes('aeMotionRecipe.pins'), 'Client should persist pins.');
assert(client.includes('const maxRecent = 10'), 'Recently viewed list should be capped at 10 recipes.');

console.log('Verified productivity containers, recipe navigation, related recipes, controls, and localStorage keys.');

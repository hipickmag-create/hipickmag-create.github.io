import { readFile } from 'node:fs/promises';

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const recipe = await readFile('recipes/01-float.html', 'utf8');
const client = await readFile('assets/productivity.js', 'utf8');

assert(recipe.includes('Result Preview'), 'Recipe page should render a result preview section.');
assert(recipe.includes('No Preview Available'), 'Recipe page should render an empty preview placeholder when media is absent.');
assert(recipe.includes('class="recipe-badges"'), 'Recipe page should render recipe badges.');
assert(recipe.includes('class="control-grid"'), 'Recipe page should render adjustable value cards.');
assert(recipe.includes('data-copy-button'), 'Recipe page should render a copy button.');
assert(recipe.includes('data-copy-source'), 'Recipe page should mark expression code as the copy source.');
assert(recipe.includes('data-copy-status'), 'Recipe page should render an accessible copy status target.');
assert(client.includes('navigator.clipboard.writeText'), 'Productivity client should copy with the Clipboard API.');
assert(client.includes('fallbackCopy'), 'Productivity client should keep a fallback copy path.');
assert(client.includes('Copied ✓'), 'Productivity client should show copied feedback.');
assert(client.includes("setCopyStatus(button, '', 'Copy')"), 'Productivity client should reset copy button text after feedback.');

console.log('Verified recipe preview placeholder, badges, control cards, copy button, and copy feedback behavior.');

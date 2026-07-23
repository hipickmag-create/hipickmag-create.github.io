import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { searchEntries } from '../src/search/query.mjs';

const root = resolve(import.meta.dirname, '..');
const index = JSON.parse(await readFile(resolve(root, 'assets/search-index.json'), 'utf8')).recipes;
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

assert(index.length === 71, 'Search index should include all 71 recipes.');
assert(searchEntries(index, '').length === 71, 'Empty search should return every recipe.');
assert(searchEntries(index, 'FLOAT')[0]?.entry.title === 'Float', 'Case-insensitive title search should rank Float first.');
assert(searchEntries(index, 'random position')[0]?.entry.title === 'Random Position', 'Multiple keyword search should rank Random Position first.');
assert(searchEntries(index, 'motion basics').some((result) => result.entry.title === 'Float'), 'Chapter search should include Motion Basics recipes.');
assert(searchEntries(index, 'zzzz-not-found').length === 0, 'Unknown search should return no results.');


const searchClient = await readFile(resolve(root, 'assets/search.js'), 'utf8');
assert(searchClient.includes('history.replaceState'), 'Live search should replace the current history entry.');
assert(!searchClient.includes('history.pushState'), 'Live search should not create new history entries while typing.');
assert(searchClient.includes('검색 데이터를 불러오지 못했습니다.'), 'Search fetch failures should show a localized user-visible message.');
assert(searchClient.includes('selectedChapterId'), 'Search client should preserve selected chapter filtering from the id URL parameter.');
assert(searchClient.includes('dataset.chapterId'), 'Search client should scope visible recipes by chapter section data.');

console.log('Verified search index coverage, empty search, keyword matching, multi-keyword scoring, chapter matching, empty results, history replacement, and fetch failure messaging, and selected chapter scoping.');

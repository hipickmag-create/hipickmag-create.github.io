export const normalizeSearchValue = (value = '') => String(value).toLowerCase().replace(/\s+/g, ' ').trim();

export const tokenizeSearchQuery = (query) => normalizeSearchValue(query).split(' ').filter(Boolean);

const scoreField = (fieldValue, keyword, weight) => {
  const value = normalizeSearchValue(fieldValue);
  if (!value) return 0;
  if (value === keyword) return weight * 4;
  if (value.startsWith(keyword)) return weight * 3;
  if (value.includes(keyword)) return weight;
  return 0;
};

export const scoreSearchEntry = (entry, keywords) => {
  if (!keywords.length) return 1;
  let score = 0;
  for (const keyword of keywords) {
    const keywordScore =
      scoreField(entry.fields.number, keyword, 12) +
      scoreField(entry.fields.title, keyword, 10) +
      scoreField(entry.fields.slug, keyword, 8) +
      scoreField(entry.fields.chapter, keyword, 5) +
      scoreField(entry.fields.property, keyword, 4) +
      scoreField(entry.fields.summary, keyword, 3) +
      scoreField(entry.fields.description, keyword, 2) +
      scoreField(entry.fields.tags, keyword, 2) +
      scoreField(entry.fields.difficulty, keyword, 2) +
      scoreField(entry.searchText, keyword, 1);
    if (keywordScore <= 0) return 0;
    score += keywordScore;
  }
  return score;
};

export const searchEntries = (entries, query) => {
  const keywords = tokenizeSearchQuery(query);
  if (!keywords.length) return entries.map((entry) => ({ entry, score: 1 }));
  return entries
    .map((entry) => ({ entry, score: scoreSearchEntry(entry, keywords) }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.number.localeCompare(b.entry.number));
};

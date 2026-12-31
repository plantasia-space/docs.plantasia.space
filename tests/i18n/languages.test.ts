import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { DEFAULT_LANGUAGE, LANGUAGES } from '../../src/languages';
import { checkI18n } from 'plantasia.space-design/i18n/check';

test('every language has every text', () => {
  const problems = checkI18n({
    root: fileURLToPath(new URL('../..', import.meta.url)),
    languages: Object.keys(LANGUAGES),
    source: DEFAULT_LANGUAGE,
    pages: [
      { from: 'docs', to: 'i18n/{language}/docusaurus-plugin-content-docs/current' },
      { from: 'blog', to: 'i18n/{language}/docusaurus-plugin-content-blog' },
      { from: 'whats-new', to: 'i18n/{language}/docusaurus-plugin-content-blog-whats-new' },
    ],
    docusaurus: 'i18n/{language}',
    code: ['src'],
    known: 'tests/i18n/known.json',
  });
  assert.equal(problems.length, 0, `\n${problems.join('\n')}\n`);
});

// The menu's section names come from here, not from a translated `_category_.json`: a new English
// section without its line shows in English in every language.
test('every section of the menu has its name in every language', () => {
  const root = fileURLToPath(new URL('../..', import.meta.url));
  const names = readdirSync(`${root}/docs`, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('_category_.json'))
    .map((file) => JSON.parse(readFileSync(`${root}/docs/${file}`, 'utf8')).label);
  assert.ok(names.length > 5);
  for (const language of Object.keys(LANGUAGES).filter((code) => code !== DEFAULT_LANGUAGE)) {
    const words = JSON.parse(readFileSync(`${root}/i18n/${language}/docusaurus-plugin-content-docs/current.json`, 'utf8'));
    // Said the same in both, so Docusaurus needs no line for them.
    const missing = names.filter((name) => !words[`sidebar.docsSidebar.category.${name}`] && !['Audios', 'Plantasia Space'].includes(name));
    assert.deepEqual(missing, [], language);
  }
});

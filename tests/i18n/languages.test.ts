import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { DEFAULT_LANGUAGE, LANGUAGES } from '../../src/languages';
import { checkI18n } from './checkI18n';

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

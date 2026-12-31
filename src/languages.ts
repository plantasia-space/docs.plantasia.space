/**
 * The languages of the docs, for docusaurus.config.ts and the language check. The same ones as
 * `entangled-worlds-orbiters-shared/languages`, which the docs do not install: the steps to add one
 * are there (.agents/references/add-a-language.md).
 */
export const DEFAULT_LANGUAGE = 'en';
export const LANGUAGES: Record<string, { htmlLang: string }> = {
  en: { htmlLang: 'en-GB' },
  es: { htmlLang: 'es-ES' },
};

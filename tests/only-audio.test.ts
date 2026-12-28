import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The word is `audio`, everywhere (PLA-889): `track` is not a word of ours, in a file's name or its
// text, except the whole word `timelineTrack`. The names, one per thing: the glossary in
// `entangled-worlds-orbiters-shared/.agents/references/audio-model.md`.

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Files that may say it, each with its reason. A file that no longer does leaves the list. */
const EXCEPTIONS: Record<string, string> = {
  'tests/only-audio.test.ts': 'this guard names the word it refuses',
  'src/plugins/moved-pages/index.js': 'the old address of a live page, sent to its new one: people have that link',
  'docs/03-orbiters/00-for-daw-users.md': 'a DAW\'s tracks, explained to people who know one',
  'docs/03-orbiters/00-quickstart.md': 'a DAW\'s tracks, explained to people who know one',
  'docs/03-orbiters/index.mdx': 'a DAW\'s tracks, explained to people who know one',
  'docs/02-entangled-worlds/04-studio.md': 'the timeline\'s tracks, as the studio\'s screen names them',
  'docs/00-plantasia-space/70-cookie-guide.md': 'Do Not Track is the name of a browser signal',
  'i18n/es/docusaurus-plugin-content-docs/current/00-plantasia-space/70-cookie-guide.md': 'Do Not Track is the name of a browser signal',
  'blog/2026-12-14-every-output.md': 'a dated post; tracks of a recording',
  'whats-new/2026-10-06-instruments-effects-and-your-own-files.mdx': 'a dated note: what the module was called then',
  'i18n/es/docusaurus-plugin-content-blog-whats-new/2026-10-06-instruments-effects-and-your-own-files.mdx': 'a dated note: what the module was called then',
};

/** Words that contain it and are not it. */
const OTHER_WORDS = [
  /timeline[-_ ]?tracks?/gi, // the row of a timeline, always whole
  /[Tt]rack(?:ing|ed|ers?|pads?)(?![a-z])|TRACK(?:ING|ED|ERS?|PADS?)(?![A-Z])/g, // plain English
  /(?:sound|back)tracks?(?![a-z])/gi,
  /\bkeep(?:s|ing)? track of\b/gi,
  /(?<=[a-z])tRack/g, // getRack, setRack
  /\bMediaStreamTrack\w*|\bget(?:Audio|Video)?Tracks\b/g, // the browser's
];

const BINARY = /\.(png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf|mp3|wav|flac|mp4|webm|glb|ktx2|hdr|wasm|pdf|zip)$/i;
const NOT_OURS = /(^|\/)(package-lock\.json|LICENSE)$/;

const saysIt = (text: string) => /track/i.test(OTHER_WORDS.reduce((rest, word) => rest.replace(word, ''), text));

test('no file says track: the word is audio', () => {
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 }).split('\0').filter(Boolean);
  const found: string[] = [];
  const used = new Set<string>();
  for (const file of files) {
    if (NOT_OURS.test(file)) continue;
    const hits = saysIt(file) ? [`${file}: its name`] : [];
    const stat = lstatSync(join(ROOT, file), { throwIfNoEntry: false });
    if (stat?.isFile() && !BINARY.test(file)) {
      readFileSync(join(ROOT, file), 'utf8').split('\n').forEach((line, i) => {
        if (saysIt(line)) hits.push(`${file}:${i + 1}: ${line.trim().slice(0, 140)}`);
      });
    }
    if (hits.length && file in EXCEPTIONS) used.add(file);
    else found.push(...hits);
  }
  assert.deepEqual(
    found,
    [],
    'Say `audio` for what a person makes (its file: `audioFile`, its sound in memory: `sound`), and `timelineTrack`, whole, for the row of a timeline.',
  );
  assert.deepEqual(Object.keys(EXCEPTIONS).filter((file) => !used.has(file)), [], 'These no longer say it: remove them from the exceptions');
});

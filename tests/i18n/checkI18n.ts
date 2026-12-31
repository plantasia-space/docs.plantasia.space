// The language check. The same file in root, orbiters, entangled-worlds, the docs and the design
// library: change it in all five. Each repo's own test says what to look at. It answers one line per
// problem, so a language
// just added to the shared list reads as the list of everything still missing for it:
//
//   - a catalogue file missing, or in the repo and never loaded;
//   - a key missing from a language, or left over in it (each language keeps its own plural forms);
//   - a page with no translation, or words side by side (`{ en: …, es: … }`) with a language missing;
//   - text on screen written in the code, or whose key no catalogue has;
//   - a language chosen by hand (`locale === 'es'`) instead of from the list.
//
// What was already untranslated when the check arrived is in the `known` file: that list only gets
// shorter. After fixing some of it, `I18N_SHRINK=1 npm run check:i18n` takes the fixed lines out.

import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

export interface I18nCheck {
  /** The repo's folder. */
  root: string;
  /** Every language's code, from the shared list. */
  languages: readonly string[];
  /** The language the others are compared with, and read when a text is missing. */
  source: string;
  /** The catalogues: `{language}` in the path, `*` for any name. `loadedBy`: the files that import them. */
  catalogues?: ReadonlyArray<{ files: string; loadedBy: readonly string[] }>;
  /** Keys the shared package brings, by the group the app loads them under. */
  packageKeys?: Readonly<Record<string, unknown>>;
  /** Pages written once per language: the source's folder, and where a translation of each goes. */
  pages?: ReadonlyArray<{ from: string; to: string }>;
  /** Docusaurus' folder of one language: `{language}` in the path. Its `code.json` holds the ids in the code. */
  docusaurus?: string;
  /** Folders with the code of the screens. */
  code: readonly string[];
  /** Parts of a path to leave out: developer pages, test harnesses. */
  skip?: readonly string[];
  /** The list of what was untranslated already. */
  known: string;
}

type Known = Record<string, string[]>;

const PLURAL = /_(zero|one|two|few|many|other)$/;
/** Attributes and options a person reads. */
const READ_BY_PEOPLE = new Set([
  "placeholder",
  "title",
  "aria-label",
  "alt",
  "label",
  "description",
  "tooltip",
  "ariaLabel",
  "heading",
  "subtitle",
  "emptyMessage",
  "confirmLabel",
  "cancelLabel",
  "helperText",
  "message",
  "hint",
  "data-hint",
  "sub",
]);
/** Calls that put their words on screen, whatever they are called on (`notifications.showToast(…)`). */
const SAYS =
  /(^|\.)(toast(\.\w+)?|setError|show(Chat)?Toast|showError|showStudioStatus|notify|confirm)$/;
/** Names a translating function goes by where the file does not say which keys it reads. */
const TRANSLATES = /^(t|tr|translate)$/;

type Prefix = string | undefined;

/** The names a parameter brings in: `t`, or each one in `{ t, onClose }`. */
function names(name: ts.BindingName): string[] {
  if (ts.isIdentifier(name)) return [name.text];
  return name.elements.flatMap((e) => (ts.isBindingElement(e) ? names(e.name) : []));
}

/** What a name stands for, from the nearest scope outwards; undefined for a parameter or an import. */
function valueOf(name: ts.Identifier): ts.Expression | undefined {
  for (let scope: ts.Node = name.parent; scope; scope = scope.parent) {
    if (ts.isFunctionLike(scope)) {
      if (scope.parameters.some((p) => names(p.name).includes(name.text))) return undefined;
    }
    if (!ts.isBlock(scope) && !ts.isSourceFile(scope)) continue;
    for (const statement of scope.statements) {
      if (!ts.isVariableStatement(statement)) continue;
      for (const declared of statement.declarationList.declarations) {
        if (declared.name.getText() === name.text) return declared.initializer;
      }
    }
  }
  return undefined;
}

/**
 * What a translating function puts before a key: `''` for `getT()`, `'studio.modules.'` for
 * ``(key) => getT()(`studio.modules.${key}`)``. Undefined where the file does not say.
 */
function prefixOf(called: ts.Expression, depth = 0): Prefix {
  if (depth > 6) return undefined;
  if (ts.isCallExpression(called)) {
    if (/^(\w+\.)?(get\w*T|useTranslations)$/.test(called.expression.getText())) {
      const [group] = called.arguments;
      if (!group) return "";
      return ts.isStringLiteralLike(group) ? `${group.text}.` : undefined;
    }
    return /^(React\.)?useCallback$/.test(called.expression.getText()) && called.arguments[0]
      ? prefixOf(called.arguments[0], depth + 1)
      : undefined;
  }
  if (called.getText() === "i18next.t") return "";
  if (ts.isIdentifier(called)) {
    const value = valueOf(called);
    return value && prefixOf(value, depth + 1);
  }
  if (!ts.isArrowFunction(called) && !ts.isFunctionExpression(called)) return undefined;
  const key = called.parameters[0]?.name.getText();
  let found: Prefix;
  const look = (node: ts.Node): void => {
    if (found !== undefined) return;
    if (key && ts.isCallExpression(node)) {
      const [first] = node.arguments;
      const head =
        first && ts.isIdentifier(first) && first.text === key
          ? ""
          : first &&
              ts.isTemplateExpression(first) &&
              first.templateSpans.length === 1 &&
              first.templateSpans[0].expression.getText() === key &&
              !first.templateSpans[0].literal.text
            ? first.head.text
            : undefined;
      const before = head === undefined ? undefined : prefixOf(node.expression, depth + 1);
      if (before !== undefined) {
        found = before + head;
        return;
      }
    }
    ts.forEachChild(node, look);
  };
  look(called.body);
  return found;
}

const posix = (file: string) => file.split(path.sep).join("/");

function walk(dir: string, keep: (file: string) => boolean): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      if (
        ["node_modules", "dist", "__tests__", "tests", "stories"].includes(entry.name) ||
        entry.name.startsWith(".")
      )
        return [];
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(file, keep);
      return keep(file) ? [file] : [];
    })
    .sort();
}

/** Every key with a text under it, dotted. A list counts as one text. */
function keysOf(value: unknown, prefix = ""): string[] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keysOf(child, prefix ? `${prefix}.${key}` : key)
  );
}

/** The plural forms whole numbers up to 200 take: what a language must have. More are welcome (Spanish `many`). */
function pluralForms(language: string): { needed: Set<string>; allowed: Set<string> } {
  const rules = new Intl.PluralRules(language);
  return {
    needed: new Set(Array.from({ length: 201 }, (_, n) => rules.select(n))),
    allowed: new Set([...rules.resolvedOptions().pluralCategories, "zero"]),
  };
}

export function checkI18n(check: I18nCheck): string[] {
  const { root, languages, source } = check;
  const others = languages.filter((language) => language !== source);
  const problems: string[] = [];
  /** What the `known` file may excuse, by group. */
  const found: Known = {};
  const note = (group: string, line: string) => {
    (found[group] ??= []).push(line);
  };
  const at = (file: string) => path.join(root, file);
  const readJson = (file: string): unknown => JSON.parse(fs.readFileSync(at(file), "utf8"));

  // Catalogues -------------------------------------------------------------------------------------
  const sourceKeys = new Set(
    Object.entries(check.packageKeys ?? {}).flatMap(([group, words]) =>
      keysOf(words).flatMap((key) => [key, `${group}.${key}`])
    )
  );
  for (const { files, loadedBy } of check.catalogues ?? []) {
    const namesOf = (language: string) => {
      const pattern = files.replaceAll("{language}", language);
      const dir = path.posix.dirname(pattern);
      const name = path.posix.basename(pattern);
      if (!name.includes("*")) return fs.existsSync(at(pattern)) ? [pattern] : [];
      if (!fs.existsSync(at(dir))) return [];
      return fs
        .readdirSync(at(dir))
        .filter((f) => f.endsWith(name.replace("*", "")))
        .sort()
        .map((f) => `${dir}/${f}`);
    };
    const inLanguage = (file: string, language: string) => {
      // Only the `{language}` of the pattern changes, never the same letters elsewhere in the path.
      const before = files.slice(0, files.indexOf("{language}"));
      return before + language + file.slice(before.length + source.length);
    };
    const sources = namesOf(source);
    if (!sources.length) problems.push(`${files}: no ${source} catalogue to compare with`);
    const loaders = (language: string) =>
      loadedBy.map((file) => file.replaceAll("{language}", language));
    const loaded = (language: string) =>
      new Set(
        loaders(language)
          .filter((file) => fs.existsSync(at(file)))
          .flatMap((file) =>
            [
              ...fs
                .readFileSync(at(file), "utf8")
                .matchAll(/(?:from|import\()\s*['"](\.[^'"]+\.json)['"]/g),
            ].map((m) => path.posix.join(path.posix.dirname(file), m[1]))
          )
      );
    for (const language of languages) {
      const names = namesOf(language);
      const imported = loaded(language);
      for (const file of names) {
        if (!imported.has(file))
          problems.push(`${file}: never loaded (${loaders(language).join(", ")})`);
      }
      if (language === source) continue;
      const expected = new Set(sources.map((file) => inLanguage(file, language)));
      for (const file of expected)
        if (!names.includes(file)) problems.push(`${file}: missing file`);
      for (const file of names)
        if (!expected.has(file)) problems.push(`${file}: no such file in ${source}`);
    }
    for (const file of sources) {
      const keys = new Set(keysOf(readJson(file)));
      // A catalogue's file name may lead its keys: `t('forms.title')` for `title` in forms.json.
      const catalogue = path.posix.basename(file, ".json");
      for (const key of keys) sourceKeys.add(key).add(`${catalogue}.${key}`);
      // A key with plural forms: `_other` in the source, or the plain key beside its `_one`.
      const plurals = new Set(
        [...keys]
          .filter((key) => PLURAL.test(key))
          .map((key) => key.replace(PLURAL, ""))
          .filter((base) => keys.has(`${base}_other`) || keys.has(base))
      );
      for (const language of others) {
        const target = inLanguage(file, language);
        if (!fs.existsSync(at(target))) continue;
        const theirs = new Set(keysOf(readJson(target)));
        const { needed, allowed } = pluralForms(language);
        const isPlural = (key: string) => PLURAL.test(key) && plurals.has(key.replace(PLURAL, ""));
        for (const key of keys)
          if (!isPlural(key) && !theirs.has(key)) problems.push(`${target}: missing ${key}`);
        for (const base of plurals) {
          for (const form of needed) {
            // The plain key is i18next's answer for a form that is not there.
            if (!theirs.has(`${base}_${form}`) && !theirs.has(base))
              problems.push(`${target}: missing ${base}_${form}`);
          }
        }
        for (const key of theirs) {
          const known = isPlural(key) ? allowed.has(PLURAL.exec(key)![1]) : keys.has(key);
          if (!known) problems.push(`${target}: left over ${key}`);
        }
      }
    }
  }

  // Pages -----------------------------------------------------------------------------------------
  for (const { from, to } of check.pages ?? []) {
    const isPage = (file: string) => /\.mdx?$/.test(file);
    const pagesIn = (dir: string) =>
      walk(at(dir), isPage).map((file) => posix(path.relative(at(dir), file)));
    const sources = pagesIn(from);
    for (const language of others) {
      const dir = to.replaceAll("{language}", language);
      const theirs = pagesIn(dir);
      for (const page of sources)
        if (!theirs.includes(page)) note(`pages missing in ${language}`, `${from}/${page}`);
      for (const page of theirs)
        if (!sources.includes(page)) problems.push(`${dir}/${page}: no such page in ${from}`);
    }
  }

  // The code --------------------------------------------------------------------------------------
  const isCode = (file: string) =>
    /\.[jt]sx?$/.test(file) &&
    !/\.(test|spec|stories|d)\./.test(file) &&
    !(check.skip ?? []).some((part) => posix(path.relative(root, file)).includes(part));
  const codeIds = new Set<string>();
  const literals = new Set<string>();
  // A key by its whole name, its plural forms as one, and the groups that hold keys.
  const fullKeys = new Set(
    [...sourceKeys].flatMap((key) => {
      const parts = key.replace(PLURAL, "").split(".");
      return [...parts.map((_, i) => parts.slice(0, i + 1).join(".")), key];
    })
  );
  const endings = new Set(
    [...sourceKeys].flatMap((key) => {
      const parts = key.replace(PLURAL, "").split(".");
      return [...parts.map((_, i) => parts.slice(i).join(".")), key];
    })
  );
  for (const file of check.code.flatMap((dir) => walk(at(dir), isCode))) {
    const name = posix(path.relative(root, file));
    const tree = ts.createSourceFile(
      file,
      fs.readFileSync(file, "utf8"),
      ts.ScriptTarget.Latest,
      true,
      /x$|\.js$/.test(file) ? ts.ScriptKind.TSX : ts.ScriptKind.TS
    );
    const text = (words: string) =>
      note("text in the code", `${name}: ${words.trim().replace(/\s+/g, " ").slice(0, 160)}`);
    const isWords = (words: string) => /\p{L}{2,}/u.test(words) && !/^&\w+;$/.test(words.trim());
    const literal = (node: ts.Node | undefined): node is ts.StringLiteralLike =>
      !!node && ts.isStringLiteralLike(node);
    const read = (node: ts.Expression | undefined): void => {
      if (!node) return;
      if (literal(node)) {
        if (isWords(node.text) && (/\s/.test(node.text.trim()) || /^\p{Lu}\p{Ll}/u.test(node.text)))
          text(node.text);
      } else if (ts.isTemplateExpression(node)) {
        if (/\p{L}{2,} /u.test(node.getText().replace(/\$\{[^}]*\}/g, ""))) text(node.getText());
      } else if (ts.isConditionalExpression(node)) {
        read(node.whenTrue);
        read(node.whenFalse);
      } else if (ts.isBinaryExpression(node)) {
        read(node.left);
        read(node.right);
      } else if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node))
        read(node.expression);
    };
    const choice = (node: ts.Node) =>
      problems.push(
        `${name}:${tree.getLineAndCharacterOfPosition(node.getStart()).line + 1}: a language chosen by hand (${node.getText().slice(0, 60)}); use the shared list`
      );
    const isLanguage = (node: ts.Node | undefined) => literal(node) && others.includes(node.text);
    const visit = (node: ts.Node): void => {
      if (ts.isStringLiteralLike(node)) literals.add(node.text);
      if (ts.isObjectLiteralExpression(node)) {
        const has = new Set(
          node.properties.map((p) =>
            p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : ""
          )
        );
        if (has.has(source) && others.some((language) => has.has(language))) {
          const property = ts.isPropertyAssignment(node.parent)
            ? `${node.parent.name.getText()}: `
            : "";
          for (const language of others) {
            if (!has.has(language))
              note(
                `words missing in ${language}`,
                `${name}: ${property}${node.getText().replace(/\s+/g, " ").slice(0, 80)}`
              );
          }
        }
      }
      if (ts.isJsxText(node)) {
        if (isWords(node.text)) text(node.text);
      } else if (ts.isJsxExpression(node) && !ts.isJsxAttribute(node.parent)) read(node.expression);
      else if (ts.isJsxAttribute(node) && READ_BY_PEOPLE.has(node.name.getText())) {
        read(
          node.initializer &&
            (ts.isJsxExpression(node.initializer)
              ? node.initializer.expression
              : (node.initializer as ts.Expression))
        );
      } else if (ts.isBinaryExpression(node) && /^[=!]==?$/.test(node.operatorToken.getText())) {
        if (isLanguage(node.left) || isLanguage(node.right)) choice(node);
      } else if (ts.isCallExpression(node)) {
        const called = node.expression.getText();
        const [first] = node.arguments;
        if (SAYS.test(called)) {
          for (const argument of node.arguments) {
            read(argument);
            if (ts.isObjectLiteralExpression(argument)) {
              for (const p of argument.properties)
                if (ts.isPropertyAssignment(p) && READ_BY_PEOPLE.has(p.name.getText()))
                  read(p.initializer);
            }
          }
        } else if (called.endsWith(".startsWith") && isLanguage(first)) choice(node);
        else if (check.catalogues && literal(first)) {
          // With no such key anywhere, every language reads the English beside it, or the key itself.
          const before = prefixOf(node.expression);
          const key = (before ?? "") + first.text.replace(/^\w+:/, "");
          const exists = before === undefined ? endings.has(key) : fullKeys.has(key);
          if (
            (before !== undefined || TRANSLATES.test(called)) &&
            /^[\w-]+(\.[\w-]+)*$/.test(key) &&
            !exists
          )
            note("keys no catalogue has", `${name}: ${key}`);
        }
        if (called === "translate" && first && ts.isObjectLiteralExpression(first)) {
          for (const p of first.properties)
            if (ts.isPropertyAssignment(p) && p.name.getText() === "id" && literal(p.initializer))
              codeIds.add(p.initializer.text);
        }
      } else if (
        (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) &&
        node.tagName.getText() === "Translate"
      ) {
        for (const p of node.attributes.properties) {
          if (
            ts.isJsxAttribute(p) &&
            p.name.getText() === "id" &&
            p.initializer &&
            literal(p.initializer)
          )
            codeIds.add(p.initializer.text);
        }
        // What is inside is the source language's text of that id.
        if (ts.isJsxOpeningElement(node)) return;
      }
      if (ts.isJsxElement(node) && node.openingElement.tagName.getText() === "Translate") {
        visit(node.openingElement);
        return;
      }
      ts.forEachChild(node, visit);
    };
    visit(tree);
  }

  if (check.docusaurus) {
    const folder = (language: string) => check.docusaurus!.replaceAll("{language}", language);
    const filesOf = (language: string) =>
      walk(at(folder(language)), (file) => /\.(json|yml)$/.test(file)).map((file) =>
        posix(path.relative(at(folder(language)), file))
      );
    // English has no files here: what one language has, the others need.
    const files = new Set(["code.json", ...others.flatMap(filesOf)]);
    for (const file of files) {
      const idsOf = (language: string) => {
        const full = `${folder(language)}/${file}`;
        return fs.existsSync(at(full)) && file.endsWith(".json")
          ? Object.keys(readJson(full) as object)
          : [];
      };
      const ids = new Set([...(file === "code.json" ? codeIds : []), ...others.flatMap(idsOf)]);
      for (const language of others) {
        const full = `${folder(language)}/${file}`;
        if (!fs.existsSync(at(full))) {
          problems.push(`${full}: missing file`);
          continue;
        }
        if (!file.endsWith(".json")) continue;
        const theirs = idsOf(language);
        for (const id of ids) if (!theirs.includes(id)) problems.push(`${full}: missing ${id}`);
        if (file !== "code.json") continue;
        // `theme.*` are Docusaurus' own words.
        for (const id of theirs)
          if (!codeIds.has(id) && !literals.has(id) && !id.startsWith("theme."))
            problems.push(`${full}: left over ${id}`);
      }
    }
  }

  // What was known ---------------------------------------------------------------------------------
  const knownFile = at(check.known);
  const first = !fs.existsSync(knownFile);
  const known: Known = first ? {} : (JSON.parse(fs.readFileSync(knownFile, "utf8")) as Known);
  const still: Known = {};
  for (const group of [...new Set([...Object.keys(known), ...Object.keys(found)])].sort()) {
    const left = [...(known[group] ?? [])];
    for (const line of (found[group] ?? []).sort()) {
      const i = left.indexOf(line);
      if (first || i >= 0) (still[group] ??= []).push(line);
      else problems.push(`${group}: ${line}`);
      if (i >= 0) left.splice(i, 1);
    }
    if (!process.env.I18N_SHRINK) {
      for (const line of left)
        problems.push(
          `${check.known}: fixed, take it out (I18N_SHRINK=1 npm run check:i18n): ${group}: ${line}`
        );
    }
  }
  if (process.env.I18N_SHRINK) fs.writeFileSync(knownFile, `${JSON.stringify(still, null, 2)}\n`);
  else if (first) problems.push(`${check.known}: missing file`);
  return problems;
}

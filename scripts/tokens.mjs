import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import Ajv from "ajv";
import { parse as parseYaml } from "yaml";

const repoRoot = path.resolve(import.meta.dirname, "..");
const schemaPath = path.join(repoRoot, "tokens/schema/format.json");
const sourceDir = path.join(repoRoot, "tokens");
const outputPath = path.join(repoRoot, "packages/ui/dist/tokens.theme.css");
const validYamlFixture = path.join(
  repoRoot,
  "tokens/fixtures/valid-minimal.yaml",
);
const validAliasFixture = path.join(
  repoRoot,
  "tokens/fixtures/valid-alias.json",
);
const brokenAliasFixture = path.join(
  repoRoot,
  "tokens/fixtures/broken-alias.json",
);
const inheritedTypeFixture = path.join(
  repoRoot,
  "tokens/fixtures/inherited-type.json",
);
const circularAliasFixture = path.join(
  repoRoot,
  "tokens/fixtures/circular-alias.json",
);
const typeMismatchFixture = path.join(
  repoRoot,
  "tokens/fixtures/type-mismatch.json",
);

const curlyReference = /^\{[^${}.][^{}.]*(\.[^${}.][^{}.]*)*\}$/;
const tokenName = /^[^${}.][^{}.]*$/;

const valueSchemaByType = {
  color:
    "https://www.designtokens.org/schemas/2025.10/format/values/color.json",
  dimension:
    "https://www.designtokens.org/schemas/2025.10/format/values/dimension.json",
  fontFamily:
    "https://www.designtokens.org/schemas/2025.10/format/values/fontFamily.json",
  fontWeight:
    "https://www.designtokens.org/schemas/2025.10/format/values/fontWeight.json",
  duration:
    "https://www.designtokens.org/schemas/2025.10/format/values/duration.json",
  cubicBezier:
    "https://www.designtokens.org/schemas/2025.10/format/values/cubicBezier.json",
  number:
    "https://www.designtokens.org/schemas/2025.10/format/values/number.json",
  strokeStyle:
    "https://www.designtokens.org/schemas/2025.10/format/values/strokeStyle.json",
  border:
    "https://www.designtokens.org/schemas/2025.10/format/values/border.json",
  transition:
    "https://www.designtokens.org/schemas/2025.10/format/values/transition.json",
  shadow:
    "https://www.designtokens.org/schemas/2025.10/format/values/shadow.json",
  gradient:
    "https://www.designtokens.org/schemas/2025.10/format/values/gradient.json",
  typography:
    "https://www.designtokens.org/schemas/2025.10/format/values/typography.json",
};

const fontWeightCss = {
  thin: "100",
  hairline: "100",
  "extra-light": "200",
  "ultra-light": "200",
  light: "300",
  normal: "400",
  regular: "400",
  book: "400",
  medium: "500",
  "semi-bold": "600",
  "demi-bold": "600",
  bold: "700",
  "extra-bold": "800",
  "ultra-bold": "800",
  black: "900",
  heavy: "900",
  "extra-black": "950",
  "ultra-black": "950",
};

class TokenError extends Error {}

let compiled;

function fail(message) {
  throw new TokenError(message);
}

function relative(file) {
  return path.relative(repoRoot, file);
}

function display(segments) {
  return segments.length > 0 ? segments.join(".") : "(root)";
}

function formatAjv(errors) {
  return (errors ?? [])
    .map((error) => `${error.instancePath || "/"} ${error.message}`)
    .join("; ");
}

let schemaText;

async function readSchema() {
  if (!schemaText) {
    schemaText = await readFile(schemaPath, "utf8");
  }
}

function loadCompiler() {
  if (compiled) {
    return compiled;
  }
  if (!schemaText) {
    throw new Error("DTCG schema was not read");
  }
  const schema = JSON.parse(schemaText);
  const ajv = new Ajv({ allErrors: true, strict: false, logger: false });
  ajv.addSchema(schema);
  for (const sub of Object.values(schema.definitions ?? {})) {
    if (
      sub &&
      typeof sub === "object" &&
      typeof sub.$id === "string" &&
      sub.$id !== schema.$id &&
      !ajv.getSchema(sub.$id)
    ) {
      ajv.addSchema(sub);
    }
  }
  const validate = ajv.getSchema(schema.$id);
  if (!validate) {
    throw new Error("DTCG schema did not compile");
  }
  compiled = { ajv, validate };
  return compiled;
}

function aliasTarget(raw) {
  if (typeof raw === "string" && curlyReference.test(raw)) {
    return { kind: "curly", key: raw.slice(1, -1) };
  }
  if (
    raw &&
    typeof raw === "object" &&
    !Array.isArray(raw) &&
    typeof raw.$ref === "string" &&
    Object.keys(raw).length === 1
  ) {
    return { kind: "pointer", pointer: raw.$ref };
  }
  return null;
}

function pointerKey(pointer) {
  if (!pointer.startsWith("#/")) {
    fail(`unsupported JSON pointer ${pointer}`);
  }
  const parts = pointer
    .slice(2)
    .split("/")
    .map((part) => part.replaceAll("~1", "/").replaceAll("~0", "~"));
  if (parts.at(-1) === "$value") {
    parts.pop();
  }
  if (parts.length === 0 || parts.some((part) => part.startsWith("$"))) {
    fail(`unsupported JSON pointer ${pointer}`);
  }
  return parts.join(".");
}

function collect(node, segments, inheritedType, acc, label) {
  if (node === null || typeof node !== "object" || Array.isArray(node)) {
    fail(`${label}: ${display(segments)} is not a group or token`);
  }
  if (Object.hasOwn(node, "$extends") || Object.hasOwn(node, "$root")) {
    fail(
      `${label}: ${display(segments)} uses $extends or $root, which this gate does not resolve`,
    );
  }
  const type = typeof node.$type === "string" ? node.$type : inheritedType;
  const isToken = Object.hasOwn(node, "$value") || Object.hasOwn(node, "$ref");
  if (isToken) {
    for (const key of Object.keys(node)) {
      if (!key.startsWith("$")) {
        fail(`${label}: ${display(segments)} is both a token and a group`);
      }
    }
    acc.push({
      path: segments,
      type,
      raw: Object.hasOwn(node, "$ref") ? { $ref: node.$ref } : node.$value,
    });
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith("$")) {
      continue;
    }
    if (!tokenName.test(key)) {
      fail(`${label}: illegal token name ${key}`);
    }
    collect(child, segments.concat(key), type, acc, label);
  }
}

function resolveValue(raw, tokens, stack) {
  const alias = aliasTarget(raw);
  if (alias?.kind === "curly") {
    return resolveToken(tokens, alias.key, stack).value;
  }
  if (alias?.kind === "pointer") {
    return resolveToken(tokens, pointerKey(alias.pointer), stack).value;
  }
  if (Array.isArray(raw)) {
    return raw.map((item) => resolveValue(item, tokens, stack));
  }
  if (raw && typeof raw === "object") {
    const next = {};
    for (const [key, value] of Object.entries(raw)) {
      next[key] = resolveValue(value, tokens, stack);
    }
    return next;
  }
  return raw;
}

function resolveToken(tokens, key, stack) {
  const token = tokens.get(key);
  if (!token) {
    fail(`missing alias target ${key}`);
  }
  if (token.resolved) {
    return token.resolved;
  }
  if (stack.includes(key)) {
    fail(`circular alias ${[...stack, key].join(" -> ")}`);
  }
  stack.push(key);
  const alias = aliasTarget(token.raw);
  let value;
  let type = token.type;
  if (alias?.kind === "curly") {
    const target = resolveToken(tokens, alias.key, stack);
    if (type && target.type && type !== target.type) {
      fail(`${key} is ${type} but {${alias.key}} is ${target.type}`);
    }
    type = type ?? target.type;
    value = target.value;
  } else if (alias?.kind === "pointer") {
    const targetKey = pointerKey(alias.pointer);
    const target = resolveToken(tokens, targetKey, stack);
    if (type && target.type && type !== target.type) {
      fail(`${key} is ${type} but ${alias.pointer} is ${target.type}`);
    }
    type = type ?? target.type;
    value = target.value;
  } else {
    value = resolveValue(token.raw, tokens, stack);
  }
  stack.pop();
  if (!type) {
    fail(`${key} has no $type`);
  }
  token.resolved = { value, type };
  return token.resolved;
}

function assertResolvedValue(ajv, key, resolved) {
  const schemaId = valueSchemaByType[resolved.type];
  if (!schemaId) {
    fail(`${key} has unsupported type ${resolved.type}`);
  }
  const validate = ajv.getSchema(schemaId);
  if (!validate) {
    throw new Error(`missing value schema for ${resolved.type}`);
  }
  if (!validate(resolved.value)) {
    fail(`${key} (${resolved.type}) ${formatAjv(validate.errors)}`);
  }
}

function indexTokens(doc, label) {
  const collected = [];
  collect(doc, [], undefined, collected, label);
  const tokens = new Map();
  for (const token of collected) {
    const key = token.path.join(".");
    if (tokens.has(key)) {
      fail(`${label}: duplicate token ${key}`);
    }
    tokens.set(key, token);
  }
  return tokens;
}

function assertDocument(doc, label) {
  const { ajv, validate } = loadCompiler();
  if (!validate(doc)) {
    fail(`${label}: ${formatAjv(validate.errors)}`);
  }
  const tokens = indexTokens(doc, label);
  for (const key of tokens.keys()) {
    const resolved = resolveToken(tokens, key, []);
    assertResolvedValue(ajv, key, resolved);
  }
  return tokens;
}

async function loadDocument(file) {
  const text = await readFile(file, "utf8");
  try {
    if (file.endsWith(".json")) {
      return JSON.parse(text);
    }
    const doc = parseYaml(text);
    if (doc === null || typeof doc !== "object" || Array.isArray(doc)) {
      fail(`${relative(file)} is not a YAML mapping`);
    }
    return doc;
  } catch (error) {
    if (error instanceof TokenError) {
      throw error;
    }
    fail(
      `${relative(file)}: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}

function isTokenNode(node) {
  return Boolean(
    node &&
      typeof node === "object" &&
      !Array.isArray(node) &&
      ("$value" in node || "$ref" in node),
  );
}

function mergeDocuments(base, extra, label) {
  for (const [key, value] of Object.entries(extra)) {
    if (!(key in base)) {
      base[key] = value;
      continue;
    }
    if (key.startsWith("$") || isTokenNode(base[key]) || isTokenNode(value)) {
      fail(`${label}: conflicting ${key}`);
    }
    if (
      base[key] === null ||
      typeof base[key] !== "object" ||
      Array.isArray(base[key]) ||
      value === null ||
      typeof value !== "object" ||
      Array.isArray(value)
    ) {
      fail(`${label}: conflicting ${key}`);
    }
    mergeDocuments(base[key], value, label);
  }
  return base;
}

async function sourceFiles() {
  const found = [];
  async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name === "schema" || entry.name === "fixtures") {
        continue;
      }
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
        continue;
      }
      if (/\.(json|ya?ml)$/.test(entry.name)) {
        found.push(full);
      }
    }
  }
  await walk(sourceDir);
  found.sort();
  if (found.length === 0) {
    fail("no token documents under tokens/");
  }
  return found;
}

async function loadSources() {
  const files = await sourceFiles();
  let merged = {};
  for (const file of files) {
    merged = mergeDocuments(merged, await loadDocument(file), relative(file));
  }
  return { files, doc: merged };
}

function cssSafe(value, key) {
  if (/[;{}\n\r]/.test(value)) {
    fail(`${key} cannot be emitted as a CSS value`);
  }
  return value;
}

function serialize(type, value, key) {
  if (type === "color") {
    if (!value || typeof value.hex !== "string") {
      fail(`${key} needs a 6-digit hex fallback to emit CSS`);
    }
    if (value.alpha === undefined || value.alpha === 1) {
      return cssSafe(value.hex, key);
    }
    if (typeof value.alpha !== "number") {
      fail(`${key} alpha is not a number`);
    }
    const channel = Math.round(value.alpha * 255)
      .toString(16)
      .padStart(2, "0");
    return cssSafe(`${value.hex}${channel}`, key);
  }
  if (type === "dimension" || type === "duration") {
    return cssSafe(`${value.value}${value.unit}`, key);
  }
  if (type === "fontFamily") {
    const names = Array.isArray(value) ? value : [value];
    return cssSafe(
      names
        .map((name) =>
          /[\s,]/.test(name) ? `"${name.replaceAll('"', '\\"')}"` : name,
        )
        .join(", "),
      key,
    );
  }
  if (type === "fontWeight") {
    if (typeof value === "number") {
      return cssSafe(String(value), key);
    }
    const numeric = fontWeightCss[value];
    if (!numeric) {
      fail(`${key} has no CSS font-weight`);
    }
    return numeric;
  }
  if (type === "cubicBezier") {
    return cssSafe(`cubic-bezier(${value.join(", ")})`, key);
  }
  if (type === "number") {
    return cssSafe(String(value), key);
  }
  fail(`${key} has type ${type}, which this theme build does not emit yet`);
}

function cssAlias(key) {
  for (const prefix of ["semantic.color.", "extension.color."]) {
    if (key.startsWith(prefix)) {
      return `--${key.slice(prefix.length)}`;
    }
  }
  if (key.startsWith("certification.color.")) {
    return `--certification-${key.slice("certification.color.".length)}`;
  }
  if (key === "semantic.font.sans") {
    return "--font-sans";
  }
  if (key === "semantic.font.mono") {
    return "--font-mono";
  }
  if (key === "semantic.radius") {
    return "--radius";
  }
  if (key === "semantic.spacing") {
    return "--spacing";
  }
  return null;
}

function themeReference(alias) {
  if (
    alias === "--font-sans" ||
    alias === "--font-mono" ||
    alias === "--spacing"
  ) {
    return `  ${alias}: var(${alias});`;
  }
  return `  --color-${alias.slice(2)}: var(${alias});`;
}

function themeCss(tokens) {
  const pathLines = [];
  const aliasLines = [];
  const themeLines = [];
  let hasRadius = false;
  for (const key of [...tokens.keys()].sort((left, right) =>
    left.localeCompare(right),
  )) {
    const resolved = tokens.get(key).resolved;
    const value = serialize(resolved.type, resolved.value, key);
    pathLines.push(`  --${key.replaceAll(".", "-")}: ${value};`);
    const alias = cssAlias(key);
    if (!alias) {
      continue;
    }
    if (!/^--[a-z0-9-]+$/.test(alias)) {
      fail(`${key} cannot be emitted as ${alias}`);
    }
    aliasLines.push(`  ${alias}: ${value};`);
    if (alias === "--radius") {
      hasRadius = true;
      continue;
    }
    themeLines.push(themeReference(alias));
  }
  if (hasRadius) {
    themeLines.push(
      "  --radius-sm: calc(var(--radius) - 4px);",
      "  --radius-md: calc(var(--radius) - 2px);",
      "  --radius-lg: var(--radius);",
      "  --radius-xl: calc(var(--radius) + 4px);",
    );
  }
  const rootBody = [...pathLines, ...aliasLines];
  const root = rootBody.length > 0 ? `\n${rootBody.join("\n")}\n` : "\n";
  const theme = themeLines.length > 0 ? `\n${themeLines.join("\n")}\n` : "\n";
  const emptyNote =
    pathLines.length === 0 ? "/* No token values are defined yet. */\n" : "";
  const css = `/* Generated by \`pnpm tokens:build\` from tokens/. Do not edit. */\n${emptyNote}:root {${root}}\n\n.dark {\n  /* Dark aliases stay empty: issue #95 deferred dark theme to post-0.1. */\n}\n\n@theme inline {${theme}}\n`;
  if (
    !css.includes(":root {") ||
    !css.includes(".dark {") ||
    !css.includes("@theme inline {")
  ) {
    throw new Error("theme emit is missing :root, .dark, or @theme inline");
  }
  return css;
}

async function validateFile(file) {
  await readSchema();
  const doc = await loadDocument(file);
  assertDocument(doc, relative(file));
  console.log(`${relative(file)} accepted`);
}

async function validateSources() {
  await readSchema();
  const { files, doc } = await loadSources();
  assertDocument(doc, files.map(relative).join(", "));
  console.log(`${files.map(relative).join(", ")} accepted`);
}

async function build() {
  await readSchema();
  const { files, doc } = await loadSources();
  const tokens = assertDocument(doc, files.map(relative).join(", "));
  const css = themeCss(tokens);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, css);
  console.log(`wrote ${relative(outputPath)}`);
}

async function expectInvalid(file, pattern) {
  try {
    await readSchema();
    const doc = await loadDocument(file);
    assertDocument(doc, relative(file));
  } catch (error) {
    if (error instanceof TokenError && pattern.test(error.message)) {
      console.log(`${relative(file)} rejected: ${error.message}`);
      return;
    }
    if (error instanceof TokenError) {
      fail(
        `${relative(file)} was rejected for an unexpected reason: ${error.message}`,
      );
    }
    throw error;
  }
  fail(`${relative(file)} was accepted`);
}

async function assertEmits(file, snippet) {
  await readSchema();
  const doc = await loadDocument(file);
  const tokens = assertDocument(doc, relative(file));
  const css = themeCss(tokens);
  if (!css.includes(snippet) || !css.includes("@theme inline {")) {
    fail(`${relative(file)} theme did not include ${snippet}`);
  }
  console.log(`${relative(file)} theme includes ${snippet}`);
}

async function check() {
  await validateSources();
  await build();
  await validateFile(validYamlFixture);
  await assertEmits(validAliasFixture, "--color-ink: #ffffff;");
  await expectInvalid(brokenAliasFixture, /color\.missing/);
  await expectInvalid(inheritedTypeFixture, /color\.white/);
  await expectInvalid(circularAliasFixture, /circular alias/);
  await expectInvalid(typeMismatchFixture, /color\.primary is color/);
}

const command = process.argv[2];
if (command === "validate") {
  const file = process.argv[3];
  const run = file ? validateFile(path.resolve(file)) : validateSources();
  run.catch(report);
} else if (command === "build") {
  build().catch(report);
} else if (command === "check") {
  check().catch(report);
} else {
  console.error("usage: node scripts/tokens.mjs <validate|build|check> [file]");
  process.exit(2);
}

function report(error) {
  console.error(error instanceof TokenError ? error.message : error);
  process.exit(1);
}

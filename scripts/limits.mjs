// Writes the suggestions of limits.yaml into the compose files, as `deploy.resources.limits`.
//
//   npm run limits            every app whose latest version differs from limits.yaml
//   npm run limits -- valkey  only these apps
//   npm run limits -- --check nothing is written; fails when something is missing
//
// Published versions (in the committed index.yaml) never change: a changed app gets the next patch version, copied from
// its latest one. A version that is not published yet is updated in place, so the command can run again and again.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { join } from 'node:path';

import { isMap, parse, parseDocument } from 'yaml';

import { readYaml, ROOT } from './lib.mjs';

const VERSION = /^(\d+)\.(\d+)\.(\d+)$/;
const LIMITS = { cpus: 'number', memory: 'string', pids: 'number' };
const YAML = { merge: true };
const NOTES = [
  'releaseNotes:',
  '  en: "Suggested resource limits for new installations. Existing ones keep running as they are."',
  '  de: "Vorgeschlagene Ressourcenlimits für neue Installationen. Bestehende laufen unverändert weiter."',
];

const args = process.argv.slice(2);
const check = args.includes('--check');
const only = args.filter((arg) => !arg.startsWith('--'));
const file = (app, version, name) => join(ROOT, 'apps', app, version, name);

function fail(message) {
  console.error(message);
  process.exit(1);
}

/** Versions users may have installed. */
function publishedVersions() {
  const index = parse(execFileSync('git', ['show', 'HEAD:index.yaml'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 ** 2 }));

  return new Map(index.apps.map((app) => [app.name, new Set(app.versions.map(({ version }) => version))]));
}

function latestVersion(app) {
  const numbers = (version) => VERSION.exec(version).slice(1).map(Number);

  return readdirSync(join(ROOT, 'apps', app))
    .filter((entry) => VERSION.test(entry))
    .sort((a, b) => {
      const [left, right] = [numbers(a), numbers(b)];

      return left[0] - right[0] || left[1] - right[1] || left[2] - right[2];
    })
    .at(-1);
}

const nextPatch = (version) => version.replace(/\d+$/, (patch) => String(Number(patch) + 1));

const pairOf = (map, key) => (isMap(map) ? map.items.find((item) => item.key.value === key) : undefined);

/** End of the line in which a node ends (block scalars already end after their line break). */
function lineEnd(text, offset) {
  if (text[offset - 1] === '\n') return offset;

  const next = text.indexOf('\n', offset);

  return next === -1 ? text.length : next + 1;
}

/** Removes the lines of a key and its value. */
function withoutPair(text, map, key) {
  const pair = pairOf(map, key);

  if (!pair) return text;

  const start = text.lastIndexOf('\n', pair.key.range[0]) + 1;

  return text.slice(0, start) + text.slice(lineEnd(text, pair.value.range[1]));
}

/** Only the lines of `deploy` change: comments and formatting stay. */
function writeLimits(text, services, where) {
  const expected = parse(text, YAML);

  for (const [name, limits] of Object.entries(services)) {
    const find = (source) => pairOf(pairOf(parseDocument(source, YAML).contents, 'services')?.value, name)?.value;

    if (!isMap(find(text))) fail(`${where}: there is no service ${name}`);

    const { deploy } = expected.services[name];

    if (deploy && !isDeepStrictEqual(Object.keys(deploy), ['resources'])) fail(`${where}: ${name} has other deploy settings, add its limits by hand`);

    text = withoutPair(text, find(text), 'deploy');

    const service = find(text);
    const indent = ' '.repeat(service.items[0].key.range[0] - text.lastIndexOf('\n', service.items[0].key.range[0]) - 1);
    const at = lineEnd(text, service.items.at(-1).value.range[1]);
    const values = Object.entries(limits).map(([key, value]) => `${key}: ${key === 'cpus' ? `"${value}"` : value}`);
    const before = text.slice(0, at);

    text = `${before}${before.endsWith('\n') ? '' : '\n'}${indent}deploy:\n${indent}  resources:\n${indent}    limits: { ${values.join(', ')} }\n${text.slice(at)}`;
    expected.services[name].deploy = {
      resources: { limits: { ...limits, ...(limits.cpus ? { cpus: String(limits.cpus) } : {}) } },
    };
  }

  if (!isDeepStrictEqual(parse(text, YAML), expected)) fail(`${where}: the limits could not be written, add them by hand`);

  return text;
}

function writeVersion(text, version, where) {
  const { contents } = parseDocument(text, YAML);
  const notes = pairOf(contents, 'releaseNotes');
  const updates = pairOf(contents, 'updates');

  if (notes) text = `${text.slice(0, notes.key.range[0])}${NOTES.join('\n')}\n${text.slice(lineEnd(text, notes.value.range[1]))}`;
  else text = text.replace(/^version:.*\n/m, (line) => `${line}${NOTES.join('\n')}\n`);

  text = text.replace(/^version:.*$/m, `version: ${version}`);
  if (!updates) text = `${text.trimEnd()}\nupdates:\n  from: ">=1.0.0"\n`;

  const manifest = parse(text, YAML);

  if (manifest.version !== version || !manifest.releaseNotes?.de) fail(`${where}: the manifest could not be updated`);

  return text;
}

function validate(app, services) {
  for (const [service, limits] of Object.entries(services)) {
    for (const [key, value] of Object.entries(limits)) {
      if (typeof value !== LIMITS[key]) fail(`limits.yaml: ${app}/${service}: ${key} is not a limit`);
    }
  }
}

const { apps } = readYaml(join(ROOT, 'limits.yaml'));
const published = publishedVersions();
const unknown = [...only, ...Object.keys(apps)].filter((app) => !apps[app] || !existsSync(join(ROOT, 'apps', app)));
let changed = 0;

if (unknown.length > 0) fail(`Unknown apps: ${unknown.join(', ')}`);

for (const [app, { services }] of Object.entries(apps)) {
  if (only.length > 0 && !only.includes(app)) continue;

  validate(app, services);

  const latest = latestVersion(app);
  const compose = readFileSync(file(app, latest, 'compose.yaml'), 'utf8');
  const wanted = writeLimits(compose, services, `apps/${app}/${latest}/compose.yaml`);

  if (isDeepStrictEqual(parse(wanted, YAML), parse(compose, YAML))) continue;

  changed++;

  if (check) {
    console.log(`${app} ${latest}: differs from limits.yaml`);
    continue;
  }

  let version = latest;

  if (published.get(app)?.has(latest)) {
    version = nextPatch(latest);
    mkdirSync(join(ROOT, 'apps', app, version));
    cpSync(join(ROOT, 'apps', app, latest), join(ROOT, 'apps', app, version), { recursive: true });

    const manifest = file(app, version, 'manifest.yaml');

    writeFileSync(manifest, writeVersion(readFileSync(manifest, 'utf8'), version, manifest));
  }

  writeFileSync(file(app, version, 'compose.yaml'), wanted);
  console.log(`${app} ${version}${version === latest ? '' : ` (from ${latest})`}`);
}

const estimates = Object.entries(apps).filter(([, { measured }]) => !measured).length;

console.log(`${changed} ${check ? 'to update' : 'written'}, ${estimates} of ${Object.keys(apps).length} apps still have estimated limits`);
if (check && changed > 0) process.exit(1);

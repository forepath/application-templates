import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

import { parse } from 'yaml';

export const ROOT = new URL('..', import.meta.url).pathname;
export const API_VERSION = 'apps.decabill.io/v1';
const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?$/;
const APP_NAME = /^[a-z][a-z0-9-]{0,40}$/;
const FILE_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;

export const sha256 = (data) => createHash('sha256').update(data).digest('hex');

export function readYaml(path) {
  return parse(readFileSync(path, 'utf8'), { schema: 'core', uniqueKeys: true, maxAliasCount: 50, merge: true });
}

const fail = (message) => {
  throw new Error(message);
};

/** Builds the index object from the repository files (throws on structural problems). */
export function buildIndex({ generatedAt = new Date().toISOString() } = {}) {
  const repository = readYaml(join(ROOT, 'repository.yaml'));

  if (repository.apiVersion !== API_VERSION || repository.kind !== 'Repository') fail('repository.yaml: wrong apiVersion/kind');

  const takedowns = existsSync(join(ROOT, 'takedowns.yaml')) ? (readYaml(join(ROOT, 'takedowns.yaml'))?.takedowns ?? []) : [];
  const apps = [];

  for (const name of readdirSync(join(ROOT, 'apps')).sort()) {
    const dir = join(ROOT, 'apps', name);

    if (!statSync(dir).isDirectory()) continue;
    if (!APP_NAME.test(name)) fail(`apps/${name}: invalid app folder name`);

    const app = readYaml(join(dir, 'app.yaml'));

    if (app.apiVersion !== API_VERSION || app.kind !== 'Application' || app.name !== name) {
      fail(`apps/${name}/app.yaml: wrong apiVersion, kind or name`);
    }

    const versions = [];

    for (const version of readdirSync(dir).filter((entry) => SEMVER.test(entry)).sort()) {
      const versionDir = join(dir, version);
      const manifest = readYaml(join(versionDir, 'manifest.yaml'));

      if (manifest.apiVersion !== API_VERSION || manifest.kind !== 'ApplicationTemplate') {
        fail(`apps/${name}/${version}/manifest.yaml: wrong apiVersion or kind`);
      }

      if (manifest.name !== name || manifest.version !== version) {
        fail(`apps/${name}/${version}/manifest.yaml: name or version does not match the folders`);
      }

      const files = {};

      for (const file of readdirSync(versionDir).sort()) {
        if (!FILE_NAME.test(file)) fail(`apps/${name}/${version}/${file}: invalid file name`);
        if (!statSync(join(versionDir, file)).isFile()) fail(`apps/${name}/${version}/${file}: only files are allowed`);

        files[file] = sha256(readFileSync(join(versionDir, file)));
      }

      if (!files['compose.yaml']) fail(`apps/${name}/${version}: compose.yaml missing`);

      versions.push({
        version,
        appVersion: String(manifest.appVersion),
        channel: manifest.channel ?? 'stable',
        ...(manifest.deprecated ? { deprecated: manifest.deprecated } : {}),
        ...(manifest.minDecabill ? { minDecabill: manifest.minDecabill } : {}),
        files,
      });
    }

    if (versions.length === 0) fail(`apps/${name}: no versions`);

    const iconPath = join(dir, 'icon.svg');

    apps.push({
      name,
      title: app.title,
      summary: app.summary,
      categories: app.categories ?? [],
      license: app.license,
      ...(app.homepage ? { homepage: app.homepage } : {}),
      ...(app.source ? { source: app.source } : {}),
      ...(app.publisher ? { publisher: app.publisher } : {}),
      role: app.role ?? 'app',
      ...(app.deprecated ? { deprecated: app.deprecated } : {}),
      ...(existsSync(iconPath) ? { icon: sha256(readFileSync(iconPath)) } : {}),
      versions,
    });
  }

  return {
    apiVersion: API_VERSION,
    kind: 'RepositoryIndex',
    repository: { name: repository.name, title: repository.title },
    generatedAt,
    apps,
    takedowns,
  };
}

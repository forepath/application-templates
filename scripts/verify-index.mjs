// Verifies index.yaml.sig with the public keys in keys/*.pub (or the key file given as first argument) and every
// file against index.yaml.
import { createPublicKey, verify } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { readYaml, ROOT, sha256 } from './lib.mjs';

const keyFiles = process.argv[2]
  ? [process.argv[2]]
  : readdirSync(join(ROOT, 'keys'))
      .filter((file) => file.endsWith('.pub'))
      .map((file) => join(ROOT, 'keys', file));
const index = readFileSync(join(ROOT, 'index.yaml'));
const signature = Buffer.from(readFileSync(join(ROOT, 'index.yaml.sig'), 'utf8').trim(), 'base64');
const valid = keyFiles.some((file) => {
  try {
    return verify(null, index, createPublicKey(readFileSync(file, 'utf8')), signature);
  } catch {
    return false;
  }
});

if (!valid) {
  console.error('The signature does not match any key');
  process.exit(1);
}

const parsed = readYaml(join(ROOT, 'index.yaml'));
let files = 0;

for (const app of parsed.apps) {
  for (const version of app.versions) {
    for (const [file, digest] of Object.entries(version.files)) {
      if (sha256(readFileSync(join(ROOT, 'apps', app.name, version.version, file))) !== digest) {
        console.error(`apps/${app.name}/${version.version}/${file} does not match the index`);
        process.exit(1);
      }

      files += 1;
    }
  }
}

console.log(`Signature and ${files} files verified`);

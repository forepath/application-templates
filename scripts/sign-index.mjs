// Signs index.yaml (Ed25519 over its raw bytes) into index.yaml.sig.
// Key: APP_TEMPLATES_SIGNING_KEY (PEM, PKCS#8) or the path given as first argument. Never commit private keys.
import { createPrivateKey, sign } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { ROOT } from './lib.mjs';

const pem = process.env.APP_TEMPLATES_SIGNING_KEY?.replace(/\\n/g, '\n') || (process.argv[2] ? readFileSync(process.argv[2], 'utf8') : '');

if (!pem) {
  console.error('Set APP_TEMPLATES_SIGNING_KEY or pass the private key file');
  process.exit(1);
}

const key = createPrivateKey(pem);

if (key.asymmetricKeyType !== 'ed25519') {
  console.error('The signing key must be Ed25519');
  process.exit(1);
}

const index = readFileSync(join(ROOT, 'index.yaml'));

writeFileSync(join(ROOT, 'index.yaml.sig'), `${sign(null, index, key).toString('base64')}\n`);
console.log('index.yaml.sig written');

// Creates an Ed25519 key pair: <name>.key (private, keep secret, e.g. as CI secret) and keys/<name>.pub.
import { generateKeyPairSync } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { ROOT } from './lib.mjs';

const name = process.argv[2] ?? 'official';
const { publicKey, privateKey } = generateKeyPairSync('ed25519');

writeFileSync(join(ROOT, `${name}.key`), privateKey.export({ type: 'pkcs8', format: 'pem' }), { mode: 0o600 });
writeFileSync(join(ROOT, 'keys', `${name}.pub`), publicKey.export({ type: 'spki', format: 'pem' }));
console.log(`Private key: ${name}.key (do not commit), public key: keys/${name}.pub`);

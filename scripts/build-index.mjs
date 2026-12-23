// Builds index.yaml: every app, version and file with its sha256 (Decabill checks each file against it).
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { stringify } from 'yaml';

import { buildIndex, ROOT } from './lib.mjs';

const generatedAt = process.env.SOURCE_DATE_EPOCH
  ? new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000).toISOString()
  : new Date().toISOString();
const index = buildIndex({ generatedAt });

writeFileSync(join(ROOT, 'index.yaml'), stringify(index, { lineWidth: 0 }));
console.log(`index.yaml: ${index.apps.length} apps, ${index.apps.reduce((sum, app) => sum + app.versions.length, 0)} versions`);

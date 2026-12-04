// Copies the app files the landing reuses (privacy policy texts and legal config) from the
// app repository. Run it after changing them in the app: `npm run sync:app`.
// By default it reads the sibling repo ../dineret; override with DINERET_APP_DIR=/path/to/dineret.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const app = resolve(root, process.env.DINERET_APP_DIR ?? '../dineret');
const files = ['config/legal.ts', 'i18n/core.ts', 'i18n/messages/privacy.ts'];

if (!existsSync(resolve(app, 'src'))) {
  console.error(`No trobo l'app a ${app}. Indica-la amb DINERET_APP_DIR=/ruta/a/dineret.`);
  process.exit(1);
}

for (const file of files) {
  const from = resolve(app, 'src', file);
  const to = resolve(root, 'src/shared/app', file);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  console.log(`✓ src/shared/app/${file}`);
}

// Playwright's webServer needs environment.ts to compile. The file is
// gitignored by design, so generate a dummy-key copy on a fresh clone.
// All e2e tests mock the IPify API locally, so the key is never spent.
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

const dir = 'src/environments';
const envPath = `${dir}/environment.ts`;
const prodPath = `${dir}/environment.prod.ts`;

if (!existsSync(envPath)) {
  const example = readFileSync(`${dir}/environment.example.ts`, 'utf8');
  writeFileSync(envPath, example.replace('PASTE_YOUR_IPIFY_API_KEY_HERE', 'ci-dummy-key'));
}

if (!existsSync(prodPath)) {
  copyFileSync(envPath, prodPath);
}

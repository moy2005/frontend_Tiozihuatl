import { copyFile } from 'node:fs/promises';

const output = new URL('../dist/frontend/browser/', import.meta.url);
// Cloudflare Pages uses the root 404.html as the body of unmatched requests.
await copyFile(new URL('error-404/index.html', output), new URL('404.html', output));

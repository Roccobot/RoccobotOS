// The web app manifest must meet Chrome's installation criteria, or Android offers only 'Create
// shortcut' (a tab) and never 'Install' (the app): see web.dev/articles/install-criteria.
// With "display": "browser" the page was not installable (Chromium: manifest-display-not-supported).
// Author: Rocco Casadei, a.k.a. Roccobot
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('manifest.json', root), 'utf8'));

// Width and height of a PNG, read from its IHDR chunk.
async function pngSize(file) {
  const bytes = await readFile(new URL(file, root));
  return `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`;
}

test('index.html links the manifest that this test reads', async () => {
  const html = await readFile(new URL('index.html', root), 'utf8');
  assert.match(html, /<link rel="manifest" href="manifest\.json">/);
});

test('the manifest names the app and says where it starts', () => {
  assert.ok(manifest.name || manifest.short_name);
  assert.ok(manifest.start_url);
});

test('the display mode is one that Chrome installs as an app', () => {
  assert.ok(['fullscreen', 'standalone', 'minimal-ui', 'window-controls-overlay'].includes(manifest.display), `display is ${manifest.display}`);
});

test('the manifest does not prefer a related native app', () => {
  assert.ok(!manifest.prefer_related_applications);
});

test('every icon is a PNG that exists with the size the manifest declares', async () => {
  for (const icon of manifest.icons) {
    assert.equal(icon.type, 'image/png', icon.src);
    assert.equal(await pngSize(icon.src), icon.sizes, icon.src);
  }
});

test('there is an icon of 192 px and one of 512 px', () => {
  const sizes = manifest.icons.map(icon => icon.sizes);
  assert.ok(sizes.includes('192x192') && sizes.includes('512x512'), sizes.join(' '));
});

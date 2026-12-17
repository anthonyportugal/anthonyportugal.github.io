import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { flavors, glazings, pigments } from '@sanctuary-ds/tokens/palette';

// The layout and the rose window read these parts of the palette. A new release
// of the tokens that renames or drops one must fail here, not at render time.
const HEX = /^#[0-9a-f]{6}$/i;

test('the theme-color flavors expose a surface color', () => {
  assert.match(flavors.compline.colors.surface.hex, HEX);
  assert.match(flavors.lauds.colors.surface.hex, HEX);
});

test('every flavor has a name and a surface color for the rose window', () => {
  for (const [id, flavor] of Object.entries(flavors)) {
    assert.ok(flavor.name, `${id} has no name`);
    assert.match(flavor.colors.surface.hex, HEX, `${id} has no surface hex`);
  }
});

test('the palette exposes the three Sanctuary glazings', () => {
  assert.deepEqual(Object.keys(glazings).sort(), ['flashed', 'grisaille', 'pot-metal']);
  for (const [id, glazing] of Object.entries(glazings)) {
    assert.ok(glazing.name, `${id} has no name`);
  }
});

test('every pigment exposes the tones the rose window paints its glass with', () => {
  const entries = Object.entries(pigments);
  assert.ok(entries.length > 0, 'the palette has no pigments');

  for (const [id, pigment] of entries) {
    for (const shade of [300, 500, 600, 900] as const) {
      assert.match(
        pigment.tones[shade],
        HEX,
        `${id}.tones[${shade}] is missing or not a hex color`
      );
    }
  }
});

test('the stylesheet declares the semantic tokens the site styles read', async () => {
  const css = await readFile(
    fileURLToPath(import.meta.resolve('@sanctuary-ds/tokens/css')),
    'utf8'
  );
  const declared = customProperties(css);
  for (const name of [
    '--san-surface',
    '--san-text',
    '--san-accent-text',
    '--san-border',
    '--san-border-subtle',
    '--san-border-came',
    '--san-border-width-sm',
    '--san-border-width-md',
    '--san-space-0-5',
    '--san-state-layer-hover',
    '--san-duration-procession',
  ]) {
    assert.ok(declared.has(name), `${name} is not declared in @sanctuary-ds/tokens/css`);
  }
});

// Every custom property declared in the stylesheet (comments stripped).
function customProperties(css: string): Set<string> {
  const code = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const names = new Set<string>();
  for (const [, name = ''] of code.matchAll(/(--[\w-]+)\s*:/g)) {
    names.add(name);
  }
  return names;
}

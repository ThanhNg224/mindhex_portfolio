import assert from 'node:assert/strict';
import test from 'node:test';
import { translations } from '../src/translations/index.js';

function entries(value, prefix = '') {
  if (typeof value === 'string') return [[prefix, value]];
  assert.ok(value && typeof value === 'object', `Invalid translation at ${prefix}`);
  return Object.entries(value).flatMap(([key, item]) => entries(item, prefix ? `${prefix}.${key}` : key));
}

test('English and Vietnamese have the same nonempty translation entries', () => {
  const en = new Map(entries(translations.en));
  const vi = new Map(entries(translations.vi));
  assert.ok(en.size > 0);
  assert.deepEqual([...en.keys()].sort(), [...vi.keys()].sort());
  for (const [key, value] of [...en, ...vi]) assert.ok(value.trim(), key);
});

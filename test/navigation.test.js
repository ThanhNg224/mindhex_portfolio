import assert from 'node:assert/strict';
import test from 'node:test';
import { readdirSync, readFileSync } from 'node:fs';
import { NAV_SECTIONS, getNavigationLinks } from '../src/navigation.js';
import { translations } from '../src/translations/index.js';
import { DEFAULT_LANGUAGE, readLanguage, persistLanguage } from '../src/contexts/language-preference.js';

test('both locales share complete navigation targets and every target is rendered once', () => {
  const components = new URL('../src/components/', import.meta.url);
  const markup = readdirSync(components).filter((name) => name.endsWith('.jsx'))
    .map((name) => readFileSync(new URL(name, components), 'utf8')).join('\n');
  for (const language of ['vi', 'en']) {
    const links = getNavigationLinks(translations[language].nav);
    assert.deepEqual(links.map(({ href }) => href), NAV_SECTIONS.map((section) => `#${section}`));
    for (const { section, title } of links) {
      assert.ok(title.trim(), section);
      const matchingIds = [...markup.matchAll(/\bid=['"]([^'"]+)['"]/g)]
        .filter((match) => match[1] === section);
      assert.equal(matchingIds.length, 1, section);
    }
    assert.ok(translations[language].nav.openMenu.trim());
    assert.ok(translations[language].nav.closeMenu.trim());
  }
});

test('language preference survives reload and handles an invalid or inaccessible store', () => {
  const state = new Map();
  const storage = () => ({ getItem: (key) => state.get(key), setItem: (key, value) => state.set(key, value) });
  const blocked = () => { throw new Error('blocked'); };
  assert.equal(readLanguage(storage), DEFAULT_LANGUAGE);
  persistLanguage('en', storage);
  assert.equal(readLanguage(storage), 'en');
  state.set('language', 'unexpected');
  assert.equal(readLanguage(storage), DEFAULT_LANGUAGE);
  assert.equal(readLanguage(blocked), DEFAULT_LANGUAGE);
  assert.doesNotThrow(() => persistLanguage('en', blocked));
});

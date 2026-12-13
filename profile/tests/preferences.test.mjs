import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile, access} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {resolveLanguage, resolveTheme} from '../../docs/preferences-model.js';

const bootstrap = await readFile(new URL('../../docs/preferences.js', import.meta.url), 'utf8');
function start({saved = null, languages = ['en-US'], language = 'en-US', dark = false, blocked = false} = {}) {
  const element = {dataset: {}, style: {}};
  runInNewContext(bootstrap, {
    localStorage: {getItem() {if (blocked) throw Error('Storage disabled'); return saved;}},
    navigator: {languages, language},
    matchMedia: () => ({matches: dark}),
    document: {documentElement: element},
  });
  return {language: element.lang, theme: element.dataset.theme, colorScheme: element.style.colorScheme};
}

test('first visit follows ordered supported browser languages and system theme', () => {
  assert.deepEqual(start({languages:['fr-FR','ru-RU','en-US'], dark:true}),
    {language:'ru',theme:'dark',colorScheme:'dark'});
  assert.equal(start({languages:['en-GB','ru-RU']}).language,'en');
  assert.equal(start({languages:['uk-UA','de-DE']}).language,'en');
  assert.equal(start({languages:[],language:'ru-RU'}).language,'ru');
});

test('manual choices override the browser and persist across startup', () => {
  assert.deepEqual(start({saved:JSON.stringify({language:'en',theme:'light'}),languages:['ru-RU'],dark:true}),
    {language:'en',theme:'light',colorScheme:'light'});
  assert.equal(start({saved:JSON.stringify({language:'ru'}),languages:['en-US']}).language,'ru');
});

test('AUTO uses browser language and system theme without breaking saved overrides', () => {
  assert.deepEqual(start({saved:JSON.stringify({language:'auto',theme:'system'}),languages:['ru'],dark:true}),
    {language:'ru',theme:'dark',colorScheme:'dark'});
});

test('unavailable or malformed storage still gives usable language and theme', () => {
  for (const saved of ['{broken','null','"ru"','[]','42','{"language":"xx","theme":"invalid"}']) {
    assert.equal(start({saved,languages:['ru-RU']}).language,'ru');
  }
  assert.equal(start({blocked:true,languages:['ru-RU']}).language,'ru');
});

test('early bootstrap agrees with the shared preference model', () => {
  for (const language of ['en','ru','auto',null]) {
    for (const theme of ['light','dark','system',null]) {
      for (const dark of [false,true]) {
        const actual=start({saved:JSON.stringify({language,theme}),languages:['fr','ru-RU'],dark});
        assert.equal(actual.language,resolveLanguage(language,['fr','ru-RU']));
        assert.equal(actual.theme,resolveTheme(theme,dark));
      }
    }
  }
});

test('root and docs entry points load existing local files at a project subpath', async () => {
  for (const entry of ['../../index.html','../../docs/index.html']) {
    const file = new URL(entry,import.meta.url);
    const html = await readFile(file,'utf8');
    assert.ok(html.includes("<title>Denis — Rust, backend and useful tools</title>"));
    assert.ok(html.includes('rel="canonical" href="https://den9911.github.io/den9911/"'));
    for (const match of html.matchAll(/(?:src|href)="([.][/][^"]+)"/g)) {
      await access(new URL(match[1],file));
      const deployed = new URL(match[1],new URL(entry.includes('/docs/')?'docs/':'','https://den9911.github.io/den9911/'));
      assert.ok(deployed.pathname.startsWith('/den9911/'),deployed.href);
    }
  }
});

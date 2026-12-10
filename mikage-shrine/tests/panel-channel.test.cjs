const assert = require('node:assert/strict');
const { createHash, webcrypto } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const cardPath = process.env.MIKAGE_TEST_CARD || path.join(__dirname, '../../authoring/current-card.json');
const card = JSON.parse(fs.readFileSync(cardPath, 'utf8'));
const panel = card.data.extensions.tavern_helper.scripts.find(script => script.content.includes("scriptId: 'panels'"));
const source = panel.content.replace('import(url)', 'fixtureImport(url)');
const current = /\bversion: '(1\.49\.\d+)'/.exec(source)[1];
const next = '1.49.' + (Number(current.split('.').at(-1)) + 1);
const digest = createHash('sha256').update(next).digest('hex');
const descriptor = {
  version: next, minCardVersion: '1.49.78', commit: 'a'.repeat(40), sha256: digest,
};

async function load({ release = descriptor, failRaw = false } = {}) {
  const requests = [];
  const started = [];
  const runtime = version => ({ VERSION: version, SCRIPT_ID: 'panels', start: () => started.push(version) });
  const context = vm.createContext({
    URL, Blob, AbortController, setTimeout, clearTimeout, console, crypto: webcrypto,
    async fetch(input, options) {
      const url = new URL(input);
      requests.push(url);
      assert.equal(options.credentials, 'omit');
      if (failRaw && url.hostname === 'raw.githubusercontent.com') throw Error('origin unavailable');
      if (url.pathname.endsWith('/channels/panels.json')) {
        assert.equal(options.cache, 'no-store');
        return new Response(JSON.stringify(release));
      }
      assert(url.pathname.endsWith('/' + next + '/modules/panels.mjs'));
      assert(url.pathname.includes(descriptor.commit));
      return new Response(next);
    },
    async fixtureImport(url) {
      if (url.startsWith('blob:')) return runtime(await (await fetch(url)).text());
      assert(url.includes('/' + current + '/modules/panels.mjs'));
      return runtime(current);
    },
  });
  vm.runInContext(source, context);
  const loader = context.__MIKAGE_REMOTE_LOADERS__.panels;
  assert.equal(await loader.promise, true);
  vm.runInContext(source, context);
  assert.equal(loader.status, 'running');
  return { requests, started };
}

test('a compatible channel update starts once from verified bytes', async () => {
  const { requests, started } = await load();
  assert.equal(requests.length, 2);
  assert.deepEqual(started, [next]);
});

test('a bad checksum falls back to the pinned panel', async () => {
  const { started } = await load({ release: { ...descriptor, sha256: '0'.repeat(64) } });
  assert.deepEqual(started, [current]);
});

test('an update requiring a newer card keeps the pinned panel', async () => {
  const { requests, started } = await load({ release: { ...descriptor, minCardVersion: next } });
  assert.equal(requests.length, 1);
  assert.deepEqual(started, [current]);
});

test('the CDN mirror can deliver the update when the GitHub origin is unavailable', async () => {
  const { requests, started } = await load({ failRaw: true });
  assert.deepEqual(requests.map(url => url.hostname), ['raw.githubusercontent.com', 'testingcf.jsdelivr.net', 'testingcf.jsdelivr.net']);
  assert.deepEqual(started, [next]);
});

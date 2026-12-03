import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createGateway } from './server.mjs';
import { validateManifest, loadManifest, urlFor, playlistInfo, sha, download } from './media.mjs';

const source = JSON.parse(await readFile(new URL('./asset.open-strm.json', import.meta.url)));
const clone = () => structuredClone(source);

test('default startup loads provider locations from the new manifest', async () => {
  const m = await loadManifest();
  assert.equal(m.schemaVersion, 'relaystream.gateway-manifest/v1');
  assert.deepEqual(m.verifiedProviders, m.providerOrder);
  const changed = clone();
  changed.providers[2].baseUrl = 'https://alternate.example/ipfs/new-content/';
  assert.equal(urlFor('lighthouse', 'segment_00000.ts', validateManifest(changed)),
    'https://alternate.example/ipfs/new-content/segment_00000.ts');
  assert.match(urlFor('sia', 'index.m3u8', m), /bucket=relay-vault&dl=true$/);
});

test('manifest rejects invalid inventories, order, URLs, and credential destinations', () => {
  const mutations = [
    m => { m.assetId = '../escape'; },
    m => { m.objects[1].path = '../escape.ts'; },
    m => { m.objects[2].path = m.objects[1].path; },
    m => { m.objects[1].sha256 = 'bad'; },
    m => { m.objects[1].bytes = 16777217; },
    m => { m.playlist.count = 900; },
    m => { m.providerOrder = ['sia', 'sia', 'lighthouse']; },
    m => { m.providers[0].baseUrl = 'https://attacker.example/'; },
    m => { m.providers[0].baseUrl = 'http://127.0.0.1:9981/'; },
    m => { m.providers[1].baseUrl = 'http://example.com/'; },
    m => { m.providers[1].baseUrl = 'https://user:password@example.com/'; },
    m => { m.providers[2].baseUrl += '?embedded=1'; },
    m => { m.providers[2].query = { bad: 123 }; },
  ];
  for (const mutate of mutations) {
    const m = clone(); mutate(m);
    assert.throws(() => validateManifest(m), /Invalid asset manifest/);
  }
});

test('a second synthetic asset uses different segment names and manifest routing through all three providers', async t => {
  const m = clone();
  m.assetId = 'second-independent-test-asset';
  const playlist = Buffer.from('#EXTM3U\n#EXTINF:4,\nclip-a.ts\n#EXTINF:4,\nclip-b.ts\n#EXT-X-ENDLIST\n');
  const objects = new Map([['index.m3u8', playlist], ['clip-a.ts', Buffer.from('first clip')], ['clip-b.ts', Buffer.from('second clip')]]);
  m.objects = [...objects].map(([path, body]) => ({ path, bytes: body.length, sha256: sha(body) }));
  m.playlist = { count: 2, seconds: 8 };
  m.providers.forEach(p => { p.baseUrl = p.id === 'sia' ? 'http://127.0.0.1:9980/second/' : `https://${p.id}.example/second/`; });
  assert.deepEqual(playlistInfo(playlist, m), { count: 2, seconds: 8 });
  const calls = [];
  const transport = async (url, init) => {
    const u = new URL(url);
    const provider = u.hostname === '127.0.0.1' ? 'sia' : u.hostname.split('.')[0];
    calls.push({ provider, auth: init.headers.Authorization, path: u.pathname });
    const bytes = objects.get(u.pathname.split('/').pop());
    return new Response(bytes, { headers: { 'content-length': String(bytes.length) } });
  };
  const retrieve = (provider, name, auth, options) => download(provider, name, auth, { ...options, transport });
  const g = createGateway({ manifest: m, auth: 'Basic test-secret', retrieve });
  const port = await g.listen();
  t.after(() => new Promise(resolve => { g.server.close(resolve); g.server.closeAllConnections(); }));
  const origin = `http://127.0.0.1:${port}`;
  const { token } = await (await fetch(origin + '/api/session')).json();
  const action = path => fetch(origin + path, { method: 'POST', headers: { Origin: origin, 'X-RelayStream-Token': token } });
  const list = await fetch(origin + '/play/index.m3u8');
  assert.match(await list.text(), /\/play\/clip-a.ts/);
  for (const [provider, control] of [['sia', '/api/outage'], ['storj', '/api/outage/storj'], ['lighthouse', null]]) {
    const r = await fetch(origin + '/play/clip-a.ts');
    assert.equal(r.status, 200);
    assert.equal(r.headers.get('x-relaystream-provider'), provider);
    assert.deepEqual(Buffer.from(await r.arrayBuffer()), objects.get('clip-a.ts'));
    if (control) assert.equal((await action(control)).status, 200);
  }
  assert.ok(calls.every(c => c.path.startsWith('/second/')));
  assert.ok(calls.filter(c => c.provider !== 'sia').every(c => c.auth === undefined));
  assert.equal(g.status().assetId, m.assetId);
  assert.equal((await fetch(origin + '/play/segment_00000.ts')).status, 404);
});

test('manifest provider order controls initial routing and reset', async t => {
  const m = clone();
  m.providerOrder = ['lighthouse', 'storj', 'sia'];
  const g = createGateway({ manifest: m, auth: 'Basic test' });
  const port = await g.listen();
  t.after(() => new Promise(resolve => { g.server.close(resolve); g.server.closeAllConnections(); }));
  const origin = `http://127.0.0.1:${port}`;
  assert.equal(g.status().preferred, 'lighthouse');
  const { token } = await (await fetch(origin + '/api/session')).json();
  const response = await fetch(origin + '/api/reset', { method: 'POST', headers: { Origin: origin, 'X-RelayStream-Token': token } });
  assert.equal(response.status, 200);
  assert.equal(g.status().preferred, 'lighthouse');
});

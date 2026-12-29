// Dependency-free checks for Satoshi Portal. Run with: node scripts/check.mjs
import { readFileSync, writeFileSync, copyFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const tests = [];
const workDir = mkdtempSync(join(tmpdir(), 'satoshi-check-'));
let moduleCode = '';
let knowledgeUrl = null;

function test(name, fn) {
  tests.push([name, fn]);
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

// The browser loads assets/knowledge.js as an ES module, but this package has
// no "type": "module" (main.js is CommonJS), so Node would read a .js file as
// CommonJS. Copy it to a .mjs in the temp dir and import that instead.
function loadKnowledge() {
  if (!knowledgeUrl) {
    const file = join(workDir, 'knowledge.mjs');
    copyFileSync(join(root, 'assets', 'knowledge.js'), file);
    knowledgeUrl = pathToFileURL(file).href;
  }
  return import(knowledgeUrl);
}

test('index.html has one module script that parses', () => {
  const scripts = [...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)];
  assert(scripts.length === 1, 'found ' + scripts.length + ' module scripts');
  moduleCode = scripts[0][1];
  const file = join(workDir, 'inline.mjs');
  writeFileSync(file, moduleCode);
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    const out = String(err.stderr || err.stdout || err.message || err).split('\n').slice(0, 6).join(' | ');
    throw new Error(out);
  }
});

test('main.js parses', () => {
  execFileSync(process.execPath, ['--check', join(root, 'main.js')], { stdio: 'pipe' });
});

test('referenced assets exist', () => {
  const urls = new Set([...html.matchAll(/assets\/[A-Za-z0-9._/-]+/g)].map((m) => m[0]));
  for (const u of urls) assert(existsSync(join(root, u)), 'missing ' + u);
  assert(moduleCode.includes('./assets/knowledge.js'), 'index.html does not import the knowledge module');
  assert(!moduleCode.includes('OFFLINE_SCRIPT'), 'the old inline archive is still in index.html');
});

test('element ids referenced by $() exist', () => {
  const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
  const used = new Set([...moduleCode.matchAll(/\$\('([^']+)'\)/g)].map((m) => m[1]));
  for (const id of used) assert(ids.has(id), 'missing id "' + id + '"');
});

test('/unlink only touches this app data', () => {
  assert(!/localStorage\.clear\s*\(/.test(moduleCode), 'localStorage.clear() is too broad');
});

test('knowledge base is well formed', async () => {
  const k = await loadKnowledge();
  assert(k.NOTES.length >= 20, 'only ' + k.NOTES.length + ' notes');
  const ids = new Set();
  for (const note of k.NOTES) {
    assert(typeof note.id === 'string' && note.id, 'note without id');
    assert(!ids.has(note.id), 'duplicate note id ' + note.id);
    ids.add(note.id);
    assert(Array.isArray(note.keys) && note.keys.length, note.id + ' has no keys');
    assert(typeof note.text === 'string' && note.text.length > 20, note.id + ' has no text');
    assert(/^[\x20-\x7E]+$/.test(note.text), note.id + ' text is not plain ASCII');
    for (const key of note.keys) assert(/^[\x20-\x7E]+$/.test(key), note.id + ' key is not plain ASCII');
  }
  assert(k.SMALL_TALK.length >= 4, 'small talk is short');
  assert(/^[\x20-\x7E]+$/.test(k.OFFLINE_FALLBACK), 'fallback is not plain ASCII');
});

test('retrieval finds the right notes', async () => {
  const k = await loadKnowledge();
  const top = (q) => {
    const notes = k.notesFor(q, 2);
    return notes[0] && notes[0].id;
  };
  assert(top('how does proof of work prevent cheating') === 'proof-of-work', 'proof-of-work');
  assert(top('what is the 21 million supply cap') === 'supply', 'supply');
  assert(top('how do I keep my private key safe') === 'keys', 'keys');
  assert(top('what did the genesis block say') === 'genesis', 'genesis');
  assert(top('what is bitcoin mining') === 'proof-of-work', 'bitcoin mining');
  assert(top('who are you') === 'identity', 'identity');
  assert(top('how does the network work') === 'network', 'network');
  assert(top('what is bitcoin') === 'whitepaper', 'bare bitcoin question');
  assert(k.notesFor('hello', 2).length === 0, 'greeting should not retrieve a note');
  assert(k.notesFor('nice weather today', 2).length === 0, 'small talk should not retrieve a note');
});

test('offline archive answers', async () => {
  const k = await loadKnowledge();
  assert(/Proof-of-work/.test(k.archiveAnswer('how does mining work')), 'mining answer');
  assert(/Satoshi here/.test(k.archiveAnswer('hello')), 'greeting answer');
  assert(/21 million/.test(k.archiveAnswer('how many bitcoins will there be')), 'supply answer');
  assert(k.archiveAnswer('xyzzy plugh') === k.OFFLINE_FALLBACK, 'fallback');
});

let failed = 0;
try {
  for (const [name, fn] of tests) {
    try {
      await fn();
      console.log('ok   ' + name);
    } catch (err) {
      failed++;
      console.error('FAIL ' + name + ': ' + ((err && err.message) || err));
    }
  }
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
if (failed) {
  console.error(failed + ' check(s) failed');
  process.exit(1);
}
console.log(tests.length + ' checks passed');

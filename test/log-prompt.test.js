// node --test test/  — checks that the hook never blocks and logs correctly.
const { test } = require('node:test');
const assert = require('node:assert');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const hook = path.join(__dirname, '..', '.claude', 'hooks', 'log-prompt.js');

function run(stdin, dir) {
  return spawnSync(process.execPath, [hook], {
    input: stdin,
    env: { ...process.env, CLAUDE_PROJECT_DIR: dir },
    encoding: 'utf8',
  });
}

function tmp() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'ligue-hook-'));
}

test('valid input appends "ISO | prompt" and prints nothing', () => {
  const dir = tmp();
  const r = run(JSON.stringify({ hook_event_name: 'UserPromptSubmit', prompt: 'start' }), dir);
  assert.strictEqual(r.status, 0);
  assert.strictEqual(r.stdout, '');
  const log = fs.readFileSync(path.join(dir, 'prompt.log'), 'utf8');
  assert.match(log, /^\d{4}-\d{2}-\d{2}T[\d:.]+Z \| start\n$/);
});

test('multi-line prompt stays on one line, second prompt is appended', () => {
  const dir = tmp();
  run(JSON.stringify({ prompt: 'ligne 1\nligne 2' }), dir);
  run(JSON.stringify({ prompt: 'deuxième' }), dir);
  const lines = fs.readFileSync(path.join(dir, 'prompt.log'), 'utf8').trim().split('\n');
  assert.strictEqual(lines.length, 2);
  assert.match(lines[0], /ligne 1 ⏎ ligne 2$/);
  assert.match(lines[1], /deuxième$/);
});

test('garbage stdin exits 0 without writing', () => {
  const dir = tmp();
  const r = run('pas du json {', dir);
  assert.strictEqual(r.status, 0);
  assert.strictEqual(fs.existsSync(path.join(dir, 'prompt.log')), false);
});

test('empty stdin exits 0', () => {
  const r = run('', tmp());
  assert.strictEqual(r.status, 0);
});

test('unwritable directory still exits 0', () => {
  const r = run(JSON.stringify({ prompt: 'x' }), path.join(tmp(), 'missing', 'dir'));
  assert.strictEqual(r.status, 0);
});

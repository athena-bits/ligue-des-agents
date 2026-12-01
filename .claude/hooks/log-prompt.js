#!/usr/bin/env node
// UserPromptSubmit hook: appends "ISO-timestamp | prompt" to prompt.log at the project root.
// Input (stdin, JSON): { session_id, transcript_path, cwd, permission_mode, hook_event_name, prompt }.
// It must never block the prompt: it prints nothing (stdout would be added as context) and always exits 0.
const fs = require('fs');
const path = require('path');

function done() {
  process.exit(0);
}

try {
  let raw = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    raw += chunk;
  });
  process.stdin.on('error', done);
  process.stdin.on('end', () => {
    try {
      const input = JSON.parse(raw || '{}');
      const prompt = typeof input.prompt === 'string' ? input.prompt : '';
      if (!prompt.trim()) return done();
      const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
      // One line per prompt: newlines inside the prompt are flattened.
      const line = `${new Date().toISOString()} | ${prompt.replace(/\r?\n/g, ' ⏎ ')}\n`;
      fs.appendFileSync(path.join(root, 'prompt.log'), line, 'utf8');
    } catch (_) {
      // ignore: logging is best effort
    }
    done();
  });
} catch (_) {
  done();
}

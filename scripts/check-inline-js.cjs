'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const blocks = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([, attrs, body]) => !/\bsrc\s*=/.test(attrs) && body.trim());
if (!blocks.length) throw new Error('No inline JavaScript found.');
for (const [index, block] of blocks.entries()) {
  const file = path.join(os.tmpdir(), 'xox-inline-' + index + '.js');
  fs.writeFileSync(file, block[2]);
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  fs.rmSync(file, { force: true });
  if (result.status !== 0) {
    process.stderr.write(result.stderr || result.stdout || 'Syntax check failed.\n');
    process.exit(result.status || 1);
  }
}
console.log('XOX inline JavaScript syntax check passed.');

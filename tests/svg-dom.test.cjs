'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('win line is built with SVG DOM APIs', () => {
  assert.doesNotMatch(html, /winSvg\.innerHTML\s*=/);
  assert.match(html, /document\.createElementNS\("http:\/\/www\.w3\.org\/2000\/svg", "line"\)/);
  assert.match(html, /winSvg\.replaceChildren\(line\)/);
  assert.match(html, /winSvg\.replaceChildren\(\)/);
});

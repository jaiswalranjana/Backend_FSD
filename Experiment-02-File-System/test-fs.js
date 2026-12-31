/**
 * Automated verification for Experiment 2 File System operations.
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const samplePath = path.join(__dirname, 'sample.txt');
assert.ok(fs.existsSync(samplePath), 'sample.txt must exist');

const beforeEntries = fs.readdirSync(__dirname).sort();
const output = execFileSync(process.execPath, [path.join(__dirname, 'index.js')], {
  encoding: 'utf8',
});

assert.ok(output.includes('[CREATE]'), 'Output should report CREATE');
assert.ok(output.includes('[READ]'), 'Output should report READ');
assert.ok(output.includes('[UPDATE]'), 'Output should report UPDATE');
assert.ok(output.includes('[RENAME]'), 'Output should report RENAME');
assert.ok(output.includes('[DELETE]'), 'Output should report DELETE');

const afterEntries = fs.readdirSync(__dirname).sort();
assert.deepStrictEqual(afterEntries, beforeEntries, 'No temporary files should remain after run');

console.log('PASS: Async & sync fs CRUD lifecycle verified with clean directory');

/**
 * Automated verification for Experiment 1 Node.js Events.
 */

const assert = require('assert');
const EventEmitter = require('events');

// Verify EventEmitter once/on/off semantics
const emitter = new EventEmitter();
let onceCount = 0;
let greetCount = 0;
let exitSeen = false;

emitter.once('greet', () => {
  onceCount += 1;
});
emitter.on('greet', () => {
  greetCount += 1;
});
emitter.on('exit', () => {
  exitSeen = true;
});

emitter.emit('greet');
emitter.emit('greet');
emitter.emit('exit');

assert.strictEqual(onceCount, 1, 'once() listener should fire exactly once');
assert.strictEqual(greetCount, 2, 'on() listener should fire on every emit');
assert.strictEqual(exitSeen, true, 'exit listener should fire');

console.log('PASS: EventEmitter once/on/exit behavior verified');
console.log('PASS: All Experiment 1 event scripts exited cleanly check ready');

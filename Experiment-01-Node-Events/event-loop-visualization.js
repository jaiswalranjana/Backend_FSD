/**
 * Experiment 1.3: Node.js Event Loop Visualization
 * Demonstrates execution order of:
 *   1. Synchronous call stack
 *   2. process.nextTick() microtask queue (runs before Promise microtasks)
 *   3. Promise.then() microtask queue
 *   4. setTimeout(..., 0) — Timers phase
 *   5. setImmediate(...) — Check phase
 *   6. Inside an I/O callback (fs.readFile), setImmediate runs before setTimeout(0)
 */

const fs = require('fs');
const path = require('path');

let step = 0;
const log = (phase, message) => {
  step += 1;
  console.log(`${String(step).padStart(2, '0')}. [${phase.padEnd(18)}] ${message}`);
};

console.log('=== Experiment 1.3: Node.js Event Loop Visualization ===\n');

// 1. Synchronous start
log('SYNC', 'Start of script (Call Stack)');

// 2. Timers phase
setTimeout(() => {
  log('TIMERS', 'setTimeout(0ms) callback executed');
  process.nextTick(() => {
    log('NEXT_TICK', 'process.nextTick scheduled inside setTimeout');
  });
}, 0);

// 3. Check phase
setImmediate(() => {
  log('CHECK', 'setImmediate callback executed');
});

// 4. Microtask queues
Promise.resolve().then(() => {
  log('PROMISE', 'Promise.then() microtask executed');
});

process.nextTick(() => {
  log('NEXT_TICK', 'process.nextTick() #1 executed');
});

process.nextTick(() => {
  log('NEXT_TICK', 'process.nextTick() #2 executed');
  Promise.resolve().then(() => {
    log('PROMISE', 'Promise.then() scheduled inside nextTick');
  });
});

// 5. I/O callback (Poll phase) to compare setImmediate vs setTimeout reliably
fs.readFile(path.join(__filename), 'utf8', (err) => {
  if (err) {
    console.error('[ERROR] Failed reading self for I/O phase demo:', err.message);
    return;
  }

  log('IO_POLL', 'fs.readFile callback completed');

  setTimeout(() => {
    log('IO -> TIMERS', 'setTimeout(0ms) inside I/O (runs in next loop tick)');
  }, 0);

  setImmediate(() => {
    log('IO -> CHECK', 'setImmediate inside I/O (always runs BEFORE setTimeout here)');
  });

  process.nextTick(() => {
    log('IO -> NEXT_TICK', 'process.nextTick inside I/O (runs immediately after I/O callback)');
  });
});

// 6. Synchronous end
log('SYNC', 'End of script (Call Stack cleared next)');

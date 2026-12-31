/**
 * Experiment 1.1: Custom EventEmitter
 * Demonstrates creating a custom class extending Node.js EventEmitter
 * that triggers "greet" and "exit" events, plus once() and error handling.
 */

const EventEmitter = require('events');

class GreeterEmitter extends EventEmitter {
  constructor(appName = 'FSD Workshop-I CLI') {
    super();
    this.appName = appName;
    this.greetCount = 0;
  }

  greet(userName) {
    if (!userName || typeof userName !== 'string') {
      this.emit('error', new Error('User name must be a non-empty string.'));
      return;
    }

    this.greetCount += 1;
    const payload = {
      userName: userName.trim(),
      count: this.greetCount,
      timestamp: new Date().toISOString(),
    };

    // Emit the custom "greet" event with structured metadata
    this.emit('greet', payload);
  }

  exit(reason = 'Session completed') {
    this.emit('exit', {
      appName: this.appName,
      totalGreetings: this.greetCount,
      reason,
      timestamp: new Date().toISOString(),
    });
  }
}

// Create an instance of the custom emitter
const greeter = new GreeterEmitter('Student Greeter App');

// One-time listener executes only on the first "greet" event
greeter.once('greet', ({ userName }) => {
  console.log(`[FIRST VISIT] Welcome for the first time, ${userName}!`);
});

// Persistent listener executes on every "greet" event
greeter.on('greet', ({ userName, count, timestamp }) => {
  console.log(`[GREET #${count}] Hello, ${userName}! (at ${timestamp})`);
});

// Listener for the custom "exit" event
greeter.on('exit', ({ appName, totalGreetings, reason, timestamp }) => {
  console.log(`\n[EXIT] ${appName} is closing.`);
  console.log(`       Reason         : ${reason}`);
  console.log(`       Total greetings: ${totalGreetings}`);
  console.log(`       Timestamp      : ${timestamp}`);
});

// Always attach an "error" listener so emitted errors do not crash Node.js
greeter.on('error', (err) => {
  console.error(`[ERROR] ${err.message}`);
});

console.log('=== Experiment 1.1: Custom EventEmitter ===\n');
greeter.greet('Ranjana');
greeter.greet('Aarav');
greeter.greet(''); // Triggers the error listener safely
greeter.exit('All demo greetings finished');

# Experiment 01: Node.js Events & Event Loop

## Aim

1. Create a custom `EventEmitter` that triggers `"greet"` and `"exit"` events (along with safe `"error"` handling and `once()` listeners).
2. Simulate DOM-like event handling (`addEventListener`, `removeEventListener`, `dispatchEvent`, `preventDefault`) in Node.js using the `events` module.
3. Visualize the Node.js event loop execution order using synchronous code, `process.nextTick`, `Promise.then`, `setTimeout`, `setImmediate`, and an I/O callback (`fs.readFile`).

## Technologies Used

- Node.js (v18+ recommended; verified on v24.13.1)
- Built-in `events`, `fs`, and `path` modules

## Folder Structure

```text
Experiment-01-Node-Events/
├── custom-event-emitter.js
├── dom-event-simulation.js
├── event-loop-visualization.js
├── package.json
└── README.md
```

## Installation Instructions

No external npm packages are required. From this folder:

```bash
cd Experiments/Experiment-01-Node-Events
```

## Execution Commands

```bash
# Run individual programs
node custom-event-emitter.js
node dom-event-simulation.js
node event-loop-visualization.js

# Or run all three using npm scripts
npm start
npm run emitter
npm run dom
npm run loop
```

## Expected Output

### 1. `custom-event-emitter.js`
```text
=== Experiment 1.1: Custom EventEmitter ===

[FIRST VISIT] Welcome for the first time, Ranjana!
[GREET #1] Hello, Ranjana! (at ...)
[GREET #2] Hello, Aarav! (at ...)
[ERROR] User name must be a non-empty string.

[EXIT] Student Greeter App is closing.
       Reason         : All demo greetings finished
       Total greetings: 2
       Timestamp      : ...
```

### 2. `dom-event-simulation.js`
```text
=== Experiment 1.2: DOM-like Event Simulation ===

[HOVER] Mouse entered <BUTTON id="submit-btn">
[INPUT] #student-name value changed to "Priya Sharma"
[CLICK] Button #submit-btn clicked by user
[SUBMIT] Form #student-form submitted for "Priya Sharma" (defaultPrevented=true)

[INFO] Removed mouseover listener from #submit-btn. Dispatching again...
[INFO] Simulation complete.
```

### 3. `event-loop-visualization.js`
```text
01. [SYNC              ] Start of script (Call Stack)
02. [SYNC              ] End of script (Call Stack cleared next)
03. [NEXT_TICK         ] process.nextTick() #1 executed
04. [NEXT_TICK         ] process.nextTick() #2 executed
05. [PROMISE           ] Promise.then() microtask executed
06. [PROMISE           ] Promise.then() scheduled inside nextTick
07. [TIMERS            ] setTimeout(0ms) callback executed
08. [NEXT_TICK         ] process.nextTick scheduled inside setTimeout
09. [CHECK             ] setImmediate callback executed
10. [IO_POLL           ] fs.readFile callback completed
11. [IO -> NEXT_TICK   ] process.nextTick inside I/O (runs immediately after I/O callback)
12. [IO -> CHECK       ] setImmediate inside I/O (always runs BEFORE setTimeout here)
13. [IO -> TIMERS      ] setTimeout(0ms) inside I/O (runs in next loop tick)
```

*(Note: At the top level outside I/O, the relative order of `setTimeout(0)` and `setImmediate` is non-deterministic, whereas inside an I/O callback `setImmediate` always fires before `setTimeout(0)`.)*

## Explanation of Implementation

- **`custom-event-emitter.js`**: Extends Node.js `EventEmitter` with `GreeterEmitter`. Demonstrates `once()` for first-visit greetings, `on()` for repeated greetings, `exit` metadata reporting, and an `error` listener to avoid uncaught exceptions.
- **`dom-event-simulation.js`**: Defines `DOMEvent` and `VirtualElement` classes that mirror browser DOM event APIs (`addEventListener`, `removeEventListener`, `dispatchEvent`, `preventDefault`) using Node's `EventEmitter`.
- **`event-loop-visualization.js`**: Uses numbered logs across the synchronous stack, `process.nextTick`, Promise microtasks, timers (`setTimeout`), check (`setImmediate`), and I/O poll (`fs.readFile`) phases.

## Important Concepts Learned

- Observer / publish-subscribe pattern in Node.js via `EventEmitter`
- Difference between `on()` and `once()`, and why registering an `'error'` listener matters
- Mapping browser-style event APIs onto server-side Node.js primitives
- Event loop phase ordering: Call Stack → `nextTick` → Promises → Timers → I/O Poll → Check (`setImmediate`)

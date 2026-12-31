/**
 * Experiment 1.2: DOM-like Event Handling Simulation in Node.js
 * Models browser DOM EventTarget API (addEventListener, removeEventListener, dispatchEvent)
 * on top of Node.js EventEmitter.
 */

const EventEmitter = require('events');

class DOMEvent {
  constructor(type, detail = {}) {
    this.type = type;
    this.detail = detail;
    this.timestamp = Date.now();
    this.defaultPrevented = false;
  }

  preventDefault() {
    this.defaultPrevented = true;
  }
}

class VirtualElement extends EventEmitter {
  constructor(tagName, id) {
    super();
    this.tagName = tagName.toUpperCase();
    this.id = id;
    this.value = '';
  }

  addEventListener(type, listener) {
    this.on(type, listener);
  }

  removeEventListener(type, listener) {
    this.off(type, listener);
  }

  dispatchEvent(event) {
    event.target = this;
    this.emit(event.type, event);
    return !event.defaultPrevented;
  }
}

console.log('=== Experiment 1.2: DOM-like Event Simulation ===\n');

const nameInput = new VirtualElement('input', 'student-name');
const submitButton = new VirtualElement('button', 'submit-btn');
const registrationForm = new VirtualElement('form', 'student-form');

// Handler registered with a reference so it can be removed later
function onHover(event) {
  console.log(`[HOVER] Mouse entered <${event.target.tagName} id="${event.target.id}">`);
}

// Register DOM-style event listeners
nameInput.addEventListener('input', (event) => {
  event.target.value = event.detail.value;
  console.log(`[INPUT] #${event.target.id} value changed to "${event.target.value}"`);
});

submitButton.addEventListener('mouseover', onHover);

submitButton.addEventListener('click', (event) => {
  console.log(`[CLICK] Button #${event.target.id} clicked by user`);
  registrationForm.dispatchEvent(
    new DOMEvent('submit', { studentName: nameInput.value })
  );
});

registrationForm.addEventListener('submit', (event) => {
  event.preventDefault(); // Simulate preventing browser page reload
  console.log(
    `[SUBMIT] Form #${event.target.id} submitted for "${event.detail.studentName}" (defaultPrevented=${event.defaultPrevented})`
  );
});

// Simulate user interactions in sequence
submitButton.dispatchEvent(new DOMEvent('mouseover'));
nameInput.dispatchEvent(new DOMEvent('input', { value: 'Priya Sharma' }));
submitButton.dispatchEvent(new DOMEvent('click'));

// Remove hover listener and dispatch again to verify detachment
submitButton.removeEventListener('mouseover', onHover);
console.log('\n[INFO] Removed mouseover listener from #submit-btn. Dispatching again...');
submitButton.dispatchEvent(new DOMEvent('mouseover'));
console.log('[INFO] Simulation complete.');

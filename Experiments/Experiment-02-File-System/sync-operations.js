/**
 * Experiment 2.1: Synchronous File System CRUD Operations
 * Demonstrates blocking fs methods: writeFileSync, readFileSync,
 * appendFileSync, statSync, renameSync, and unlinkSync.
 */

const fs = require('fs');
const path = require('path');

function runSyncDemo() {
  const initialFile = path.join(__dirname, 'demo-sync.txt');
  const renamedFile = path.join(__dirname, 'demo-sync-renamed.txt');

  console.log('=== Synchronous CRUD Operations (fs.*Sync) ===\n');

  try {
    // 1. CREATE
    fs.writeFileSync(
      initialFile,
      'Line 1: File created synchronously.\n',
      'utf8'
    );
    console.log('[CREATE]  Created:', path.basename(initialFile));

    // 2. READ
    const createdContent = fs.readFileSync(initialFile, 'utf8');
    console.log('[READ]    Content:\n' + createdContent.trim());

    // 3. UPDATE / APPEND
    fs.appendFileSync(
      initialFile,
      'Line 2: Content appended synchronously.\n',
      'utf8'
    );
    const updatedContent = fs.readFileSync(initialFile, 'utf8');
    console.log('[UPDATE]  After append:\n' + updatedContent.trim());

    // 4. RENAME
    fs.renameSync(initialFile, renamedFile);
    const stats = fs.statSync(renamedFile);
    console.log(
      `[RENAME]  Renamed to ${path.basename(renamedFile)} (${stats.size} bytes)`
    );

    // 5. DELETE
    fs.unlinkSync(renamedFile);
    console.log('[DELETE]  Deleted:', path.basename(renamedFile));
  } catch (err) {
    console.error('[SYNC ERROR]', err.message);
  }
}

if (require.main === module) {
  runSyncDemo();
}

module.exports = { runSyncDemo };

/**
 * Experiment 2: File System CRUD Operations (Async + Sync)
 * Demonstrates creating, reading, updating/appending, renaming,
 * inspecting, and deleting files using the Node.js fs module.
 */

const fs = require('fs/promises');
const path = require('path');
const { runSyncDemo } = require('./sync-operations');

const SAMPLE_FILE = path.join(__dirname, 'sample.txt');
const TEMP_FILE = path.join(__dirname, 'temp-notes.txt');
const RENAMED_FILE = path.join(__dirname, 'temp-notes-renamed.txt');

async function readExistingSample() {
  console.log('=== Reading Existing sample.txt ===\n');
  const content = await fs.readFile(SAMPLE_FILE, 'utf8');
  const stats = await fs.stat(SAMPLE_FILE);
  console.log(`[INFO] File: ${path.basename(SAMPLE_FILE)} | Size: ${stats.size} bytes`);
  console.log(content.trim());
  console.log();
}

async function runAsyncCrudDemo() {
  console.log('=== Asynchronous CRUD Operations (fs/promises) ===\n');

  // 1. CREATE
  await fs.writeFile(
    TEMP_FILE,
    'Student: Ranjana Jaiswal\nCourse: B.Tech Semester III - FSD Workshop-I\n',
    'utf8'
  );
  console.log('[CREATE]  Created:', path.basename(TEMP_FILE));

  // 2. READ
  const initialData = await fs.readFile(TEMP_FILE, 'utf8');
  console.log('[READ]    Initial content:\n' + initialData.trim());

  // 3. UPDATE / APPEND
  await fs.appendFile(
    TEMP_FILE,
    'Status: Async append operation completed successfully.\n',
    'utf8'
  );
  const updatedData = await fs.readFile(TEMP_FILE, 'utf8');
  console.log('[UPDATE]  Updated content:\n' + updatedData.trim());

  // 4. RENAME
  await fs.rename(TEMP_FILE, RENAMED_FILE);
  console.log(
    `[RENAME]  Renamed ${path.basename(TEMP_FILE)} -> ${path.basename(RENAMED_FILE)}`
  );

  // Verify renamed file metadata
  const stats = await fs.stat(RENAMED_FILE);
  console.log(`[STAT]    Renamed file size: ${stats.size} bytes`);

  // 5. LIST DIRECTORY
  const entries = await fs.readdir(__dirname);
  console.log('[READDIR] Files in folder:', entries.join(', '));

  // 6. DELETE
  await fs.unlink(RENAMED_FILE);
  console.log('[DELETE]  Deleted:', path.basename(RENAMED_FILE));
  console.log();
}

async function main() {
  try {
    await readExistingSample();
    await runAsyncCrudDemo();
    runSyncDemo();
    console.log('\nAll file system operations completed without errors.');
  } catch (err) {
    console.error('[FS ERROR]', err.message);
    process.exitCode = 1;
  }
}

main();

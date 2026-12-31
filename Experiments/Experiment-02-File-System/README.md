# Experiment 02: File System Operations (`fs` Module)

## Aim

Perform full CRUD operations on files using the Node.js `fs` module:
- Create files
- Read files
- Update / append file contents
- Rename files
- Delete files
- Compare **asynchronous** (`fs/promises`) and **synchronous** (`fs.*Sync`) approaches

## Technologies Used

- Node.js (v18+ recommended; verified on v24.13.1)
- Built-in `fs`, `fs/promises`, and `path` modules

## Folder Structure

```text
Experiment-02-File-System/
├── index.js
├── sync-operations.js
├── sample.txt
├── package.json
└── README.md
```

## Installation Instructions

No external dependencies are required.

```bash
cd Experiments/Experiment-02-File-System
```

## Execution Commands

```bash
# Run both asynchronous and synchronous demos
npm start
# or: node index.js

# Run only the synchronous CRUD demo
npm run sync
# or: node sync-operations.js
```

## Expected Output

```text
=== Reading Existing sample.txt ===
[INFO] File: sample.txt | Size: 205 bytes
...

=== Asynchronous CRUD Operations (fs/promises) ===
[CREATE]  Created: temp-notes.txt
[READ]    Initial content: ...
[UPDATE]  Updated content: ...
[RENAME]  Renamed temp-notes.txt -> temp-notes-renamed.txt
[STAT]    Renamed file size: 125 bytes
[READDIR] Files in folder: index.js, package.json, sample.txt, sync-operations.js, temp-notes-renamed.txt
[DELETE]  Deleted: temp-notes-renamed.txt

=== Synchronous CRUD Operations (fs.*Sync) ===
[CREATE]  Created: demo-sync.txt
[READ]    Content: ...
[UPDATE]  After append: ...
[RENAME]  Renamed to demo-sync-renamed.txt (76 bytes)
[DELETE]  Deleted: demo-sync-renamed.txt

All file system operations completed without errors.
```

## Explanation of Implementation

- **`sample.txt`**: Static sample text file preserved untouched across runs.
- **`index.js`**: Reads `sample.txt`, executes async CRUD using `fs/promises` with `async/await` (`writeFile`, `readFile`, `appendFile`, `rename`, `stat`, `readdir`, `unlink`), then invokes the synchronous demo.
- **`sync-operations.js`**: Demonstrates blocking equivalents (`writeFileSync`, `readFileSync`, `appendFileSync`, `statSync`, `renameSync`, `unlinkSync`) wrapped in `try/catch`.

## Important Concepts Learned

- Difference between blocking synchronous I/O and non-blocking asynchronous I/O in Node.js
- Using `path.join(__dirname, ...)` for cross-platform safe file paths
- Proper error handling with `try/catch` for both `async/await` and sync calls
- Inspecting metadata with `fs.stat` and directory contents with `fs.readdir`

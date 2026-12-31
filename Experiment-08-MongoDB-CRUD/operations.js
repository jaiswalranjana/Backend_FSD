/**
 * Experiment 8: MongoDB CRUD Operations on studentDB.students
 * 1. Insert 5 student records
 * 2. Find all students older than 20 ($gt)
 * 3. Update a student's age using $set
 * 4. Delete one student
 * 5. Display final records
 */

require('dotenv').config();
const { MongoClient } = require('mongodb');
const { sampleStudents } = require('./sample-students');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'studentDB';
const COLLECTION_NAME = process.env.COLLECTION_NAME || 'students';

function printStudents(label, docs) {
  console.log(`\n${label} (${docs.length}):`);
  console.table(
    docs.map(({ name, rollNumber, age, branch, email }) => ({
      name,
      rollNumber,
      age,
      branch,
      email,
    }))
  );
}

async function runCrudOperations() {
  const client = new MongoClient(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
  });

  try {
    console.log('=== Experiment 8: MongoDB CRUD Operations ===\n');
    await client.connect();
    const collection = client.db(DB_NAME).collection(COLLECTION_NAME);

    // Clean only this experiment's demo records so the script is safely repeatable
    const demoEmails = sampleStudents.map((s) => s.email);
    await collection.deleteMany({ email: { $in: demoEmails } });

    // 1. CREATE — Insert 5 student records
    const insertResult = await collection.insertMany(sampleStudents);
    console.log(`[CREATE] Inserted ${insertResult.insertedCount} student records.`);

    const allInserted = await collection.find({ email: { $in: demoEmails } }).toArray();
    printStudents('All Inserted Students', allInserted);

    // 2. READ — Find all students older than 20
    const olderThan20 = await collection
      .find({ email: { $in: demoEmails }, age: { $gt: 20 } })
      .sort({ age: 1 })
      .toArray();
    printStudents('READ: Students Older Than 20 (age > 20)', olderThan20);

    // 3. UPDATE — Update a student's age using $set
    const targetEmail = 'ranjana.exp08@example.edu';
    const updateResult = await collection.updateOne(
      { email: targetEmail },
      { $set: { age: 21 } }
    );
    console.log(
      `\n[UPDATE] Matched: ${updateResult.matchedCount}, Modified: ${updateResult.modifiedCount} (${targetEmail} age -> 21 using $set)`
    );

    const updatedDoc = await collection.findOne({ email: targetEmail });
    console.log(`[VERIFY] Updated student: ${updatedDoc.name}, new age = ${updatedDoc.age}`);

    // 4. DELETE — Delete one student
    const deleteEmail = 'meera.exp08@example.edu';
    const deleteResult = await collection.deleteOne({ email: deleteEmail });
    console.log(`\n[DELETE] Deleted count: ${deleteResult.deletedCount} (${deleteEmail})`);

    // 5. FINAL READ
    const remaining = await collection
      .find({ email: { $in: demoEmails } })
      .sort({ rollNumber: 1 })
      .toArray();
    printStudents('Final Students in studentDB.students', remaining);

    console.log('All Experiment 8 MongoDB CRUD operations completed successfully!');
  } catch (err) {
    console.error('[CRUD ERROR]', err.message);
    process.exitCode = 1;
  } finally {
    await client.close();
    console.log('[CLOSE] MongoDB connection closed.');
  }
}

runCrudOperations();

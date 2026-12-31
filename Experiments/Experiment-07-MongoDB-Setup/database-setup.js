/**
 * Experiment 7: MongoDB Setup
 * Connects to local MongoDB (or Atlas via MONGODB_URI),
 * creates database "studentDB" and collection "students" with
 * basic JSON schema validation and a unique index on "email".
 */

const { MongoClient } = require('mongodb');
const { MONGODB_URI, DB_NAME, COLLECTION_NAME } = require('./config');

async function setupDatabase() {
  const client = new MongoClient(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
  });

  try {
    console.log('=== Experiment 7: MongoDB Database Setup ===\n');
    await client.connect();

    // Verify server responsiveness
    const pingResult = await client.db('admin').command({ ping: 1 });
    console.log('[CONNECT] Connected to MongoDB successfully. Ping:', pingResult);

    const db = client.db(DB_NAME);

    // Check if the collection already exists
    const existing = await db.listCollections({ name: COLLECTION_NAME }).toArray();

    if (existing.length === 0) {
      await db.createCollection(COLLECTION_NAME, {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: ['name', 'age', 'branch', 'email'],
            properties: {
              name: { bsonType: 'string', description: 'Student full name (required)' },
              age: { bsonType: 'int', minimum: 15, maximum: 100, description: 'Age between 15 and 100' },
              branch: { bsonType: 'string', description: 'Academic branch e.g. CSE' },
              email: { bsonType: 'string', description: 'Unique student email address' },
              rollNumber: { bsonType: 'string', description: 'Optional roll number' },
            },
          },
        },
        validationLevel: 'moderate',
      });
      console.log(`[CREATE]  Created collection "${DB_NAME}.${COLLECTION_NAME}" with JSON schema validator.`);
    } else {
      console.log(`[INFO]    Collection "${DB_NAME}.${COLLECTION_NAME}" already exists.`);
    }

    const collection = db.collection(COLLECTION_NAME);

    // Ensure unique index on email for data integrity
    const indexName = await collection.createIndex({ email: 1 }, { unique: true });
    console.log(`[INDEX]   Ensured unique index "${indexName}" on "${COLLECTION_NAME}.email".`);

    // Display collection summary and available databases
    const collections = await db.listCollections().toArray();
    console.log(`[CHECK]   Collections in "${DB_NAME}":`, collections.map((c) => c.name).join(', '));

    const { databases } = await client.db().admin().listDatabases();
    console.log('[CHECK]   Databases on server:', databases.map((d) => d.name).join(', '));

    const count = await collection.countDocuments();
    console.log(`[CHECK]   Current document count in "${DB_NAME}.${COLLECTION_NAME}": ${count}`);
    console.log('\nMongoDB setup completed successfully!');
  } catch (err) {
    console.error('[MONGODB ERROR]', err.message);
    process.exitCode = 1;
  } finally {
    await client.close();
    console.log('[CLOSE]   MongoDB connection closed.');
  }
}

setupDatabase();

/**
 * Seeds sample students into smsDB.students safely (upserts by rollNumber).
 */

require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('./config/db');
const { Student } = require('./models/Student');

const SEED_STUDENTS = [
  {
    name: 'Ranjana Jaiswal',
    rollNumber: '25CS101',
    email: 'ranjana.jaiswal@campus.edu',
    age: 20,
    branch: 'CSE',
    semester: 3,
    phone: '9876543210',
  },
  {
    name: 'Aarav Verma',
    rollNumber: '25IT102',
    email: 'aarav.verma@campus.edu',
    age: 21,
    branch: 'IT',
    semester: 3,
    phone: '9876543211',
  },
  {
    name: 'Meera Nair',
    rollNumber: '25EC103',
    email: 'meera.nair@campus.edu',
    age: 19,
    branch: 'ECE',
    semester: 3,
    phone: '9876543212',
  },
  {
    name: 'Kabir Sen',
    rollNumber: '25AI104',
    email: 'kabir.sen@campus.edu',
    age: 22,
    branch: 'AIML',
    semester: 5,
    phone: '9876543213',
  },
  {
    name: 'Ishita Das',
    rollNumber: '25CS105',
    email: 'ishita.das@campus.edu',
    age: 20,
    branch: 'CSE',
    semester: 3,
    phone: '9876543214',
  },
];

async function seed() {
  try {
    await connectDB();
    for (const student of SEED_STUDENTS) {
      await Student.updateOne(
        { rollNumber: student.rollNumber },
        { $setOnInsert: student },
        { upsert: true }
      );
    }
    const total = await Student.countDocuments();
    console.log(`[SEED] Completed. Total students in database: ${total}`);
  } catch (err) {
    console.error('[SEED ERROR]', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seed();

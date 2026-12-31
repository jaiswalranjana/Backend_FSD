const mongoose = require('mongoose');

const BRANCHES = ['CSE', 'IT', 'ECE', 'EE', 'ME', 'CE', 'AIML', 'DS'];

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required.'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters.'],
      maxlength: [80, 'Name cannot exceed 80 characters.'],
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required.'],
      unique: true,
      trim: true,
      uppercase: true,
      maxlength: [20, 'Roll number cannot exceed 20 characters.'],
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address.'],
    },
    age: {
      type: Number,
      required: [true, 'Age is required.'],
      min: [15, 'Age must be at least 15.'],
      max: [100, 'Age cannot exceed 100.'],
    },
    branch: {
      type: String,
      required: [true, 'Branch is required.'],
      trim: true,
      uppercase: true,
      enum: {
        values: BRANCHES,
        message: `Branch must be one of: ${BRANCHES.join(', ')}.`,
      },
    },
    semester: {
      type: Number,
      required: [true, 'Semester is required.'],
      min: [1, 'Semester must be between 1 and 8.'],
      max: [8, 'Semester must be between 1 and 8.'],
      default: 3,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: [20, 'Phone cannot exceed 20 characters.'],
      default: '',
    },
  },
  {
    timestamps: true,
    collection: 'students',
  }
);

const Student = mongoose.model('SmsStudent', studentSchema);

module.exports = { Student, BRANCHES };

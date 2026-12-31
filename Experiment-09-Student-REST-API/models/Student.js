/**
 * Mongoose Student model for Experiment 9 Student REST API.
 */

const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required.'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long.'],
      maxlength: [80, 'Name cannot exceed 80 characters.'],
    },
    rollNumber: {
      type: String,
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
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address.'],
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
    },
    semester: {
      type: Number,
      default: 3,
      min: [1, 'Semester must be between 1 and 8.'],
      max: [8, 'Semester must be between 1 and 8.'],
    },
  },
  {
    timestamps: true,
    collection: 'students',
  }
);

module.exports = mongoose.model('Student', studentSchema);

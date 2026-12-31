/**
 * Express Router for /students CRUD endpoints.
 *   POST   /students     -> Add a new student
 *   GET    /students     -> Retrieve all students (supports ?branch= and ?minAge=)
 *   GET    /students/:id -> Retrieve a single student by ID
 *   PUT    /students/:id -> Update a student by ID
 *   DELETE /students/:id -> Delete a student by ID
 */

const express = require('express');
const Student = require('../models/Student');

const router = express.Router();

// POST /students — Create a new student
router.post('/', async (req, res, next) => {
  try {
    const { name, rollNumber, email, age, branch, semester } = req.body;
    const student = await Student.create({
      name,
      rollNumber,
      email,
      age,
      branch,
      semester,
    });
    res.status(201).json({
      success: true,
      message: 'Student added successfully.',
      data: student,
    });
  } catch (err) {
    next(err);
  }
});

// GET /students — Retrieve all students (with optional filters)
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.branch) {
      filter.branch = req.query.branch.trim().toUpperCase();
    }
    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) {
        return res.status(400).json({
          success: false,
          error: 'Validation Error',
          message: 'Query parameter "minAge" must be a number.',
        });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (err) {
    next(err);
  }
});

// GET /students/:id — Retrieve one student
router.get('/:id', async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Student not found.',
      });
    }
    res.status(200).json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
});

// PUT /students/:id — Update a student by ID
router.put('/:id', async (req, res, next) => {
  try {
    const allowedFields = ['name', 'rollNumber', 'email', 'age', 'branch', 'semester'];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Provide at least one valid field to update.',
      });
    }

    const student = await Student.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Student not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Student updated successfully.',
      data: student,
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /students/:id — Delete a student by ID
router.delete('/:id', async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Student not found.',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Student deleted successfully.',
      data: student,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

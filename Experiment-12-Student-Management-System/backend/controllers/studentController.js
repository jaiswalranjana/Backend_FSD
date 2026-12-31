const { Student, BRANCHES } = require('../models/Student');

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// GET /api/students
async function getStudents(req, res, next) {
  try {
    const { search = '', branch = '', sort = 'newest' } = req.query;
    const filter = {};

    if (branch && branch !== 'ALL') {
      filter.branch = branch.trim().toUpperCase();
    }

    if (search.trim()) {
      const pattern = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ name: pattern }, { rollNumber: pattern }, { email: pattern }];
    }

    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      name_asc: { name: 1 },
      name_desc: { name: -1 },
      age_asc: { age: 1 },
      age_desc: { age: -1 },
    };

    const students = await Student.find(filter).sort(sortMap[sort] || sortMap.newest);
    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/students/stats
async function getStudentStats(_req, res, next) {
  try {
    const [summary] = await Student.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          averageAge: { $avg: '$age' },
          branches: { $addToSet: '$branch' },
          maxSemester: { $max: '$semester' },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        total: summary ? summary.total : 0,
        averageAge: summary ? Number(summary.averageAge.toFixed(1)) : 0,
        branchCount: summary ? summary.branches.length : 0,
        maxSemester: summary ? summary.maxSemester : 0,
        supportedBranches: BRANCHES,
      },
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/students/:id
async function getStudentById(req, res, next) {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Student record not found.',
      });
    }
    res.status(200).json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
}

// POST /api/students
async function createStudent(req, res, next) {
  try {
    const { name, rollNumber, email, age, branch, semester, phone } = req.body;
    const student = await Student.create({
      name,
      rollNumber,
      email,
      age: Number(age),
      branch,
      semester: semester !== undefined ? Number(semester) : 3,
      phone,
    });

    res.status(201).json({
      success: true,
      message: 'Student created successfully.',
      data: student,
    });
  } catch (err) {
    next(err);
  }
}

// PUT /api/students/:id
async function updateStudent(req, res, next) {
  try {
    const allowedFields = ['name', 'rollNumber', 'email', 'age', 'branch', 'semester', 'phone'];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] =
          field === 'age' || field === 'semester' ? Number(req.body[field]) : req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Provide at least one field to update.',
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
        message: 'Student record not found.',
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
}

// DELETE /api/students/:id
async function deleteStudent(req, res, next) {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Student record not found.',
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
}

module.exports = {
  getStudents,
  getStudentStats,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};

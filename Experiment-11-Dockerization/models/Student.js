const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    age: { type: Number, required: true, min: 15, max: 100 },
    branch: { type: String, required: true, uppercase: true, trim: true },
  },
  { timestamps: true, collection: 'students' }
);

module.exports = mongoose.model('DockerStudent', studentSchema);

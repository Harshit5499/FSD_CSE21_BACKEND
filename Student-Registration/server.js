const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Student Schema & Model
const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    rollNo: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    dept: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Student = mongoose.model('Student', studentSchema);

// Save student registration data
app.post('/register', async (req, res) => {
  try {
    const { name, rollNo, email, dept } = req.body;

    if (!name || !rollNo || !email || !dept) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const student = new Student({ name, rollNo, email, dept });
    await student.save();

    res.status(201).json({
      message: 'Student registered successfully!',
      student,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save student.', error: error.message });
  }
});

// Get all registered students (optional helper route)
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch students.', error: error.message });
  }
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exitCode = 1;
  }
}

startServer();

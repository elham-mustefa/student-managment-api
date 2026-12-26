const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory students data
let students = [
  { id: 1, name: "Selamawit Kebede", department: "Software Engineering", year: 2 },
  { id: 2, name: "Dawit Bekele", department: "Computer Science", year: 3 }
];

let nextId = 3;

// Health / Home route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Student Management REST API is running" });
});

// READ all students
app.get("/api/students", (req, res) => {
  res.status(200).json({
    count: students.length,
    data: students
  });
});

// READ single student by ID
app.get("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ error: `Student with id ${id} not found` });
  }

  res.status(200).json({ data: student });
});

// CREATE new student
app.post("/api/students", (req, res) => {
  const { name, department, year } = req.body;

  if (!name || !department || year === undefined) {
    return res.status(400).json({
      error: "name, department, and year are required"
    });
  }

  const newStudent = {
    id: nextId++,
    name: String(name).trim(),
    department: String(department).trim(),
    year: Number(year)
  };

  students.push(newStudent);
  res.status(201).json({
    message: "Student created successfully",
    data: newStudent
  });
});

// UPDATE student by ID
app.put("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Student with id ${id} not found` });
  }

  const { name, department, year } = req.body;
  const current = students[index];

  const updatedStudent = {
    ...current,
    name: name !== undefined ? String(name).trim() : current.name,
    department: department !== undefined ? String(department).trim() : current.department,
    year: year !== undefined ? Number(year) : current.year
  };

  students[index] = updatedStudent;
  res.status(200).json({
    message: "Student updated successfully",
    data: updatedStudent
  });
});

// DELETE student by ID
app.delete("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Student with id ${id} not found` });
  }
  const deleted = students.splice(index, 1)[0];
  res.status(200).json({
    message: "Student deleted successfully",
    data: deleted
  });
});
// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

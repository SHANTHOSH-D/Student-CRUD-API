const students = require('../data/students');

let nextId = students.length ? Math.max(...students.map(s => s.id)) + 1 : 1;

exports.getStudents = (req, res) => {
  res.json(students);
};

exports.getStudentById = (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(s => s.id === id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json(student);
};

exports.addStudent = (req, res) => {
  const { name, age, course } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });
  const student = { id: nextId++, name, age, course };
  students.push(student);
  res.status(201).json(student);
};

exports.updateStudent = (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(s => s.id === id);
  if (!student) return res.status(404).json({ error: 'Student not found' });

  const { name, age, course } = req.body;
  if (name !== undefined) student.name = name;
  if (age !== undefined) student.age = age;
  if (course !== undefined) student.course = course;

  res.json(student);
};

exports.deleteStudent = (req, res) => {
  const id = Number(req.params.id);
  const idx = students.findIndex(s => s.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Student not found' });
  const removed = students.splice(idx, 1);
  res.json({ deleted: removed[0] });
};

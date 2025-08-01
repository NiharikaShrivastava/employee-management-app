const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const Department = require('../models/Department');

// List all employees
router.get('/', async (req, res) => {
  const employees = await Employee.find().populate('department');
  res.render('employees/index', { employees });
});

// New employee form
router.get('/new', async (req, res) => {
  const departments = await Department.find();
  res.render('employees/new', { departments });
});

// Create employee
router.post('/', async (req, res) => {
  const { name, surname, department } = req.body;
  await Employee.create({ name, surname, department });
  res.redirect('/employees');
});

// Edit employee
router.get('/:id/edit', async (req, res) => {
  const employee = await Employee.findById(req.params.id);
  const departments = await Department.find();
  res.render('employees/edit', { employee, departments });
});

// Update employee
router.put('/:id', async (req, res) => {
  const { name, surname, department } = req.body;
  await Employee.findByIdAndUpdate(req.params.id, { name, surname, department });
  res.redirect('/employees');
});

// Delete employee
router.delete('/:id', async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.redirect('/employees');
});

module.exports = router;

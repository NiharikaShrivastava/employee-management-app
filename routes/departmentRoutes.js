const express = require('express');
const router = express.Router();
const Department = require('../models/Department');

// List departments
router.get('/', async (req, res) => {
  const departments = await Department.find();
  res.render('departments/index', { departments });
});

// New department form
router.get('/new', (req, res) => {
  res.render('departments/new');
});

// Create department
router.post('/', async (req, res) => {
  const { name } = req.body;
  await Department.create({ name });
  res.redirect('/departments');
});

module.exports = router;

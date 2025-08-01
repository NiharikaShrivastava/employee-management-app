const mongoose = require('mongoose');
const Department = require('./models/Department');
const Employee = require('./models/Employee');

mongoose.connect('mongodb://localhost:27017/employeeDB');

const departments = [
  'General Dentistry',
  'Pediatric Dentistry',
  'Restorative Dentistry',
  'Surgery',
  'Orthodontics'
];

const employees = [
  { name: 'Lisa', surname: 'Harris', departments: ['Restorative Dentistry', 'Orthodontics'] },
  { name: 'Alfred', surname: 'Christensen', departments: ['General Dentistry'] },
  { name: 'John', surname: 'Dudley', departments: ['General Dentistry'] },
  { name: 'Danny', surname: 'Perez', departments: ['Restorative Dentistry'] },
  { name: 'Sarah', surname: 'Alvarez', departments: ['Pediatric Dentistry'] },
  { name: 'Constance', surname: 'Smith', departments: ['Surgery'] },
  { name: 'Travis', surname: 'Combs', departments: [] },
  { name: 'Francisco', surname: 'Willard', departments: ['Pediatric Dentistry'] },
  { name: 'Janet', surname: 'Doe', departments: ['General Dentistry'] },
  { name: 'Leslie', surname: 'Roche', departments: ['Orthodontics'] },
];

async function seedDB() {
  await Department.deleteMany({});
  await Employee.deleteMany({});

  const deptDocs = {};
  for (const dept of departments) {
    const doc = await Department.create({ name: dept });
    deptDocs[dept] = doc._id;
  }

  for (const emp of employees) {
    for (const dept of emp.departments) {
      await Employee.create({
        name: emp.name,
        surname: emp.surname,
        department: deptDocs[dept]
      });
    }
  }

  mongoose.connection.close();
}

seedDB();

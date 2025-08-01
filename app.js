const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path'); // ✅ Add this line
const app = express();

// Routes
const employeeRoutes = require('./routes/employeeRoutes');
const departmentRoutes = require('./routes/departmentRoutes');

// Connect to MongoDB
// mongoose.connect('mongodb+srv://niharikashrivastava596:2005@cluster0.shig5n1.mongodb.net/Business?retryWrites=true&w=majority&appName=Cluster0')
//   .then(() => console.log("Connected to MongoDB Atlas"))
//   .catch(err => console.error("MongoDB connection error:", err));

require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch(err => console.error("MongoDB connection error:", err));

console.log("Connecting to:", process.env.MONGO_URI);

// ✅ Serve static files like CSS, JS, images from /public
app.use(express.static(path.join(__dirname, 'public')));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.set('view engine', 'ejs');

// Use Routes
app.use('/employees', employeeRoutes);
app.use('/departments', departmentRoutes);

// Home Route
app.get('/', (req, res) => {
  res.redirect('/employees');
});

// Start Server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Minimal in-memory student data
const students = [
  { name: 'Aman', marks: 80 },
  { name: 'Riya', marks: 45 },
  { name: 'John', marks: 60 }
];

// Serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint returning student list
app.get('/students', (req, res) => {
  res.json(students);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

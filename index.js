const express = require('express');
const app = express();

app.listen(5000, () => {
  console.log('Server is running on port 5000');
});

// Students array
const students = [
  {
    firstName: "Samuel",
    lastName: "Ogbonna",
    email: "samuel.ogbonna@example.com",
    phone: "08070001111",
    age: 21
  },
  {
    firstName: "Aisha",
    lastName: "Balogun",
    email: "aisha.balogun@example.com",
    phone: "08070002222",
    age: 19
  },
  {
    firstName: "Emeka",
    lastName: "Okeke",
    email: "emeka.okeke@example.com",
    phone: "08070003333",
    age: 22
  },
  {
    firstName: "Fatima",
    lastName: "Abdullahi",
    email: "fatima.abdullahi@example.com",
    phone: "08070004444",
    age: 20
  },
  {
    firstName: "John",
    lastName: "Mark",
    email: "john.mark@example.com",
    phone: "08070005555",
    age: 23
  }
];

// Endpoint to get all students
app.get('/students', (req, res) => {
  res.json(students);
});

// Endpoint to get a student by index
app.get('/students/:id', (req, res) => {
  const id = req.params.id;
  res.json(students[id]);
});

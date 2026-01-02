const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// --- Middleware ---
app.use(cors());
app.use(bodyParser.json());

// --- 1. DATA STORAGE ---
let students = [
    { id: 1, name: "syam babu", dept: "ECE", age: 21 },
    { id: 2, name: "Vijay", dept: "CSE", age: 22 },
    { id: 3, name: "Suriya", dept: "Mechanical", age: 23 },
    { id: 4, name: "Rajesh", dept: "ECE", age: 20 }
];

// --- 2. READ (GET Request) ---
app.get('/students', (req, res) => {
    res.json(students);
});

// --- 3. CREATE (POST Request) ---
app.post('/students', (req, res) => {
    const newStudent = req.body;

    if (!newStudent.name || !newStudent.dept) {
        return res.status(400).json({ msg: "Please include name and department" });
    }

    // Assigning ID based on the last element's ID to avoid duplicates
    const nextId = students.length > 0 ? students[students.length - 1].id + 1 : 1;
    
    const studentToAdd = {
        id: nextId,
        name: newStudent.name,
        dept: newStudent.dept,
        age: newStudent.age || "N/A"
    };

    students.push(studentToAdd);
    res.status(201).json(studentToAdd); // Best practice: return the created object
});

// --- 4. UPDATE (PUT Request) ---
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updatedData = req.body;

    const index = students.findIndex(student => student.id === id);

    if (index !== -1) {
        students[index] = { ...students[index], ...updatedData };
        res.json(students[index]); 
    } else {
        res.status(404).json({ message: "Student not found!" });
    }
});

// --- 5. DELETE (Recommended) ---
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    students = students.filter(student => student.id !== id);
    res.json({ message: `Student with ID ${id} deleted`, updatedList: students });
});

// --- 6. START SERVER ---
// FIXED: Added the backticks (`) for the template literal
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
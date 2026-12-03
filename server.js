const express = require('express');

const app = express();
const PORT = 3001;

// Configure EJS
app.set('view engine', 'ejs');

// Middleware
app.use(express.urlencoded({ extended: true }));

// Display registration form
app.get('/', (req, res) => {
    res.render('index', { error: null });
});

// Server-side validation
app.post('/submit', (req, res) => {

    const {
        name,
        email,
        phone,
        age,
        gender,
        course,
        college
    } = req.body;

    let errors = [];

    // Name validation
    if (!name || !/^[a-zA-Z ]{3,}$/.test(name.trim())) {
        errors.push('Please enter a valid name.');
    }

    // Email validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        errors.push('Please enter a valid email.');
    }

    // Phone validation
    if (!phone || !/^[0-9]{10}$/.test(phone)) {
        errors.push('Phone number must contain 10 digits.');
    }

    // Age validation
    const studentAge = Number(age);

    if (!age || !Number.isInteger(studentAge) ||
        studentAge < 16 || studentAge > 60) {
        errors.push('Age must be between 16 and 60.');
    }

    // Gender validation
    if (!['Male', 'Female', 'Other'].includes(gender)) {
        errors.push('Please select a valid gender.');
    }

    // Course validation
    const validCourses = [
        'Full Stack Development',
        'Artificial Intelligence',
        'Data Science',
        'Web Development',
        'Machine Learning'
    ];

    if (!validCourses.includes(course)) {
        errors.push('Please select a valid course.');
    }

    // College validation
    if (!college || college.trim().length < 3) {
        errors.push('Please enter a valid college name.');
    }

    // Display validation errors
    if (errors.length > 0) {
        return res.status(400).render('index', {
            error: errors.join(' ')
        });
    }

    // Successful validation
    res.render('success', {
        name: name.trim(),
        email: email.trim(),
        phone,
        age: studentAge,
        gender,
        course,
        college: college.trim()
    });

});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
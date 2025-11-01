const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // server HTML, CSS, JS files

//POST route to recive feedback
app.post('/feedback', (req, res) => {
    const feedback = req.body;

    // Load old feedbacks
    let data = [];
    if (fs.existsSync('feedback.Json')) {
        data = JSON.parse(fs.readFileSync('feedback.json'));
    }

    // Add new feedback
    data.push(feedback);

    // Save back to file
    fs.writeFileSync('feedback.json', JSON.stringify(data, null, 2));

    res.send('✅ Thank you for your feedback!');
});

// Start server
app.listen(3000, () => console.log('🚀 server running at http://localhost:3000'));
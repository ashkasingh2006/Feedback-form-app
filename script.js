document.getElementById('FeedbackForm').addEventListener('submit', async (e) => {
    e.preventDefault();  // stop page refresh

    const feedback ={
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value,
    };

    //send data to backend
    const response = await fetch('/Feedback', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(feedback),
    });

    const result = await response.text();
    document.getElementById('status').textContent = result;
});
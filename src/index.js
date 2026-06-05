const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(bodyParser.json());

const users = [];

app.get('/', (req, res) => {
  res.json({ message: 'Hello, World!' });
}); 

app.get('/users', (req, res) => {
    res.json(users);
}); 

app.post('/users', (req, res) => {
    const newUserId = req.body.userId;
    if (!newUserId) {
        return res.status(400).json({ error: 'userId is required' });
    }
    if(users.includes(newUserId)) {
        return res.status(400).json({ error: 'userId already exists' });
    }

    users.push(newUserId);
    res.status(201).json({ message: 'User added successfully', userId: newUserId });
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

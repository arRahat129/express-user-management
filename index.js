const express = require('express');
const app = express();

const cors = require('cors');
const port = process.env.PORT || 8000;

// middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('hello from users world!');
});

const users = [
    {id: 1, name: 'John Doe', email: 'something1@gamil.com'},
    {id: 2, name: 'Jane Doe', email: 'something2@gamil.com'},
    {id: 3, name: 'Jim Doe', email: 'something3@gamil.com'},
]

app.get('/users', (req, res) => {
    res.send(users);
});

app.post('/users', (req, res) => {
    console.log('data from the request', req.body);

    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser);

    res.send({ success: true, data: newUser, message:'Post method is working. Res' });
});

app.get('/products', (req, res) => {
    res.send("Hello from products section endpoint");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
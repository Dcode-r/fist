const express = require('express');
const app = express();

const { connectionDB } = require('./config/db');
const urlRoutes = require('./routes/urlRoutes');

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use('/', urlRoutes);

app.get('/', (req, res) => {
    res.send('Home Page');
});

// DB
connectionDB('mongodb://127.0.0.1:27017/urlShortner')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
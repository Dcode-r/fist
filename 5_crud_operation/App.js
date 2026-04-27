const express = require('express');
app.use(express.json());
const app = express();
const port = 3000;
const mongoose = require('mongoose');

app.use(express.urlencoded({ extended: true }));

// ✅ FIX 1: remove space + add DB name
mongoose.connect('mongodb://127.0.0.1:27017/mydb')
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});

// ✅ FIX 2: correct schema + timestamps outside
const userSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    email: {   // ✅ changed from Email
        type: String,
        required: true,
        unique: true
    },
    contact: {
        type: String,
        required: true
    }
}, { timestamps: true }); // ✅ correct place

const User = mongoose.model('User', userSchema);
// const User =await User.create(req.body);
// res.json(user);
app.post('/user', async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.json(user); // ✅ correct
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});
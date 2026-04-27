    const express = require('express');
    const app = express();
    const err=require('./middleware');
    app.get('/',(req,res)=>{
        res.send("Welcome to home page")
    })
    // app.use(require('./middleware'));
    app.get((req, res, next) => {
        const error = new Error("Something went wrong");
        error.statusCode = 404;
        error.status='failed';
        next(error);
    });
    app.use(err);
    const port = 3000;
    app.listen(port, () => {
        console.log("server is running on https://localhost:3000");
    });
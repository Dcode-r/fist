import express from 'express';
const app = express();
const port=3000;
app.set('view engine','ejs');
let student = {
    name:"DJ",
    age:20,
}
app.use((_req,_res,next)=>{
    console.log("middleware called");
    next();
});
app.get('',(_req,res)=>{
    res.render('home',{name:"from server", student: null});

});
app.get('/student',(_req,res)=>{
    res.render('home',{student:student});
});
app.listen(port,()=>{
    console.log("server is running on port http://localhost:3000");
});
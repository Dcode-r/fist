// const express =require('express');
// const app =express();
// app.listen(3000,()=>{
//     console.log('server s running')
// })
// app.set('views', './8_express_session/views');
// app.set('view engine','ejs');
// app.get('/login',(req,res)=>{
//     res.render('login');
// });
// app.get('/home',(req,res)=>{
// if (!req.seesion.user){
//     return res.redirect("/");
// }
// });
// app.post('/login',(req,res)=>{
//     const{udata}=req.body;
//     res.sessionn.uname=udata;

// })
const express = require('express');
const session = require('express-session');
const FileStore = require('session-file-store')(session);

const app = express();
app.set('views', './8_express_session/views');

app.use(express.urlencoded({ extended: true }));

app.use(session({
    store: new FileStore({}),
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false
}));

app.set('view engine', 'ejs');

app.get('/login', (req, res) => {
    res.render('login');
});

app.post('/login', (req, res) => {
    const { udata } = req.body;
    req.session.uname = udata;
    res.redirect('/home');
});

app.get('/home', (req, res) => {
    if (req.session.uname) {
        res.render('home', { uname: req.session.uname });
    } else {
        res.redirect('/login');
    }
});
app.get('/profile', (req, res) => {
    if (req.session.uname) {
        res.render('profile', { uname: req.session.uname });
    } else {
        res.redirect('/login');
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
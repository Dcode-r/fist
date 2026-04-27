const express = require('express');
const reqage = require('./middleware');
const app = express();
const port = 3000
const router = express.Router();  
router.use(reqage);
router.get('/about', (req, res) => {
  res.send('This is the about page');
});
app.use(router);
app.get('/', (req, res) => {
  res.send('Hello, World!');
});
app.get('/home', (req, res) => {
  res.send('Welcome to the home page');
});
// app.get('/about', reqage, (req, res) => {
//   res.send('This is the about page');
// });
app.listen(port, () => {
  console.log("Server is running on http://localhost:3000");
});

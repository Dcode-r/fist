const fs = require('fs');
const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const users = require('./user.json');
app.use(express.urlencoded({ extended: true }));
fs.writefile  ("./user.json", JSON.stringify(users), (err) => {
  return res.json({msg:"file success append"})
});
 


app.post('/api/users/easy', (req, res) => {
  return res.json({ msg: "pending" });
});
app.post('/userdata',(req, res) => {
  const data=req.body;
  console.log(data);
  return res.json({ msg: "Done" });
});
// Get all users
app.get('/users', (req, res) => {
  const html = `<ul>
    ${users.map((u) => `<li>${u.name}</li>`).join('')}
  </ul>`;
  res.send(html);
});

// Get user by ID
app.get('/users/:id', (req, res) => {
  const id = req.params.id;

  const user = users.find((u) => u.id == id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

// Home route
app.get('/', (req, res) => {
  res.send("Hello World");
});
 app.delete('api/users/:id',(req, res) => {   
  const id=Number(req.params.id);
  const users=JSON.filter((user=> user.id!==id));
  fs.writeFileSync('./users.json',JSON.stringify(filteredUSers,null,2));
  res.json({message:"USer deleted"})
});
  
app.listen(port, () => {
  console.log(`Server running at http://localhost:3000`);
});
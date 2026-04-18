const express = require("express");
const app = express();

app.use(express.json());

console.log("SERVER ACTIVE FILE IS RUNNING");

app.get("/", (req, res) => {
  res.send("My Week 2 API!");
});

app.post("/user", (req, res) => {
  console.log("POST /user hit"); // debugging line

  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).send("Missing name or email");
  }

  res.send(`Hello, ${name}!`);
});

app.get("/user/:id", (req, res) => {
  res.send(`User ${req.params.id} profile`);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
const express = require("express");

const app = express();
const port = 5000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server Running Successfully");
});
app.get("/welcome", (req, res) => {
  res.send("Welcome to Express Learning");
});

app.get("/student", (req, res) => {
  res.json({
    name: "John",

    course: "MERN Stack",

    batch: 13,
  });
});

app.get("/search", (req, res) => {
  const name = req.query.name;
  const course = req.query.course;
  res.send(`student name: ${name}, course name: ${course}`);
});

app.post("/register", (req, res) => {
  const reqBody = req.body;

  res.send(`Student Information: ${JSON.stringify(reqBody)}`);
});

app.post("/product", (req, res) => {
  const id = req.query.id;
  if (!id) {
    return { status: "fail", data: "id Not Found" };
  }

  res.json({ received_id: id });
});

app.post("/login", (req, res) => {
  const username = req.headers["username"];
  const password = req.headers["password"];

  res.json({
    received_username: username,
    received_password: password,
  });
});
app.listen(port, () => {
  console.log(`Server Running Successfully ${port}`);
});

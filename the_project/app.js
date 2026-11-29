
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("<h1>My Kubernetes project is working</h1>");
});

app.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`);
});

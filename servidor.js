const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());

const animales = [
  "Perro", "Gato","Conejo",
];

app.get("/animales", (req, res) => {
  res.json(animales);
});

app.listen(3000, () => {
  console.log("Servidor API escuchando en http://localhost:3000");
});

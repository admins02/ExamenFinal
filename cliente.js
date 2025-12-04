fetch("http://localhost:3000/animales")
  .then(res => res.json())
  .then(data => {
    console.log("Listado de animales:");
    data.forEach(a => console.log("- " + a));
  })
  .catch(err => console.error("Error:", err));

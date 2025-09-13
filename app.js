const express = require("express");
const app = express();
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));


// Esto permite a Express leer los datos que vienen en el 'body' de un formulario
app.use(express.urlencoded({ extended: true }));

const mainRoutes = require("./routes/mainRoutes");
const movieRoutes = require("./routes/movieRoutes");

app.use("/", mainRoutes);
app.use("/movies", movieRoutes);

// Middleware 404 - se ejecuta cuando no se encuentra la ruta
app.use((req, res, next) => {
  res.status(404).render('notFound', { url: req.originalUrl, title: "No Encontrado" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
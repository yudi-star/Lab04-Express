const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");

// Ruta para ver la lista y el formulario
router.get("/", movieController.listMovies);

// Ruta para guardar una nueva película
router.post("/", movieController.addMovie);

module.exports = router;
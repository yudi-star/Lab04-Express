const express = require("express");
const router = express.Router();
const mainController = require("../controllers/mainController");

router.get("/", mainController.home);
router.get("/about", mainController.about);


router.get("/contact", mainController.contact); // Muestra el formulario
router.post("/contact", mainController.saveContact); // Procesa los datos del formulario
router.get("/admin", mainController.admin); // Muestra la página de admin

module.exports = router;
// "Base de datos" en memoria para guardar los mensajes
const messages = [];

const home =  (req, res) => {
    res.render("home", { title: "Inicio" });
};

const about = (req, res) => {
    res.render("about", { title: "Acerca de" });
};


// Muestra el formulario de contacto
const contact = (req, res) => {
    res.render("contact", { title: "Contacto" });
};


// Guarda los datos del formulario
const saveContact = (req, res) => {
  const { nombre, email, mensaje } = req.body;
  messages.push({ nombre, email, mensaje });
  res.redirect('/admin'); // Envía al usuario a la página de admin
};


// Muestra los mensajes guardados
const admin  = (req, res) => {
    res.render("admin", { title: "Admin", messages: messages });
};

const mainController = {
  home,
  about,
  contact,     
  saveContact, 
  admin        
};

module.exports = mainController;
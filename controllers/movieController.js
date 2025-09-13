// "Base de datos" en memoria para las películas
const movies = [
    { id: 1, titulo: "Inception", director: "Christopher Nolan", anio: 2010, genero: "Sci-Fi", rating: 5 },
    { id: 2, titulo: "The Matrix", director: "Wachowskis", anio: 1999, genero: "Sci-Fi", rating: 5 },
    { id: 6, titulo: "Titanic", director: "James Cameron", anio: 1997, genero: "Romance/Drama", rating: 4 },
    { id: 7, titulo: "Gladiator", director: "Ridley Scott", anio: 2000, genero: "Acción/Drama", rating: 5 },
    { id: 8, titulo: "Avatar", director: "James Cameron", anio: 2009, genero: "Sci-Fi", rating: 4 }
];

// Muestra la lista de películas y el formulario
const listMovies = (req, res) => {
    res.render("movies", { title: "Mis Películas", movies });
};

// Guarda una nueva película
const addMovie = (req, res) => {
    const { titulo, director, anio, genero, rating } = req.body;
    const newId = movies.length > 0 ? movies[movies.length - 1].id + 1 : 1;
    movies.push({ id: newId, titulo, director, anio: parseInt(anio), genero, rating: parseInt(rating) });
    res.redirect('/movies'); // Vuelve a la página de películas
};

module.exports = {
    listMovies,
    addMovie
};

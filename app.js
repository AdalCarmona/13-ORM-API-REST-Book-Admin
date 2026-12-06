const express = require('express');
const app = express();
const bookRoutes = require('./routes/bookRoutes');

app.use(express.json());

// Middleware para analizar el cuerpo de las solicitudes entrantes en formato JSON y URL-encoded
app.use(express.urlencoded({ extended: true }));

// Rutas para manejar las solicitudes relacionadas con los libros
app.use('/api/books', bookRoutes);

// Middleware para manejar rutas no encontradas y errores
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});
// Este middleware se ejecutará cuando ocurra un error en cualquier parte de la aplicación y enviará una respuesta JSON con el mensaje de error y el código de estado correspondiente.
app.use((error, req, res, next) => {
    console.error(error);
    res.status(error.status || 500).json({
        message: error.message || 'Internal server error'
    });
});

module.exports = app;
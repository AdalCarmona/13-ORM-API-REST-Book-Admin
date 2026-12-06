// Definir estructura del modelo

const { DataTypes } = require('sequelize');
const sequelize = require('../config/connection');

const Book = sequelize.define('Book', {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    author: {
        type: DataTypes.STRING,
        allowNull: false
    },
    year: {
        type: DataTypes.INTEGER
    }
}, {
    timestamps: false // Desactivar las marcas de tiempo (createdAt y updatedAt)
});

module.exports = Book;
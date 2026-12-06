// Registra los libros en la base de datos

const sequelize = require('./config/connection');
const Book = require('./models/Book');

const books = [
    {
        title: 'Grokking Algorithms',
        author: 'Aditya Y. Bhargava',
        year: 2016
    },
    {
        title: 'Python Crash Course',
        author: 'Eric Matthes',
        year: 2023
    },
    {
        title: 'Eloquent JavaScript',
        author: 'Marijn Haverbeke',
        year: 2014
    },
    {
        title: 'You Don’t Know JS Yet',
        author: 'Kyle Simpson',
        year: 2023
    }
];
// Función para registrar los libros en la base de datos
async function seedBooks() {
    for (const book of books) {
        await Book.findOrCreate({ 
            where: {
                title: book.title,
                author: book.author
            },
            defaults: book // Si el libro no existe, se creará con los valores predeterminados
        });
    }

    console.log('Books seeded successfully');
}
// Si este archivo se ejecuta directamente, se conectará a la base de datos, sincronizará los modelos y registrará los libros.
if (require.main === module) {
    (async () => {
        try {
            await sequelize.authenticate();
            await sequelize.sync();
            await seedBooks();
        } catch (error) {
            console.error('Unable to seed database:', error.message);
            process.exitCode = 1;
        } finally {
            await sequelize.close();
        }
    })();
}

module.exports = seedBooks;

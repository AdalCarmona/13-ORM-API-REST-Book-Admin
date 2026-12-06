// Definir las rutas y las operaciones CRUD
const router = require('express').Router();
const Book = require('../models/Book');

// GET - Retrieve all books
router.get('/', async (req, res) => {
    try {
        const books = await Book.findAll();

        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Retrieve a book by ID
router.get('/:id', async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Create a book
router.post('/', async (req, res) => {
    try {
        const newBook = await Book.create(req.body);

        res.status(201).json(newBook);
    } catch (error) {
        const status = error.name === 'SequelizeValidationError' ? 400 : 500;
        res.status(status).json({ message: error.message });
    }
});

// PUT - Update a book
router.put('/:id', async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        await book.update(req.body);

        res.json(book);
    } catch (error) {
        const status = error.name === 'SequelizeValidationError' ? 400 : 500;
        res.status(status).json({ message: error.message });
    }
});

// DELETE - Delete a book
router.delete('/:id', async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        await book.destroy();

        res.json({ message: 'Book deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
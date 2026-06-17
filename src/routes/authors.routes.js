const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Obtener todos los autores
router.get('/', async (req, res) => {
    try {
        const [authors] = await pool.query('SELECT * FROM authors');
        res.json(authors);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener autores',
            error: error.message
        });
    }
});

// Obtener un autor por id
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [author] = await pool.query(
            'SELECT * FROM authors WHERE id = ?',
            [id]
        );

        if (author.length === 0) {
            return res.status(404).json({
                message: 'Autor no encontrado'
            });
        }

        res.json(author[0]);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener el autor',
            error: error.message
        });
    }
});

// Crear un nuevo autor
router.post('/', async (req, res) => {
    try {
        const { name, email, image } = req.body;

        const [result] = await pool.query(
            'INSERT INTO authors (name, email, image) VALUES (?, ?, ?)',
            [name, email, image]
        );

        res.status(201).json({
            message: 'Autor creado correctamente',
            id: result.insertId
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al crear autor',
            error: error.message
        });
    }
});

// Obtener todos los posts de un autor concreto
router.get('/:id/posts', async (req, res) => {
    try {
        const { id } = req.params;

        const [posts] = await pool.query(`
            SELECT 
                posts.id,
                posts.title,
                posts.description,
                posts.creation_date,
                posts.category,
                authors.id AS author_id,
                authors.name AS author_name,
                authors.email AS author_email,
                authors.image AS author_image
            FROM posts
            INNER JOIN authors ON posts.author_id = authors.id
            WHERE authors.id = ?
        `, [id]);

        res.json(posts);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener posts del autor',
            error: error.message
        });
    }
});

module.exports = router;
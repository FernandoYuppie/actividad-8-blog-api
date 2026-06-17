const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Obtener todos los posts con los datos del autor
router.get('/', async (req, res) => {
    try {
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
        `);

        res.json(posts);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener posts',
            error: error.message
        });
    }
});

// Obtener un post concreto por id con los datos del autor
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [post] = await pool.query(`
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
            WHERE posts.id = ?
        `, [id]);

        if (post.length === 0) {
            return res.status(404).json({
                message: 'Post no encontrado'
            });
        }

        res.json(post[0]);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener el post',
            error: error.message
        });
    }
});

// Crear un nuevo post
router.post('/', async (req, res) => {
    try {
        const { title, description, creation_date, category, author_id } = req.body;

        const [result] = await pool.query(
            `INSERT INTO posts 
            (title, description, creation_date, category, author_id) 
            VALUES (?, ?, ?, ?, ?)`,
            [title, description, creation_date, category, author_id]
        );

        res.status(201).json({
            message: 'Post creado correctamente',
            id: result.insertId
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error al crear post',
            error: error.message
        });
    }
});

module.exports = router;
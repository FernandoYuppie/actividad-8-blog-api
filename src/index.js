const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authorsRoutes = require('./routes/authors.routes');
const postsRoutes = require('./routes/posts.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/authors', authorsRoutes);
app.use('/api/posts', postsRoutes);

app.get('/', (req, res) => {
    res.send('API Blog funcionando correctamente');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
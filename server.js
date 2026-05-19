const express = require('express');
require('dotenv').config();

const app = express();

app.use(express.json());

const authRoutes = require('./routes/auth.routes');
const albumRoutes = require('./routes/album.routes');

app.use('/auth', authRoutes);
app.use('/albums', albumRoutes);

app.get('/', (req, res) => {
    res.send('API CRUD Álbuns funcionando!');
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
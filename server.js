const express = require('express');
require('dotenv').config();

const app = express();

app.use(express.json());

const authRoutes = require('./src/routes/authRoutes');
const albumRoutes = require('./src/routes/albumRoutes');
const albumRoutesNoauth = require ('./src/routes/albumRoutesNoAuth');
const errorHandler = require('./src/middlewares/errorHandler');

app.use('/auth', authRoutes);
app.use('/albuns', albumRoutes);
app.use('/album', albumRoutesNoauth)

app.get('/', (req, res) => {
    res.send('API CRUD Álbuns funcionando!');
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});

app.use(errorHandler);
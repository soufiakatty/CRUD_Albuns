const express = require('express');

const router = express.Router();

const album = require('../controllers/albumController');

// READ
router.get('/', album.getAll);

// SEARCH
router.get('/pesquisar', album.search);

module.exports = router;
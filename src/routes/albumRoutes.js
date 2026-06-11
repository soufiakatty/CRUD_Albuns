const express = require('express');

const router = express.Router();

const album = require('../controllers/albumController');

const auth = require('../middlewares/auth');

const validateAlbum = require('../middlewares/validateAlbum');

router.use(auth);

// CREATE
router.post('/criar', validateAlbum, album.create);

// UPDATE
router.put('/:id', validateAlbum, album.update);

// DELETE
router.delete('/:id', album.remove);

module.exports = router;
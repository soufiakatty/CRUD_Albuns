const express = require('express');

const router = express.Router();

const album = require('../controllers/albumController');

const auth = require('../middlewares/auth');

router.use(auth);

// CREATE
router.post('/', album.create);

// SEARCH
router.get('/search', album.search);

// READ
router.get('/', album.getAll);

// UPDATE
router.put('/:id', album.update);

// DELETE
router.delete('/:id', album.remove);

module.exports = router;
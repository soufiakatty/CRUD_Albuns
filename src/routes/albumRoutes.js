const express = require('express');
const router = express.Router();

const album = require('../controllers/albumController');
const auth = require('../middlewares/auth');


router.use(auth);


router.post('/', album.create);      // CREATE
router.get('/', album.getAll);       // READ
router.put('/:id', album.update);    // UPDATE
router.delete('/:id', album.remove); // DELETE

module.exports = router;
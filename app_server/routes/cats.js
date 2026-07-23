const express = require('express');
const router = express.Router();

const ctrlCats = require('../controllers/cats');

router.get('/', ctrlCats.catsPage);

module.exports = router;
const express = require('express');
const router = express.Router();

const ctrlCats = require('../controllers/cats');

router.get('/', ctrlCats.catsPage);
router.get('/:id', ctrlCats.catDetailPage);

module.exports = router;
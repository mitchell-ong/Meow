const express = require('express');
const router = express.Router();

const ctrlThelma = require('../controllers/thelma');

router.get('/', ctrlThelma.thelmaPage);

module.exports = router;
const express = require('express');
const router = express.Router();

const ctrlCare = require('../controllers/care');

router.get('/', ctrlCare.carePage);

module.exports = router;
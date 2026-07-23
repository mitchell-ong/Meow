const express = require('express');
const router = express.Router();

const ctrlAbout = require('../controllers/about');

router.get('/', ctrlAbout.aboutPage);

module.exports = router;
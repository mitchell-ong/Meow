const express = require('express');
const router = express.Router();

const ctrlContact = require('../controllers/contact');

router.get('/', ctrlContact.contactPage);

module.exports = router;
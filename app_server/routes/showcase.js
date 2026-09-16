const express = require("express");
const router = express.Router();

const ctrlShowcase = require("../controllers/showcase");

router.get('/', ctrlShowcase.showcasePage);

module.exports = router;
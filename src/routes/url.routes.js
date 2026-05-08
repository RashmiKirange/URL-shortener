const express = require('express');
const router = express.Router();
const { shortenUrl, redirectUrl, getAnalytics } = require('../controllers/url.controller');



module.exports = router;

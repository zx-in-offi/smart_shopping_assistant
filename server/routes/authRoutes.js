const express = require('express');

const router = express.Router();

const { googleLogin } = require('../controllers/authController');

router.post('/google-login', googleLogin); // /google-login 

module.exports = router;
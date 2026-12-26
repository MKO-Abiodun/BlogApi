const express = require('express');

const { registerUser, 
    loginUser } = require('../controller/controllers/user.controller.js');
const { validateLogin, validateRegister } = require('../validation/user.validation.js');

const router = express.Router();

router.post('/auth/signup', validateRegister, registerUser);
router.post('/auth/login', validateLogin, loginUser);

module.exports = router;
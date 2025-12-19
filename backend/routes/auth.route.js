const express = require('express');
const { createUser, login } = require('../controllers/auth.controller');
const { validateSignup, validateLogin } = require('./../middlewares/validation.middleware');
const router = express.Router();

router.post('/signup', validateSignup, createUser);
router.post('/signin', validateLogin, login);

module.exports = router;
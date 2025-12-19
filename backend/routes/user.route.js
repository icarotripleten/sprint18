const express = require('express');
const { findUser } = require('../controllers/user.controller');
const auth = require('../middlewares/auth.middleware');
const router = express.Router();

router.get('/users/me', auth, findUser);

module.exports = router;
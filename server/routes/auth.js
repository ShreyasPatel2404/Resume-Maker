/**
 * Auth routes
 * - Public: register, login, logout
 * - Private: get/update current user
 */
const express = require('express');
const router = express.Router();
const { register, login, logout, getMe, updateMe } = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', auth, getMe);
router.put('/me', auth, updateMe);

module.exports = router;

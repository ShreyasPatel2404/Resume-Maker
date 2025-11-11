/**
 * Resume routes
 * - Create a resume and list current user's resumes
 */
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createResume, getUserResumes } = require('../controllers/resumeController');

router.post('/', auth, createResume);
router.get('/', auth, getUserResumes);

module.exports = router;

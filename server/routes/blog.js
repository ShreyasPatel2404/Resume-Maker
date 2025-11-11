/**
 * Blog routes
 * - Public read endpoints for SEO/public viewing
 * - Create/Update/Delete are protected by auth; controller double-checks ownership/admin
 */
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { listPosts, getPost, createPost, updatePost, deletePost } = require('../controllers/blogController');

// Public read routes
router.get('/', listPosts);
router.get('/:idOrSlug', getPost);

// Authenticated create/update/delete; controller enforces author-or-admin
router.post('/', auth, createPost);
router.put('/:id', auth, updatePost);
router.delete('/:id', auth, deletePost);

module.exports = router;
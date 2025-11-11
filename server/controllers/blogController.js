/**
 * Blog controller
 * - Public read (list, get) and authenticated write (create/update/delete)
 * - Authorization: authors can change their own posts; admins (ADMIN_EMAILS) can manage any
 * - Slugs are generated from titles; uniqueness check protects collisions
 */
const BlogPost = require('../models/BlogPost');
const slugify = (s) => s.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)+/g,'');

const isAdminUser = (req) => {
  const admins = (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map(e => e.trim().toLowerCase())
    .filter(Boolean);
  const email = (req.user?.email || '').toLowerCase();
  return email && admins.includes(email);
};

exports.listPosts = async (req, res) => {
  try {
    const { q, category, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (q) filter.$or = [ { title: new RegExp(q, 'i') }, { content: new RegExp(q, 'i') } ];
    if (category) filter.categories = category;
    filter.isPublished = true;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [items, total] = await Promise.all([
      BlogPost.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)),
      BlogPost.countDocuments(filter)
    ]);

    res.json({ success: true, data: items, total, page: parseInt(page), limit: parseInt(limit) });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to list posts' });
  }
};

exports.getPost = async (req, res) => {
  try {
    const { idOrSlug } = req.params;
    const query = idOrSlug.match(/^[0-9a-fA-F]{24}$/) ? { _id: idOrSlug } : { slug: idOrSlug };
    const post = await BlogPost.findOne(query);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
    res.json({ success: true, data: post });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to fetch post' });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { title, content, categories = [], tags = [], isPublished = true } = req.body;
    if (!title || !content) return res.status(400).json({ success: false, message: 'Title and content are required' });
    const slug = slugify(title);
    const exists = await BlogPost.findOne({ slug });
    if (exists) return res.status(400).json({ success: false, message: 'A post with this title already exists' });
    const post = await BlogPost.create({
      title,
      slug,
      content,
      categories,
      tags,
      isPublished,
      authorId: req.user._id,
      authorName: req.user.fullName || req.user.email
    });
    res.status(201).json({ success: true, data: post });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to create post' });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };
    if (updates.title) updates.slug = slugify(updates.title);

    const existing = await BlogPost.findById(id);
    if (!existing) return res.status(404).json({ success: false, message: 'Post not found' });

    const isOwner = existing.authorId?.toString() === req.user?._id?.toString();
    if (!isOwner && !isAdminUser(req)) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this post' });
    }

    const post = await BlogPost.findByIdAndUpdate(id, updates, { new: true });
    res.json({ success: true, data: post });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to update post' });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await BlogPost.findById(id);
    if (!existing) return res.status(404).json({ success: false, message: 'Post not found' });

    const isOwner = existing.authorId?.toString() === req.user?._id?.toString();
    if (!isOwner && !isAdminUser(req)) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this post' });
    }

    await existing.deleteOne();
    res.json({ success: true, message: 'Post deleted' });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to delete post' });
  }
};
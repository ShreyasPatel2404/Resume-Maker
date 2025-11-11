/**
 * BlogPost model
 * - Minimal blog entity with author reference, categories/tags, and publish flag
 * - timestamps option provides createdAt/updatedAt automatically
 */
const mongoose = require('mongoose');

const blogPostSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  content: { type: String, required: true },
  categories: { type: [String], default: [] },
  tags: { type: [String], default: [] },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  authorName: { type: String, required: true },
  isPublished: { type: Boolean, default: true },
  views: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('BlogPost', blogPostSchema);
/**
 * Resume controller
 * - Create a new resume owned by the authenticated user
 * - List all resumes for current user (sorted by newest first)
 *
 * Note: Editing/updating endpoints can be added later; client currently creates and fetches.
 */
const Resume = require('../models/Resume');

exports.createResume = async (req, res) => {
  try {
    const resume = new Resume({ ...req.body, userId: req.user.id });
    await resume.save();
    res.status(201).json({ success: true, data: resume });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to create resume' });
  }
};

exports.getUserResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, data: resumes });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Failed to fetch resumes' });
  }
};

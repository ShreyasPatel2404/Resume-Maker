/**
 * Resume model
 * - Stores a user's resume content broken into logical sections
 * - exportSettings persists the PDF export preferences chosen in the UI
 * - Designed to be flexible: free-form arrays for sections like projects/certifications/languages
 */
const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: { type: String, default: 'My Resume' },
  personalInfo: {
    name: String,
    phone: String,
    email: String,
    summary: String
  },
  education: [{ school: String, degree: String, year: String }],
  experience: [{ company: String, role: String, duration: String }],
  projects: [{ title: String, description: String, link: String, tech: String }],
  certifications: [{ name: String, issuer: String, date: String, credentialId: String, link: String }],
  languages: [{ name: String, level: String }],
  skills: [String],
  template: String,
  colorScheme: { type: String, default: 'blue' },
  exportSettings: {
    pageFormat: { type: String, default: 'letter' },
    orientation: { type: String, default: 'portrait' },
    margin: { type: Number, default: 0.5 },
    quality: { type: Number, default: 0.98 },
    scale: { type: Number, default: 2 }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Resume", ResumeSchema);

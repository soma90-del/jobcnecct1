const mongoose = require('mongoose');

const JobOfferSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: [true, 'Job description is required'],
    maxlength: 3000
  },
  skills: [{ type: String }],
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true
  },
  type: {
    type: String,
    enum: ['Internship', 'Full-time', 'Part-time', 'Contract'],
    required: true
  },
  city: { type: String, required: true },
  salary: { type: String },
  status: {
    type: String,
    enum: ['pending', 'active', 'closed', 'rejected'],
    default: 'pending'
  },
  deadline: { type: Date },
  applicantsCount: { type: Number, default: 0 }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Text index for search
JobOfferSchema.index({ title: 'text', description: 'text', skills: 'text' });

module.exports = mongoose.model('JobOffer', JobOfferSchema);

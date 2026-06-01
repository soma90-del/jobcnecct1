const mongoose = require('mongoose');

const CompanySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  companyName: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    maxlength: 1000
  },
  logo: { type: String },
  location: { type: String },
  industry: { type: String },
  website: { type: String },
  phone: { type: String },
  size: {
    type: String,
    enum: ['1-10', '11-50', '51-200', '201-500', '500+']
  },
  verified: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ['pending', 'active', 'suspended'],
    default: 'pending'
  },
  socialLinks: {
    linkedin: String,
    twitter: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual: active offers count
CompanySchema.virtual('offersCount', {
  ref: 'JobOffer',
  localField: '_id',
  foreignField: 'company',
  count: true
});

module.exports = mongoose.model('Company', CompanySchema);

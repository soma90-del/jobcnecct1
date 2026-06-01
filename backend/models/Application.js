const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  offer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'JobOffer',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'shortlisted', 'interview', 'accepted', 'rejected'],
    default: 'pending'
  },
  coverLetter: { type: String, maxlength: 1000 },
  cvSnapshot: { type: String },       // CV at time of application
  notes: { type: String },            // Company internal notes
  interviewDate: { type: Date }
}, {
  timestamps: true
});

// A student can only apply once per offer
ApplicationSchema.index({ student: 1, offer: 1 }, { unique: true });

module.exports = mongoose.model('Application', ApplicationSchema);

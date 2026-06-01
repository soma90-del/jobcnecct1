const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [8, 'Password must be at least 8 characters'],
    select: false
  },
  role: {
    type: String,
    enum: ['student', 'company', 'admin'],
    default: 'student'
  },
  // Student-specific fields
  skills: [{ type: String }],
  cv: { type: String },           // file path
  profileComplete: { type: Number, default: 0 },
  specialization: { type: String },
  city: { type: String },
  phone: { type: String },
  bio: { type: String, maxlength: 500 },
  education: [{
    institution: String,
    diploma: String,
    year: String
  }],
  languages: [{
    language: String,
    level: { type: String, enum: ['Native', 'Fluent', 'Intermediate', 'Beginner'] }
  }],
  savedOffers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'JobOffer' }],
  isActive: { type: Boolean, default: true },
  avatar: { type: String }
}, {
  timestamps: true
});

// Hash password before save
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Sign JWT
UserSchema.methods.getSignedJwt = function () {
  return jwt.sign(
    { id: this._id, role: this.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};

// Match password
UserSchema.methods.matchPassword = async function (entered) {
  return await bcrypt.compare(entered, this.password);
};

module.exports = mongoose.model('User', UserSchema);

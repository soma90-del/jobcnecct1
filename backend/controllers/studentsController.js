const User = require('../models/User');
const path = require('path');
const fs = require('fs');

// @route  GET /api/students/profile
exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  res.json({ success: true, user });
};

// @route  PUT /api/students/profile
exports.updateProfile = async (req, res) => {
  const allowedFields = ['name', 'phone', 'city', 'bio', 'skills', 'education', 'languages', 'specialization'];
  const updates = {};
  allowedFields.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });

  // Calculate profile completion
  const user = await User.findById(req.user._id);
  const fields = ['name', 'phone', 'city', 'bio', 'skills', 'education', 'cv'];
  let filled = 0;
  const merged = { ...user.toObject(), ...updates };
  fields.forEach(f => {
    const v = merged[f];
    if (v && (Array.isArray(v) ? v.length > 0 : true)) filled++;
  });
  updates.profileComplete = Math.round((filled / fields.length) * 100);

  const updated = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
  res.json({ success: true, user: updated });
};

// @route  POST /api/students/upload-cv
exports.uploadCV = async (req, res) => {
  if (!req.files || !req.files.cv) {
    return res.status(400).json({ success: false, message: 'Please upload a CV file' });
  }

  const file = req.files.cv;

  if (file.mimetype !== 'application/pdf') {
    return res.status(400).json({ success: false, message: 'Please upload a PDF file' });
  }

  if (file.size > 5 * 1024 * 1024) {
    return res.status(400).json({ success: false, message: 'File size cannot exceed 5MB' });
  }

  const fileName = `cv_${req.user._id}_${Date.now()}.pdf`;
  const uploadPath = path.join(__dirname, '..', 'uploads', 'cvs', fileName);

  // Ensure directory exists
  fs.mkdirSync(path.dirname(uploadPath), { recursive: true });

  await file.mv(uploadPath);

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { cv: `/uploads/cvs/${fileName}` },
    { new: true }
  );

  res.json({ success: true, cv: user.cv });
};

// @route  POST /api/students/save-offer/:offerId
exports.saveOffer = async (req, res) => {
  const user = await User.findById(req.user._id);
  const idx = user.savedOffers.indexOf(req.params.offerId);

  if (idx > -1) {
    user.savedOffers.splice(idx, 1);   // unsave
  } else {
    user.savedOffers.push(req.params.offerId);  // save
  }

  await user.save();
  res.json({ success: true, savedOffers: user.savedOffers });
};

// @route  GET /api/students/saved-offers
exports.getSavedOffers = async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate({ path: 'savedOffers', populate: { path: 'company', select: 'companyName logo' } });
  res.json({ success: true, savedOffers: user.savedOffers });
};

// @route  GET /api/students/search  (company searches students)
exports.searchStudents = async (req, res) => {
  const { skills, city, specialization, page = 1, limit = 12 } = req.query;
  const query = { role: 'student', isActive: true };
  if (city) query.city = { $regex: city, $options: 'i' };
  if (specialization) query.specialization = { $regex: specialization, $options: 'i' };
  if (skills) {
    const skillArr = skills.split(',').map(s => s.trim());
    query.skills = { $in: skillArr };
  }

  const total = await User.countDocuments(query);
  const students = await User.find(query)
    .select('-password -savedOffers')
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  res.json({ success: true, count: students.length, total, students });
};

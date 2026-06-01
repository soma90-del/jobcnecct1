const Company = require('../models/Company');
const path = require('path');
const fs = require('fs');

// @route  GET /api/companies/profile
exports.getMyProfile = async (req, res) => {
  const company = await Company.findOne({ user: req.user._id }).populate('user', 'name email');
  if (!company) return res.status(404).json({ success: false, message: 'Company profile not found' });
  res.json({ success: true, company });
};

// @route  GET /api/companies/:id
exports.getCompany = async (req, res) => {
  const company = await Company.findById(req.params.id)
    .populate('user', 'name email')
    .populate('offersCount');
  if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
  res.json({ success: true, company });
};

// @route  PUT /api/companies/profile
exports.updateProfile = async (req, res) => {
  const allowedFields = ['companyName', 'description', 'location', 'industry', 'website', 'phone', 'size', 'socialLinks'];
  const updates = {};
  allowedFields.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });

  let company = await Company.findOneAndUpdate(
    { user: req.user._id },
    updates,
    { new: true, runValidators: true }
  );

  if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
  res.json({ success: true, company });
};

// @route  POST /api/companies/upload-logo
exports.uploadLogo = async (req, res) => {
  if (!req.files || !req.files.logo) {
    return res.status(400).json({ success: false, message: 'Please upload a logo file' });
  }

  const file = req.files.logo;
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowed.includes(file.mimetype)) {
    return res.status(400).json({ success: false, message: 'Please upload a JPG, PNG or WebP image' });
  }

  const ext = path.extname(file.name);
  const fileName = `logo_${req.user._id}_${Date.now()}${ext}`;
  const uploadPath = path.join(__dirname, '..', 'uploads', 'logos', fileName);
  fs.mkdirSync(path.dirname(uploadPath), { recursive: true });

  await file.mv(uploadPath);

  const company = await Company.findOneAndUpdate(
    { user: req.user._id },
    { logo: `/uploads/logos/${fileName}` },
    { new: true }
  );

  res.json({ success: true, logo: company.logo });
};

const User = require('../models/User');
const Company = require('../models/Company');

// Helper: send token response
const sendToken = (user, statusCode, res) => {
  const token = user.getSignedJwt();
  res.status(statusCode).json({
    success: true,
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      profileComplete: user.profileComplete,
      avatar: user.avatar
    }
  });
};

// @route  POST /api/auth/register
exports.register = async (req, res) => {
  const { name, email, password, role, companyName, specialization, city } = req.body;

  if (!['student', 'company'].includes(role)) {
    return res.status(400).json({ success: false, message: 'Invalid role' });
  }

  const user = await User.create({ name, email, password, role, specialization, city });

  // If company, create company profile
  if (role === 'company') {
    await Company.create({
      user: user._id,
      companyName: companyName || name,
      location: city
    });
  }

  sendToken(user, 201, res);
};

// @route  POST /api/auth/login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide email and password' });
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  if (!user.isActive) {
    return res.status(403).json({ success: false, message: 'Account suspended. Contact support.' });
  }

  sendToken(user, 200, res);
};

// @route  GET /api/auth/me
exports.getMe = async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json({ success: true, user });
};

// @route  PUT /api/auth/password
exports.updatePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user.id).select('+password');

  const isMatch = await user.matchPassword(currentPassword);
  if (!isMatch) {
    return res.status(400).json({ success: false, message: 'Current password is incorrect' });
  }

  user.password = newPassword;
  await user.save();
  sendToken(user, 200, res);
};

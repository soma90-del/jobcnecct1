const User = require('../models/User');
const Company = require('../models/Company');
const JobOffer = require('../models/JobOffer');
const Application = require('../models/Application');

// @route  GET /api/admin/stats
exports.getStats = async (req, res) => {
  const [totalStudents, totalCompanies, activeOffers, totalApplications] = await Promise.all([
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ role: 'company' }),
    JobOffer.countDocuments({ status: 'active' }),
    Application.countDocuments()
  ]);

  // Monthly signups for chart (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const monthlySignups = await User.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
    { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, count: { $sum: 1 } } },
    { $sort: { '_id.year': 1, '_id.month': 1 } }
  ]);

  res.json({
    success: true,
    stats: { totalStudents, totalCompanies, activeOffers, totalApplications },
    monthlySignups
  });
};

// @route  GET /api/admin/users
exports.getUsers = async (req, res) => {
  const { role, status, search, page = 1, limit = 20 } = req.query;
  const query = {};
  if (role) query.role = role;
  if (status === 'active') query.isActive = true;
  if (status === 'suspended') query.isActive = false;
  if (search) query.$or = [
    { name: { $regex: search, $options: 'i' } },
    { email: { $regex: search, $options: 'i' } }
  ];

  const total = await User.countDocuments(query);
  const users = await User.find(query)
    .select('-password')
    .sort('-createdAt')
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  res.json({ success: true, count: users.length, total, users });
};

// @route  PUT /api/admin/users/:id
exports.updateUser = async (req, res) => {
  const { isActive, role } = req.body;
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isActive, role },
    { new: true, runValidators: true }
  ).select('-password');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, user });
};

// @route  GET /api/admin/companies
exports.getCompanies = async (req, res) => {
  const { status } = req.query;
  const query = {};
  if (status) query.status = status;
  const companies = await Company.find(query)
    .populate('user', 'name email')
    .sort('-createdAt');
  res.json({ success: true, companies });
};

// @route  PUT /api/admin/companies/:id/verify
exports.verifyCompany = async (req, res) => {
  const { verified, status } = req.body;
  const company = await Company.findByIdAndUpdate(
    req.params.id,
    { verified, status },
    { new: true }
  );
  if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
  res.json({ success: true, company });
};

// @route  GET /api/admin/offers/pending
exports.getPendingOffers = async (req, res) => {
  const offers = await JobOffer.find({ status: 'pending' })
    .populate('company', 'companyName location')
    .sort('-createdAt');
  res.json({ success: true, offers });
};

// @route  PUT /api/admin/offers/:id/moderate
exports.moderateOffer = async (req, res) => {
  const { status } = req.body; // 'active' or 'rejected'
  const offer = await JobOffer.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );
  if (!offer) return res.status(404).json({ success: false, message: 'Offer not found' });
  res.json({ success: true, offer });
};

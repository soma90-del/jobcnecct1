const JobOffer = require('../models/JobOffer');
const Company = require('../models/Company');

// @route  GET /api/offers
exports.getOffers = async (req, res) => {
  const { search, type, city, page = 1, limit = 12 } = req.query;
  const query = { status: 'active' };

  if (search) query.$text = { $search: search };
  if (type) query.type = type;
  if (city) query.city = { $regex: city, $options: 'i' };

  const total = await JobOffer.countDocuments(query);
  const offers = await JobOffer.find(query)
    .populate('company', 'companyName logo location')
    .sort('-createdAt')
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  res.json({ success: true, count: offers.length, total, pages: Math.ceil(total / limit), offers });
};

// @route  GET /api/offers/:id
exports.getOffer = async (req, res) => {
  const offer = await JobOffer.findById(req.params.id)
    .populate('company', 'companyName logo location description website');
  if (!offer) return res.status(404).json({ success: false, message: 'Offer not found' });
  res.json({ success: true, offer });
};

// @route  POST /api/offers  (company only)
exports.createOffer = async (req, res) => {
  const company = await Company.findOne({ user: req.user._id });
  if (!company) return res.status(404).json({ success: false, message: 'Company profile not found' });
  if (!company.verified) return res.status(403).json({ success: false, message: 'Company not yet verified' });

  const offer = await JobOffer.create({ ...req.body, company: company._id, status: 'pending' });
  res.status(201).json({ success: true, offer });
};

// @route  PUT /api/offers/:id
exports.updateOffer = async (req, res) => {
  const company = await Company.findOne({ user: req.user._id });
  let offer = await JobOffer.findById(req.params.id);
  if (!offer) return res.status(404).json({ success: false, message: 'Offer not found' });
  if (offer.company.toString() !== company._id.toString()) {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }
  offer = await JobOffer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.json({ success: true, offer });
};

// @route  DELETE /api/offers/:id
exports.deleteOffer = async (req, res) => {
  const company = await Company.findOne({ user: req.user._id });
  const offer = await JobOffer.findById(req.params.id);
  if (!offer) return res.status(404).json({ success: false, message: 'Offer not found' });
  if (offer.company.toString() !== company._id.toString()) {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }
  await offer.deleteOne();
  res.json({ success: true, message: 'Offer deleted' });
};

// @route  GET /api/offers/company/my  (company's own offers)
exports.getMyOffers = async (req, res) => {
  const company = await Company.findOne({ user: req.user._id });
  if (!company) return res.status(404).json({ success: false, message: 'Company not found' });

  const offers = await JobOffer.find({ company: company._id }).sort('-createdAt');
  res.json({ success: true, count: offers.length, offers });
};

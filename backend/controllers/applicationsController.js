const Application = require('../models/Application');
const JobOffer = require('../models/JobOffer');

// @route  POST /api/applications
exports.applyToOffer = async (req, res) => {
  const { offerId, coverLetter } = req.body;

  const offer = await JobOffer.findById(offerId);
  if (!offer || offer.status !== 'active') {
    return res.status(404).json({ success: false, message: 'Offer not available' });
  }

  // Check duplicate
  const existing = await Application.findOne({ student: req.user._id, offer: offerId });
  if (existing) {
    return res.status(400).json({ success: false, message: 'You already applied to this offer' });
  }

  const application = await Application.create({
    student: req.user._id,
    offer: offerId,
    coverLetter,
    cvSnapshot: req.user.cv
  });

  // Increment applicants count
  await JobOffer.findByIdAndUpdate(offerId, { $inc: { applicantsCount: 1 } });

  res.status(201).json({ success: true, application });
};

// @route  GET /api/applications/my  (student's own applications)
exports.getMyApplications = async (req, res) => {
  const applications = await Application.find({ student: req.user._id })
    .populate({ path: 'offer', populate: { path: 'company', select: 'companyName logo' } })
    .sort('-createdAt');
  res.json({ success: true, count: applications.length, applications });
};

// @route  GET /api/applications/company  (applications for company's offers)
exports.getCompanyApplications = async (req, res) => {
  const Company = require('../models/Company');
  const company = await Company.findOne({ user: req.user._id });
  if (!company) return res.status(404).json({ success: false, message: 'Company not found' });

  const myOffers = await JobOffer.find({ company: company._id }).select('_id');
  const offerIds = myOffers.map(o => o._id);

  const { status } = req.query;
  const query = { offer: { $in: offerIds } };
  if (status) query.status = status;

  const applications = await Application.find(query)
    .populate('student', 'name email skills city cv avatar')
    .populate('offer', 'title type city')
    .sort('-createdAt');

  res.json({ success: true, count: applications.length, applications });
};

// @route  PUT /api/applications/:id/status  (company updates status)
exports.updateStatus = async (req, res) => {
  const { status, notes, interviewDate } = req.body;
  const validStatuses = ['reviewed', 'shortlisted', 'interview', 'accepted', 'rejected'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid status' });
  }

  const application = await Application.findByIdAndUpdate(
    req.params.id,
    { status, notes, interviewDate },
    { new: true }
  ).populate('student', 'name email').populate('offer', 'title');

  if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
  res.json({ success: true, application });
};

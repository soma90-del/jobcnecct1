import { X, MapPin, Calendar, Building2, Briefcase } from 'lucide-react';

export default function OfferViewModal({ offer, onClose }) {
  if (!offer) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">Job Offer Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Title & Company */}
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{offer.title}</h3>
            <div className="flex items-center gap-2 text-slate-600">
              <Building2 className="w-4 h-4" />
              <span className="font-medium">{offer.company?.companyName || 'Unknown Company'}</span>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full ${
              offer.status === 'active' ? 'bg-green-50 text-green-600' :
              offer.status === 'rejected' ? 'bg-red-50 text-red-600' :
              'bg-amber-50 text-amber-600'
            }`}>
              {offer.status === 'active' ? 'Active' :
               offer.status === 'rejected' ? 'Rejected' :
               'Pending Review'}
            </span>
            {offer.type && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-blue-600">
                {offer.type}
              </span>
            )}
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</div>
                <div className="text-sm text-slate-800">{offer.city || 'Not specified'}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-slate-400 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Published</div>
                <div className="text-sm text-slate-800">
                  {offer.createdAt ? new Date(offer.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }) : 'Not specified'}
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-bold text-slate-800 mb-2">Description</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {offer.description || 'No description provided.'}
            </p>
          </div>

          {/* Skills */}
          {offer.skills && offer.skills.length > 0 && (
            <div>
              <h4 className="text-sm font-bold text-slate-800 mb-2">Required Skills</h4>
              <div className="flex flex-wrap gap-2">
                {offer.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Company Details */}
          {offer.company && (
            <div className="bg-slate-50 rounded-xl p-4">
              <h4 className="text-sm font-bold text-slate-800 mb-3">Company Information</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Building2 className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">{offer.company.companyName}</span>
                </div>
                {offer.company.location && (
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600">{offer.company.location}</span>
                  </div>
                )}
                {offer.company.industry && (
                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600">{offer.company.industry}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-slate-200 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-semibold text-sm hover:bg-slate-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// Saved.jsx
import { Topbar, PageContent, JobCard, EmptyState } from '../../components/common';
import { useState } from 'react';

const MOCK_SAVED = [
  { _id: '1', title: 'UI/UX Designer', company: { companyName: 'ALTEN Maroc' }, city: 'Casablanca', type: 'Internship', skills: ['Figma', 'Adobe XD', 'UI/UX'] },
  { _id: '2', title: 'DevOps Intern', company: { companyName: 'Capgemini' }, city: 'Casablanca', type: 'Internship', skills: ['Docker', 'CI/CD', 'Linux'] },
  { _id: '3', title: 'Backend Developer', company: { companyName: 'StartupX' }, city: 'Rabat', type: 'Full-time', skills: ['Node.js', 'MongoDB', 'Express'] },
];

export function SavedPage() {
  const [saved, setSaved] = useState(new Set(MOCK_SAVED.map(o => o._id)));

  const handleUnsave = (id) => setSaved(prev => { const n = new Set(prev); n.delete(id); return n; });

  const visibleOffers = MOCK_SAVED.filter(o => saved.has(o._id));

  return (
    <>
      <Topbar title="Saved Jobs">
        <span className="text-sm text-slate-500">{visibleOffers.length} saved</span>
      </Topbar>
      <PageContent>
        {visibleOffers.length === 0 ? (
          <EmptyState icon="❤️" title="No saved jobs yet" subtitle="Browse opportunities and save the ones you're interested in." />
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {visibleOffers.map(offer => (
              <JobCard
                key={offer._id}
                offer={offer}
                onApply={() => alert('Applying...')}
                onSave={handleUnsave}
                isSaved={true}
              />
            ))}
          </div>
        )}
      </PageContent>
    </>
  );
}

export default SavedPage;

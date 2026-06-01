import { useState, useEffect } from 'react';
import { offersService } from '../../services/api';
import { Topbar, PageContent, JobCard, Spinner, EmptyState, Badge } from '../../components/common';

const TYPES = ['All', 'Internship', 'Full-time', 'Part-time'];
const CITIES = ['All', 'Casablanca', 'Rabat', 'Marrakech', 'Fès', 'Tanger', 'Agadir', 'Khouribga'];

const MOCK_OFFERS = [
  { _id: '1', title: 'Web Developer Intern', company: { companyName: 'Tech Solutions', logo: null }, city: 'Casablanca', type: 'Internship', skills: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { _id: '2', title: 'Junior IT Support', company: { companyName: 'Maroc Telecom', logo: null }, city: 'Rabat', type: 'Full-time', skills: ['IT Support', 'Networks', 'Helpdesk'] },
  { _id: '3', title: 'Data Analyst Intern', company: { companyName: 'Deloitte', logo: null }, city: 'Casablanca', type: 'Internship', skills: ['Excel', 'Power BI', 'SQL'] },
  { _id: '4', title: 'Electromechanics Technician', company: { companyName: 'OCP Group', logo: null }, city: 'Khouribga', type: 'Full-time', skills: ['PLC', 'AutoCAD', 'Maintenance'] },
  { _id: '5', title: 'Mobile App Intern', company: { companyName: 'ALTEN Maroc', logo: null }, city: 'Casablanca', type: 'Internship', skills: ['React Native', 'JavaScript'] },
  { _id: '6', title: 'Finance Intern', company: { companyName: 'Capgemini', logo: null }, city: 'Casablanca', type: 'Internship', skills: ['Excel', 'Accounting', 'SAP'] },
  { _id: '7', title: 'Network Engineer', company: { companyName: 'INWI', logo: null }, city: 'Casablanca', type: 'Full-time', skills: ['Cisco', 'Networking', 'Linux'] },
  { _id: '8', title: 'UI/UX Designer', company: { companyName: 'StartupX', logo: null }, city: 'Rabat', type: 'Internship', skills: ['Figma', 'Adobe XD', 'UI/UX'] },
];

export default function StudentOpportunities() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [cityFilter, setCityFilter] = useState('All');
  const [saved, setSaved] = useState(new Set());

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (typeFilter !== 'All') params.type = typeFilter;
    if (cityFilter !== 'All') params.city = cityFilter;

    offersService.getAll(params)
      .then(res => setOffers(res.data.offers || []))
      .catch(() => setOffers(MOCK_OFFERS))
      .finally(() => setLoading(false));
  }, [search, typeFilter, cityFilter]);

  const handleSave = (id) => {
    setSaved(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleApply = (id) => {
    alert('Application submitted! (Connect backend to make it real)');
  };

  return (
    <>
      <Topbar title="Opportunities">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 h-9 w-56">
          <span className="text-slate-400 text-sm">🔍</span>
          <input
            className="flex-1 text-sm outline-none bg-transparent text-slate-700 placeholder-slate-400"
            placeholder="Search jobs..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </Topbar>

      <PageContent>
        {/* Filters */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1">
            {TYPES.map(t => (
              <button key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${typeFilter === t ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-800'}`}
              >{t}</button>
            ))}
          </div>
          <select
            className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-600 outline-none"
            value={cityFilter} onChange={e => setCityFilter(e.target.value)}
          >
            {CITIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <div className="ml-auto text-xs text-slate-400 font-medium">
            {offers.length} opportunities found
          </div>
        </div>

        {loading ? <Spinner /> : offers.length === 0 ? (
          <EmptyState icon="🔍" title="No opportunities found" subtitle="Try adjusting your filters or search terms." />
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {offers.map(offer => (
              <JobCard
                key={offer._id}
                offer={offer}
                onApply={handleApply}
                onSave={handleSave}
                isSaved={saved.has(offer._id)}
              />
            ))}
          </div>
        )}
      </PageContent>
    </>
  );
}

import { useState, useEffect } from 'react';
import { applicationsService } from '../../services/api';
import { Topbar, PageContent, Card, Table, Tr, Td, StatusBadge, Badge, Avatar, Spinner, EmptyState } from '../../components/common';

const TABS = ['All', 'Pending', 'Interview', 'Accepted', 'Rejected'];

const MOCK_APPLICATIONS = [
  { _id: '1', offer: { title: 'Web Developer Intern', type: 'Internship', city: 'Casablanca', company: { companyName: 'Tech Solutions' } }, status: 'pending', createdAt: '2024-12-15' },
  { _id: '2', offer: { title: 'IT Support Specialist', type: 'Full-time', city: 'Rabat', company: { companyName: 'Maroc Telecom' } }, status: 'interview', createdAt: '2024-12-12' },
  { _id: '3', offer: { title: 'Data Analyst Intern', type: 'Internship', city: 'Casablanca', company: { companyName: 'Deloitte' } }, status: 'accepted', createdAt: '2024-12-10' },
  { _id: '4', offer: { title: 'Finance Analyst', type: 'Full-time', city: 'Casablanca', company: { companyName: 'Capgemini' } }, status: 'rejected', createdAt: '2024-12-05' },
  { _id: '5', offer: { title: 'Network Engineer', type: 'Full-time', city: 'Casablanca', company: { companyName: 'INWI' } }, status: 'reviewed', createdAt: '2024-12-01' },
];

export default function StudentApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    applicationsService.getMine()
      .then(res => setApplications(res.data.applications || []))
      .catch(() => setApplications(MOCK_APPLICATIONS))
      .finally(() => setLoading(false));
  }, []);

  const filtered = activeTab === 'All'
    ? applications
    : applications.filter(a => a.status.toLowerCase() === activeTab.toLowerCase());

  const counts = TABS.reduce((acc, tab) => {
    acc[tab] = tab === 'All'
      ? applications.length
      : applications.filter(a => a.status.toLowerCase() === tab.toLowerCase()).length;
    return acc;
  }, {});

  const formatDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  const actionBtn = (status) => {
    if (status === 'interview') return <button className="bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">Prepare</button>;
    if (status === 'accepted') return <button className="bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors">View Offer</button>;
    if (status === 'rejected') return <button className="bg-slate-100 text-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors">Feedback</button>;
    return <button className="bg-slate-100 text-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors">View</button>;
  };

  return (
    <>
      <Topbar title="My Applications" />
      <PageContent>
        {/* Stats row */}
        <div className="grid grid-cols-5 gap-3 mb-6">
          {TABS.map(tab => (
            <div key={tab} className={`bg-white border rounded-xl p-4 text-center cursor-pointer transition-all ${activeTab === tab ? 'border-blue-400 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}
              onClick={() => setActiveTab(tab)}>
              <div className={`font-display text-2xl font-extrabold mb-0.5 ${activeTab === tab ? 'text-blue-600' : 'text-slate-800'}`}>{counts[tab]}</div>
              <div className="text-xs text-slate-500 font-medium">{tab}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit mb-5">
          {TABS.map(tab => (
            <button key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all ${activeTab === tab ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >{tab} ({counts[tab]})</button>
          ))}
        </div>

        <Card noPad>
          {loading ? <Spinner /> : filtered.length === 0 ? (
            <EmptyState icon="📋" title="No applications yet" subtitle="Start applying to opportunities to track them here." />
          ) : (
            <Table headers={['Position', 'Company', 'Applied', 'Status', 'Action']}>
              {filtered.map(app => (
                <Tr key={app._id}>
                  <Td>
                    <div className="font-semibold text-slate-900">{app.offer?.title}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{app.offer?.type} · {app.offer?.city}</div>
                  </Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <Avatar name={app.offer?.company?.companyName || 'Co'} size="sm" color="blue" />
                      <span>{app.offer?.company?.companyName}</span>
                    </div>
                  </Td>
                  <Td className="text-slate-400">{formatDate(app.createdAt)}</Td>
                  <Td><StatusBadge status={app.status} /></Td>
                  <Td>{actionBtn(app.status)}</Td>
                </Tr>
              ))}
            </Table>
          )}
        </Card>
      </PageContent>
    </>
  );
}

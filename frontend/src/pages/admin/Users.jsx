import { useState, useEffect } from 'react';
import { Topbar, PageContent, Card, CardHeader, Table, Tr, Td, Badge, Button, StatCard } from '../../components/common';
import { generateMonthlySummaryPDF, generateUserGrowthPDF, generateHiringSuccessPDF } from '../../utils/generatePDF';
import api from '../../services/api';
import OfferViewModal from '../../components/admin/OfferViewModal';

// ─── Users Management ─────────────────────────────────────────────────────────
const MOCK_USERS = [
  { id: '1', name: 'Ahmed Khalil', email: 'ahmed@ofppt.ma', role: 'student', city: 'Casablanca', joined: 'Oct 15', active: true },
  { id: '2', name: 'Tech Solutions HR', email: 'hr@techsolutions.ma', role: 'company', city: 'Casablanca', joined: 'Sep 2', active: true },
  { id: '3', name: 'Fatima Zahra', email: 'fatima@ofppt.ma', role: 'student', city: 'Rabat', joined: 'Nov 20', active: false },
  { id: '4', name: 'OCP Group', email: 'talent@ocp.ma', role: 'company', city: 'Khouribga', joined: 'Jul 14', active: true },
  { id: '5', name: 'Yassine El Amrani', email: 'yassine@ofppt.ma', role: 'student', city: 'Casablanca', joined: 'Dec 1', active: true },
  { id: '6', name: 'Admin User', email: 'admin@jobconnect.ma', role: 'admin', city: 'Casablanca', joined: 'Jan 1', active: true },
];

export function AdminUsersPage() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const filtered = MOCK_USERS.filter(u => {
    const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'All' || u.role === roleFilter.toLowerCase();
    return matchSearch && matchRole;
  });

  const roleColor = { student: 'blue', company: 'purple', admin: 'red' };

  return (
    <>
      <Topbar title="Users Management">
        <Button size="sm">+ Add User</Button>
      </Topbar>
      <PageContent>
        <div className="flex gap-3 mb-5">
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 h-9 w-64">
            <span className="text-slate-400 text-sm">🔍</span>
            <input className="flex-1 text-sm outline-none bg-transparent placeholder-slate-400" placeholder="Search users..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
            {['All', 'Student', 'Company', 'Admin'].map(r => (
              <button key={r} onClick={() => setRoleFilter(r)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${roleFilter === r ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{r}</button>
            ))}
          </div>
          <div className="ml-auto text-xs text-slate-400 self-center">{filtered.length} users</div>
        </div>
        <Card noPad>
          <Table headers={['User', 'Role', 'City', 'Joined', 'Status', 'Actions']}>
            {filtered.map(u => (
              <Tr key={u.id}>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                      {u.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                    </div>
                    <div><div className="font-semibold">{u.name}</div><div className="text-xs text-slate-400">{u.email}</div></div>
                  </div>
                </Td>
                <Td><Badge color={roleColor[u.role]}>{u.role.charAt(0).toUpperCase() + u.role.slice(1)}</Badge></Td>
                <Td className="text-slate-500">{u.city}</Td>
                <Td className="text-slate-400">{u.joined}</Td>
                <Td><Badge color={u.active ? 'green' : 'red'}>{u.active ? 'Active' : 'Suspended'}</Badge></Td>
                <Td>
                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm">Manage</Button>
                    <Button variant={u.active ? 'danger' : 'success'} size="sm">{u.active ? 'Suspend' : 'Activate'}</Button>
                  </div>
                </Td>
              </Tr>
            ))}
          </Table>
        </Card>
      </PageContent>
    </>
  );
}

// ─── Companies ────────────────────────────────────────────────────────────────
const MOCK_COMPANIES = [
  { id: '1', name: 'Tech Solutions', city: 'Casablanca', offers: 12, hired: 24, verified: true, status: 'active' },
  { id: '2', name: 'OCP Group', city: 'Khouribga', offers: 8, hired: 45, verified: true, status: 'active' },
  { id: '3', name: 'Innoatech', city: 'Casablanca', offers: 3, hired: 0, verified: false, status: 'pending' },
  { id: '4', name: 'Maroc Telecom', city: 'Rabat', offers: 15, hired: 38, verified: true, status: 'active' },
  { id: '5', name: 'InnoGate', city: 'Rabat', offers: 0, hired: 0, verified: false, status: 'pending' },
];

export function AdminCompaniesPage() {
  return (
    <>
      <Topbar title="Companies Management" />
      <PageContent>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <StatCard icon="🏢" label="Total Companies" value="523" delta="↑ 8 new this month" iconBg="bg-blue-50" />
          <StatCard icon="✅" label="Verified" value="489" delta="93% verification rate" iconBg="bg-green-50" />
          <StatCard icon="⏳" label="Pending Review" value="34" delta="Needs attention" iconBg="bg-amber-50" />
        </div>
        <Card noPad>
          <Table headers={['Company', 'City', 'Active Offers', 'Total Hired', 'Status', 'Actions']}>
            {MOCK_COMPANIES.map(c => (
              <Tr key={c.id}>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-sm">🏢</div>
                    <span className="font-semibold">{c.name}</span>
                  </div>
                </Td>
                <Td className="text-slate-500">{c.city}</Td>
                <Td><Badge color="blue">{c.offers}</Badge></Td>
                <Td className="font-semibold">{c.hired}</Td>
                <Td>
                  {c.verified
                    ? <Badge color="green">✓ Verified</Badge>
                    : <Badge color="amber">Pending</Badge>}
                </Td>
                <Td>
                  {c.status === 'pending'
                    ? <div className="flex gap-2"><Button variant="success" size="sm">Approve</Button><Button variant="danger" size="sm">Reject</Button></div>
                    : <div className="flex gap-2"><Button variant="secondary" size="sm">View</Button><Button variant="danger" size="sm">Suspend</Button></div>}
                </Td>
              </Tr>
            ))}
          </Table>
        </Card>
      </PageContent>
    </>
  );
}

// ─── Offers Moderation ────────────────────────────────────────────────────────
const catColor = { IT: 'blue', Marketing: 'amber', Finance: 'green', Industry: 'purple', Other: 'slate' };

export function AdminModerationPage() {
  const [tab, setTab] = useState('pending');
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);
  const [notification, setNotification] = useState(null);

  // Fetch offers based on tab
  useEffect(() => {
    fetchOffers();
  }, [tab]);

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/admin/offers/${tab === 'pending' ? 'pending' : ''}`);
      setOffers(data.offers || []);
    } catch (err) {
      console.error('Error fetching offers:', err);
      showNotification('Error fetching offers', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleApprove = async (offerId) => {
    if (!confirm('Are you sure you want to approve this offer?')) return;
    
    try {
      setActionLoading(offerId);
      await api.put(`/admin/offers/${offerId}/moderate`, { status: 'active' });
      setOffers(offers.filter(o => o._id !== offerId));
      showNotification('Offer approved successfully!');
      // Refresh stats
      fetchOffers();
    } catch (err) {
      console.error('Error approving offer:', err);
      showNotification('Error approving offer', 'error');
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (offerId) => {
    const reason = prompt('Enter rejection reason (optional):');
    if (reason === null) return; // User cancelled
    
    try {
      setActionLoading(offerId);
      await api.put(`/admin/offers/${offerId}/moderate`, { status: 'rejected', reason });
      setOffers(offers.filter(o => o._id !== offerId));
      showNotification('Offer rejected successfully!');
      // Refresh stats
      fetchOffers();
    } catch (err) {
      console.error('Error rejecting offer:', err);
      showNotification('Error rejecting offer', 'error');
    } finally {
      setActionLoading(null);
    }
  };

  const handleView = (offer) => {
    setSelectedOffer(offer);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} mins ago`;
    if (diffHours < 24) return `${diffHours} hrs ago`;
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <>
      <Topbar title="Offers Moderation" />
      <PageContent>
        {/* Notification */}
        {notification && (
          <div className={`mb-4 px-4 py-3 rounded-lg text-sm font-semibold ${
            notification.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' :
            'bg-red-50 text-red-700 border border-red-200'
          }`}>
            {notification.message}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit mb-5">
          {['pending', 'approved', 'rejected'].map(val => (
            <button key={val} onClick={() => setTab(val)}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all ${
                tab === val ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}>
              {val.charAt(0).toUpperCase() + val.slice(1)} ({offers.length})
            </button>
          ))}
        </div>

        {/* Table */}
        <Card noPad>
          {loading ? (
            <div className="p-8 text-center text-slate-500">Loading offers...</div>
          ) : offers.length === 0 ? (
            <div className="p-8 text-center text-slate-500">No {tab} offers found</div>
          ) : (
            <Table headers={['Job Title', 'Company', 'Submitted', 'Category', 'Actions']}>
              {offers.map(o => (
                <Tr key={o._id}>
                  <Td>
                    <div className="font-semibold">{o.title}</div>
                    <div className="text-xs text-slate-400">{o.city} · {o.type}</div>
                  </Td>
                  <Td className="font-medium">{o.company?.companyName || 'Unknown'}</Td>
                  <Td className="text-slate-400">{formatDate(o.createdAt)}</Td>
                  <Td><Badge color={catColor[o.category] || 'blue'}>{o.category || 'Other'}</Badge></Td>
                  <Td>
                    <div className="flex gap-2">
                      {tab === 'pending' && (
                        <>
                          <Button 
                            variant="success" 
                            size="sm" 
                            onClick={() => handleApprove(o._id)}
                            disabled={actionLoading === o._id}
                          >
                            {actionLoading === o._id ? '...' : '✓ Approve'}
                          </Button>
                          <Button 
                            variant="danger" 
                            size="sm" 
                            onClick={() => handleReject(o._id)}
                            disabled={actionLoading === o._id}
                          >
                            {actionLoading === o._id ? '...' : '✕ Reject'}
                          </Button>
                        </>
                      )}
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        onClick={() => handleView(o)}
                      >
                        View
                      </Button>
                    </div>
                  </Td>
                </Tr>
              ))}
            </Table>
          )}
        </Card>
      </PageContent>

      {/* View Modal */}
      {selectedOffer && (
        <OfferViewModal 
          offer={selectedOffer} 
          onClose={() => setSelectedOffer(null)} 
        />
      )}
    </>
  );
}

// ─── Admin Analytics ──────────────────────────────────────────────────────────
export function AdminAnalyticsPage() {
  const handleDownloadPDF = (reportType) => {
    console.log('Downloading PDF for:', reportType);
    
    switch (reportType) {
      case 'Monthly Summary':
        generateMonthlySummaryPDF();
        break;
      case 'User Growth Report':
        generateUserGrowthPDF();
        break;
      case 'Hiring Success Report':
        generateHiringSuccessPDF();
        break;
      default:
        console.error('Unknown report type:', reportType);
    }
  };

  return (
    <>
      <Topbar title="Analytics & Reports" />
      <PageContent>
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard icon="📈" label="Monthly Growth" value="+24%" delta="Best month this year" iconBg="bg-blue-50" />
          <StatCard icon="🤝" label="Successful Hires" value="340" delta="↑ 28 this month" iconBg="bg-green-50" />
          <StatCard icon="⏱️" label="Avg Time to Hire" value="12 days" delta="↓ 3 days faster" iconBg="bg-amber-50" />
          <StatCard icon="⭐" label="Platform Score" value="4.8/5" delta="1,240 reviews" iconBg="bg-purple-50" />
        </div>

        <div className="grid grid-cols-3 gap-5 mb-5">
          {[
            { title: 'Top Cities', items: [['Casablanca', 62, 'bg-blue-400'], ['Rabat', 18, 'bg-teal-400'], ['Marrakech', 12, 'bg-purple-400'], ['Other', 8, 'bg-slate-300']] },
            { title: 'Top Sectors', items: [['IT & Web', 45, 'bg-blue-400'], ['Industry', 25, 'bg-amber-400'], ['Finance', 18, 'bg-green-400'], ['Marketing', 12, 'bg-purple-400']] },
            { title: 'User Breakdown', items: [['Students', 95, 'bg-blue-400'], ['Companies', 4, 'bg-teal-400'], ['Admins', 1, 'bg-purple-400']] },
          ].map(section => (
            <Card noPad key={section.title}>
              <CardHeader title={section.title} />
              <div className="p-5 space-y-3">
                {section.items.map(([label, pct, color]) => (
                  <div key={label}>
                    <div className="flex justify-between mb-1"><span className="text-xs font-medium">{label}</span><span className="text-xs text-slate-400">{pct}%</span></div>
                    <div className="bg-slate-100 h-2 rounded-full"><div className={`h-2 rounded-full ${color}`} style={{ width: pct + '%' }} /></div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-5">
          {[
            { icon: '📊', title: 'Monthly Summary', desc: 'Students, companies & applications overview' },
            { icon: '👥', title: 'User Growth Report', desc: 'Registration trends and demographics' },
            { icon: '🤝', title: 'Hiring Success Report', desc: 'Placement rates and company feedback' },
          ].map(r => (
            <Card key={r.title}>
              <div className="text-3xl mb-3">{r.icon}</div>
              <div className="font-bold text-sm mb-1">{r.title}</div>
              <div className="text-xs text-slate-400 mb-4">{r.desc}</div>
              <Button size="sm" className="w-full" onClick={() => handleDownloadPDF(r.title)}>Download PDF</Button>
            </Card>
          ))}
        </div>
      </PageContent>
    </>
  );
}

export default AdminUsersPage;

import { Link } from 'react-router-dom';
import { Topbar, PageContent, Card, Table, Tr, Td, Badge, StatusBadge, Button, Avatar, EmptyState } from '../../components/common';

// ─── Manage Offers ────────────────────────────────────────────────────────────
const MOCK_OFFERS = [
  { id: '1', title: 'Web Developer Intern', city: 'Casablanca', type: 'Internship', posted: 'Dec 10', apps: 45, status: 'active' },
  { id: '2', title: 'UI/UX Designer Intern', city: 'Casablanca', type: 'Internship', posted: 'Dec 8', apps: 32, status: 'active' },
  { id: '3', title: 'IT Support Intern', city: 'Casablanca', type: 'Internship', posted: 'Dec 5', apps: 20, status: 'active' },
  { id: '4', title: 'Backend Developer', city: 'Casablanca', type: 'Full-time', posted: 'Nov 28', apps: 59, status: 'closed' },
];

export function ManageOffersPage() {
  return (
    <>
      <Topbar title="Manage Offers">
        <Link to="/company/post-offer"><Button size="sm">+ New Offer</Button></Link>
      </Topbar>
      <PageContent>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
            <div className="font-display text-3xl font-extrabold text-blue-600 mb-0.5">12</div>
            <div className="text-xs text-slate-500">Total Offers</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
            <div className="font-display text-3xl font-extrabold text-green-600 mb-0.5">10</div>
            <div className="text-xs text-slate-500">Active</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
            <div className="font-display text-3xl font-extrabold text-slate-400 mb-0.5">2</div>
            <div className="text-xs text-slate-500">Closed</div>
          </div>
        </div>
        <Card noPad>
          <Table headers={['Position', 'Type', 'Posted', 'Applications', 'Status', 'Actions']}>
            {MOCK_OFFERS.map(o => (
              <Tr key={o.id}>
                <Td><div className="font-semibold">{o.title}</div><div className="text-xs text-slate-400">{o.city}</div></Td>
                <Td>{o.type}</Td>
                <Td className="text-slate-400">{o.posted}</Td>
                <Td><Badge color="blue">{o.apps}</Badge></Td>
                <Td><StatusBadge status={o.status} /></Td>
                <Td>
                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm">Edit</Button>
                    {o.status === 'closed'
                      ? <Button variant="success" size="sm">Reopen</Button>
                      : <Button variant="danger" size="sm">Close</Button>}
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

// ─── Search Students ──────────────────────────────────────────────────────────
const MOCK_STUDENTS = [
  { id: '1', name: 'Yassine El Amrani', spec: 'Web Development', city: 'Casablanca', skills: ['HTML', 'CSS', 'JS', 'React'], avail: 'Immediately', initials: 'YA', color: 'bg-blue-100 text-blue-600' },
  { id: '2', name: 'Fatima Zahra', spec: 'Graphic Design', city: 'Casablanca', skills: ['Figma', 'Adobe XD', 'UI/UX'], avail: 'In 2 weeks', initials: 'FZ', color: 'bg-teal-100 text-teal-600' },
  { id: '3', name: 'Omar Berlarbi', spec: 'IT Support', city: 'Casablanca', skills: ['Linux', 'Networks', 'Windows'], avail: 'Immediately', initials: 'OB', color: 'bg-purple-100 text-purple-600' },
  { id: '4', name: 'Karim Alaoui', spec: 'Electromécanique', city: 'Khouribga', skills: ['PLC', 'AutoCAD', 'Maintenance'], avail: 'Immediately', initials: 'KA', color: 'bg-amber-100 text-amber-600' },
  { id: '5', name: 'Sara Benali', spec: 'Comptabilité', city: 'Rabat', skills: ['Excel', 'SAP', 'Accounting'], avail: 'In 1 month', initials: 'SB', color: 'bg-green-100 text-green-600' },
  { id: '6', name: 'Mehdi Tazi', spec: 'Développement Web', city: 'Casablanca', skills: ['Python', 'Django', 'PostgreSQL'], avail: 'Immediately', initials: 'MT', color: 'bg-red-100 text-red-600' },
];

export function SearchStudentsPage() {
  return (
    <>
      <Topbar title="Search Students">
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 h-9 w-56">
          <span className="text-slate-400 text-sm">🔍</span>
          <input className="flex-1 text-sm outline-none bg-transparent placeholder-slate-400" placeholder="Search students..." />
        </div>
      </Topbar>
      <PageContent>
        <div className="flex gap-3 mb-6">
          <select className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-600 outline-none">
            <option>All Skills</option><option>JavaScript</option><option>AutoCAD</option>
          </select>
          <select className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-600 outline-none">
            <option>All Cities</option><option>Casablanca</option><option>Rabat</option>
          </select>
          <select className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-600 outline-none">
            <option>All Specializations</option><option>Informatique</option><option>Électromécanique</option>
          </select>
          <div className="ml-auto text-xs text-slate-400 self-center">{MOCK_STUDENTS.length} students found</div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {MOCK_STUDENTS.map(s => (
            <div key={s.id} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="flex items-start gap-3 mb-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${s.color}`}>{s.initials}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm text-slate-900">{s.name}</div>
                  <div className="text-xs text-slate-500">{s.spec} · {s.city}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {s.skills.map(sk => <span key={sk} className="bg-slate-100 text-slate-500 text-[11px] font-semibold px-2 py-0.5 rounded-md">{sk}</span>)}
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <div className="text-[11px] text-slate-400">✅ Available {s.avail}</div>
                <Button size="sm">Contact</Button>
              </div>
            </div>
          ))}
        </div>
      </PageContent>
    </>
  );
}

// ─── Company Applications ─────────────────────────────────────────────────────
const MOCK_COMPANY_APPS = [
  { id: '1', name: 'Yassine El Amrani', spec: 'Web Dev', position: 'Web Developer Intern', time: '2 min ago', initials: 'YA', color: 'bg-blue-100 text-blue-600', status: 'pending' },
  { id: '2', name: 'Fatima Zahra', spec: 'UI/UX', position: 'UI/UX Designer Intern', time: '15 min ago', initials: 'FZ', color: 'bg-teal-100 text-teal-600', status: 'reviewed' },
  { id: '3', name: 'Omar Berlarbi', spec: 'IT', position: 'IT Support Intern', time: '1 hr ago', initials: 'OB', color: 'bg-purple-100 text-purple-600', status: 'shortlisted' },
  { id: '4', name: 'Karim Alaoui', spec: 'Elec', position: 'Web Developer Intern', time: '2 hr ago', initials: 'KA', color: 'bg-amber-100 text-amber-600', status: 'interview' },
  { id: '5', name: 'Sara Benali', spec: 'Finance', position: 'IT Support Intern', time: '3 hr ago', initials: 'SB', color: 'bg-green-100 text-green-600', status: 'accepted' },
];

export function CompanyApplicationsPage() {
  return (
    <>
      <Topbar title="Applications Received" />
      <PageContent>
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit mb-5">
          {['All (156)', 'New (8)', 'Shortlisted (12)', 'Interview (6)', 'Rejected (20)'].map(t => (
            <button key={t} className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all ${t.startsWith('All') ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{t}</button>
          ))}
        </div>
        <Card noPad>
          <Table headers={['Student', 'Position', 'Applied', 'Status', 'Actions']}>
            {MOCK_COMPANY_APPS.map(app => (
              <Tr key={app.id}>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${app.color}`}>{app.initials}</div>
                    <div><div className="font-semibold">{app.name}</div><div className="text-xs text-slate-400">{app.spec}</div></div>
                  </div>
                </Td>
                <Td>{app.position}</Td>
                <Td className="text-slate-400">{app.time}</Td>
                <Td><StatusBadge status={app.status} /></Td>
                <Td>
                  <div className="flex gap-2">
                    <Button variant="success" size="sm">Accept</Button>
                    <Button variant="danger" size="sm">Reject</Button>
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

export default ManageOffersPage;

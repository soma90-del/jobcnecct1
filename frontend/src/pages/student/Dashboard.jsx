import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell, ClipboardList, Eye, Heart, MessageSquare, Building2, FileText, CheckCircle, Calendar, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { offersService, applicationsService } from '../../services/api';
import { StatCard, Card, CardHeader, Badge, Topbar, PageContent, Spinner } from '../../components/common';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [offers, setOffers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      offersService.getAll({ limit: 4 }),
      applicationsService.getMine()
    ]).then(([o, a]) => {
      setOffers(o.data.offers || []);
      setApplications(a.data.applications || []);
    }).catch(() => {
      // Use mock data if backend not running
      setOffers(MOCK_OFFERS);
      setApplications(MOCK_APPS);
    }).finally(() => setLoading(false));
  }, []);

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';
  const pending = applications.filter(a => a.status === 'pending').length;
  const interviews = applications.filter(a => a.status === 'interview').length;

  return (
    <>
      <Topbar title="Dashboard">
        <button className="relative w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-600">
          <Bell className="w-4 h-4" /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </button>
        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">{initials}</div>
      </Topbar>

      <PageContent>
        <div className="mb-6">
          <h1 className="font-display text-2xl font-extrabold text-slate-900">Welcome back, {user?.name?.split(' ')[0]}!</h1>
          <p className="text-slate-500 text-sm mt-1">OFPPT Student · {user?.city || 'Morocco'}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard icon={ClipboardList} label="Applications" value={applications.length || 12} delta="↑ 3 this week" iconBg="bg-blue-50" />
          <StatCard icon={Eye} label="Profile Views" value="89" delta="↑ 12 today" iconBg="bg-green-50" />
          <StatCard icon={Heart} label="Saved Jobs" value="7" delta="2 closing soon" iconBg="bg-amber-50" />
          <StatCard icon={MessageSquare} label="Messages" value="3" delta="3 unread" iconBg="bg-purple-50" />
        </div>

        <div className="grid grid-cols-3 gap-5">
          {/* Left column */}
          <div className="col-span-2 space-y-5">
            {/* Profile completion */}
            <div className="grid grid-cols-2 gap-5">
              <Card noPad>
                <CardHeader title="Profile Completion" action={<Link to="/student/profile" className="text-xs text-blue-600 font-medium hover:underline">Edit</Link>} />
                <div className="p-5 text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#E2E8F0" strokeWidth="8"/>
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#2563EB" strokeWidth="8"
                        strokeDasharray={`${(user?.profileComplete || 75) * 2.51} 251`} strokeLinecap="round"/>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center font-bold text-slate-900 text-lg">{user?.profileComplete || 75}%</div>
                  </div>
                  <p className="text-slate-500 text-xs mb-4">Complete your profile to increase your chances!</p>
                  <Link to="/student/profile" className="block w-full bg-blue-600 text-white text-xs font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors text-center">Complete Profile</Link>
                </div>
              </Card>

              <Card noPad>
                <CardHeader title="Your Skills" action={<Link to="/student/profile" className="text-xs text-blue-600 font-medium">View all</Link>} />
                <div className="p-5">
                  <div className="flex flex-wrap gap-2">
                    {(user?.skills?.length ? user.skills : ['AutoCAD','SolidWorks','PLC','Maintenance','Electricity','Teamwork']).map(s => (
                      <Badge key={s} color="blue">{s}</Badge>
                    ))}
                  </div>
                  <Link to="/student/profile" className="block w-full mt-4 border border-slate-200 text-slate-600 text-xs font-semibold py-1.5 rounded-lg hover:bg-slate-50 text-center transition-colors">+ Add Skill</Link>
                </div>
              </Card>
            </div>

            {/* Latest Opportunities */}
            <Card noPad>
              <CardHeader title="Latest Opportunities" action={<Link to="/student/opportunities" className="text-xs text-blue-600 font-medium hover:underline">View all</Link>} />
              {loading ? <Spinner /> : (
                <div>
                  {(offers.length ? offers : MOCK_OFFERS).map((offer, i) => (
                    <div key={offer._id || i} className="flex items-center gap-4 px-5 py-3.5 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-slate-200 flex items-center justify-center text-slate-600 flex-shrink-0"><Building2 className="w-5 h-5" /></div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm text-slate-900">{offer.title}</div>
                        <div className="text-xs text-slate-500">{offer.company?.companyName || offer.company} · {offer.city} · {offer.type}</div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="flex gap-1">
                          {(offer.skills || []).slice(0, 2).map(s => <span key={s} className="bg-slate-100 text-slate-500 text-[10px] font-semibold px-1.5 py-0.5 rounded">{s}</span>)}
                        </div>
                        <button className="bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">Apply</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* CV Upload */}
            <Card noPad>
              <CardHeader title="Upload Your CV" />
              <div className="p-5">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer group">
                  <div className="mb-2 flex justify-center"><FileText className="w-8 h-8 text-slate-400 group-hover:text-blue-500" /></div>
                  <div className="font-semibold text-sm text-slate-700 group-hover:text-blue-600">Drag & drop or click to upload</div>
                  <div className="text-xs text-slate-400 mt-1">PDF only · Max 5MB</div>
                  {user?.cv && <div className="mt-3 text-xs text-green-600 font-medium flex items-center justify-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> CV uploaded</div>}
                </div>
              </div>
            </Card>
          </div>

          {/* Right column */}
          <div className="space-y-5">
            {/* Messages */}
            <Card noPad>
              <CardHeader title="Messages" action={<Link to="/student/messages" className="text-xs text-blue-600 font-medium">View all</Link>} />
              <div>
                {MOCK_MESSAGES.map((m, i) => (
                  <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 cursor-pointer transition-colors">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${m.bg}`}>{m.initials}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-xs text-slate-800">{m.name}</div>
                      <div className="text-[11px] text-slate-400 truncate">{m.preview}</div>
                    </div>
                    <div className="text-[10px] text-slate-400 flex-shrink-0">{m.time}</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Notifications */}
            <Card noPad>
              <CardHeader title="Notifications" action={<span className="text-xs text-blue-600 font-medium cursor-pointer">View all</span>} />
              <div className="p-4 space-y-3">
                {MOCK_NOTIFS.map((n, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${n.bg}`}><n.icon className="w-4 h-4" /></div>
                    <div>
                      <div className="text-xs text-slate-700 leading-snug">{n.text}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recommended */}
            <Card noPad>
              <CardHeader title="Recommended For You" />
              <div className="p-4">
                <div className="flex items-center gap-3 py-2">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-slate-600"><Zap className="w-4 h-4" /></div>
                  <div className="flex-1">
                    <div className="font-semibold text-xs text-slate-800">Junior Electromechanics</div>
                    <div className="text-[11px] text-slate-400">Tech Solutions · Casablanca</div>
                  </div>
                  <button className="bg-blue-600 text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg hover:bg-blue-700 transition-colors">Apply</button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </PageContent>
    </>
  );
}

// Mock data for when backend isn't running
const MOCK_OFFERS = [
  { _id: '1', title: 'Web Developer Intern', company: { companyName: 'Tech Solutions' }, city: 'Casablanca', type: 'Internship', skills: ['HTML', 'CSS', 'JavaScript'] },
  { _id: '2', title: 'Junior IT Support', company: { companyName: 'Maroc Telecom' }, city: 'Rabat', type: 'Full-time', skills: ['IT Support', 'Networks'] },
  { _id: '3', title: 'Data Analyst Intern', company: { companyName: 'Deloitte' }, city: 'Casablanca', type: 'Internship', skills: ['Excel', 'Power BI'] },
  { _id: '4', title: 'Electromechanics Tech', company: { companyName: 'OCP Group' }, city: 'Khouribga', type: 'Full-time', skills: ['PLC', 'AutoCAD'] }
];
const MOCK_APPS = [{ status: 'pending' }, { status: 'interview' }, { status: 'accepted' }];
const MOCK_MESSAGES = [
  { initials: 'TS', name: 'Tech Solutions', preview: "We're interested in your profile...", time: '10:30', bg: 'bg-blue-100 text-blue-600' },
  { initials: 'IN', name: 'Innoatech', preview: 'Thank you for your application!', time: 'Yesterday', bg: 'bg-green-100 text-green-600' },
  { initials: 'OC', name: 'OCP Group', preview: 'Can we schedule an interview?', time: '2 days', bg: 'bg-purple-100 text-purple-600' }
];
const MOCK_NOTIFS = [
  { icon: CheckCircle, bg: 'bg-blue-50', text: 'Your application was viewed by Tech Solutions', time: '10 minutes ago' },
  { icon: Bell, bg: 'bg-green-50', text: 'New opportunity matches your profile', time: '2 hours ago' },
  { icon: Calendar, bg: 'bg-amber-50', text: 'Interview scheduled for Web Developer role', time: '1 day ago' }
];

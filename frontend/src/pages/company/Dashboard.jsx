import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Bell, ClipboardList, Mail, MessageSquare, Eye, Plus, Building2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Topbar, PageContent, StatCard, Card, CardHeader, Badge, StatusBadge, Avatar, Button, Spinner } from '../../components/common';

const MOCK_RECENT_APPS = [
  { name: 'Yassine El Amrani', role: 'Web Developer Intern', time: '2 min ago', initials: 'YA', color: 'bg-blue-100 text-blue-600', status: 'new' },
  { name: 'Fatima Zahra', role: 'UI/UX Designer Intern', time: '15 min ago', initials: 'FZ', color: 'bg-teal-100 text-teal-600', status: 'review' },
  { name: 'Omar Berlarbi', role: 'IT Support Intern', time: '1 hour ago', initials: 'OB', color: 'bg-purple-100 text-purple-600', status: 'shortlisted' },
];

const CHART_DATA = [
  { month: 'Jan', val: 30 }, { month: 'Feb', val: 50 }, { month: 'Mar', val: 40 },
  { month: 'Apr', val: 70 }, { month: 'May', val: 60 }, { month: 'Jun', val: 80 }
];

function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.val));
  return (
    <div>
      <div className="flex items-end gap-2 h-28">
        {data.map(d => (
          <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-[10px] text-slate-400 font-medium">{d.val}</span>
            <div className="w-full bg-blue-100 rounded-t-md hover:bg-blue-400 transition-colors cursor-pointer"
              style={{ height: `${(d.val / max) * 80}px` }} />
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-1">
        {data.map(d => <div key={d.month} className="flex-1 text-center text-[10px] text-slate-400">{d.month}</div>)}
      </div>
    </div>
  );
}

export default function CompanyDashboard() {
  const { user } = useAuth();

  return (
    <>
      <Topbar title="Dashboard">
        <Link to="/company/post-offer">
          <Button size="sm" icon={Plus}>Post New Offer</Button>
        </Link>
        <button className="relative w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-600">
          <Bell className="w-4 h-4" /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </button>
      </Topbar>

      <PageContent>
        <div className="mb-6">
          <h1 className="font-display text-2xl font-extrabold text-slate-900">Welcome back, Tech Solutions!</h1>
          <p className="text-slate-500 text-sm mt-1">Let's find the best talent.</p>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard icon={ClipboardList} label="Offers Posted" value="12" delta="↑ 2 this month" iconBg="bg-blue-50" />
          <StatCard icon={Mail} label="Applications" value="156" delta="↑ 18 this week" iconBg="bg-green-50" />
          <StatCard icon={MessageSquare} label="Active Chats" value="28" delta="↑ 5 today" iconBg="bg-amber-50" />
          <StatCard icon={Eye} label="Profile Views" value="3.2K" delta="↑ 12% this month" iconBg="bg-purple-50" />
        </div>

        <div className="grid grid-cols-3 gap-5">
          {/* Left (2 cols) */}
          <div className="col-span-2 space-y-5">
            {/* Recent Offers */}
            <Card noPad>
              <CardHeader title="Recent Offers" action={<Link to="/company/offers" className="text-xs text-blue-600 font-medium hover:underline">View all</Link>} />
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      {['Position', 'Type', 'Applications', 'Status'].map(h => (
                        <th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wider px-5 py-3 border-b border-slate-100 bg-slate-50">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { title: 'Web Developer Intern', type: 'Internship', apps: 45 },
                      { title: 'UI/UX Designer Intern', type: 'Internship', apps: 32 },
                      { title: 'IT Support Intern', type: 'Internship', apps: 20 },
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3 font-semibold text-sm">{row.title}</td>
                        <td className="px-5 py-3 text-sm text-slate-500">{row.type}</td>
                        <td className="px-5 py-3"><Badge color="blue">{row.apps}</Badge></td>
                        <td className="px-5 py-3"><Badge color="green">Active</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Chart */}
            <Card noPad>
              <CardHeader title="Applications Overview (Last 6 Months)" />
              <div className="p-5"><BarChart data={CHART_DATA} /></div>
            </Card>
          </div>

          {/* Right (1 col) */}
          <div className="space-y-5">
            {/* Recent Applications */}
            <Card noPad>
              <CardHeader title="Recent Applications" action={<Link to="/company/applications" className="text-xs text-blue-600 font-medium">View all</Link>} />
              <div>
                {MOCK_RECENT_APPS.map((app, i) => (
                  <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${app.color}`}>{app.initials}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-xs text-slate-800">{app.name}</div>
                      <div className="text-[11px] text-slate-400 truncate">{app.role} · {app.time}</div>
                    </div>
                    <Badge color={app.status === 'new' ? 'blue' : app.status === 'review' ? 'amber' : 'green'}>
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Search Students */}
            <Card noPad>
              <CardHeader title="Search Students" />
              <div className="p-4 space-y-3">
                {[
                  { label: 'Skills', placeholder: 'e.g. JavaScript, AutoCAD' },
                  { label: 'Diploma', placeholder: 'e.g. TS Électromécanique' },
                  { label: 'Location', placeholder: 'e.g. Casablanca' },
                ].map(f => (
                  <div key={f.label}>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">{f.label}</label>
                    <input className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-blue-400" placeholder={f.placeholder} />
                  </div>
                ))}
                <Link to="/company/students" className="block w-full bg-blue-600 text-white text-xs font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors text-center mt-1">
                  🔍 Search Students
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </PageContent>
    </>
  );
}

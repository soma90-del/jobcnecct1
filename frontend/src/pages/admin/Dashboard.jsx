import { useState, useEffect } from 'react';
import { Users, Building2, ClipboardList, Mail, User, CheckCircle, AlertCircle, Download } from 'lucide-react';
import { adminService } from '../../services/api';
import { Topbar, PageContent, StatCard, Card, CardHeader, Badge, Button } from '../../components/common';

const SIGNUPS = [
  { month: 'Jan', students: 800, companies: 40 },
  { month: 'Feb', students: 1200, companies: 65 },
  { month: 'Mar', students: 1000, companies: 55 },
  { month: 'Apr', students: 1800, companies: 90 },
  { month: 'May', students: 1500, companies: 75 },
  { month: 'Jun', students: 2000, companies: 110 },
];

function StackedBar({ data }) {
  const max = Math.max(...data.map(d => d.students + d.companies));
  return (
    <div>
      <div className="flex gap-4 mb-3 text-xs">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-400 inline-block" />Students</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-teal-400 inline-block" />Companies</span>
      </div>
      <div className="flex items-end gap-2 h-32">
        {data.map(d => {
          const total = d.students + d.companies;
          const totalH = Math.round((total / max) * 112);
          const studH = Math.round((d.students / total) * totalH);
          const compH = totalH - studH;
          return (
            <div key={d.month} className="flex-1 flex flex-col items-stretch">
              <div className="bg-teal-200 rounded-t-md hover:bg-teal-400 transition-colors" style={{ height: compH + 'px' }} />
              <div className="bg-blue-400 hover:bg-blue-500 transition-colors" style={{ height: studH + 'px' }} />
            </div>
          );
        })}
      </div>
      <div className="flex gap-2 mt-1">
        {data.map(d => <div key={d.month} className="flex-1 text-center text-[10px] text-slate-400">{d.month}</div>)}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    adminService.getStats().then(res => setStats(res.data.stats)).catch(() => {});
  }, []);

  return (
    <>
      <Topbar title="Admin Dashboard">
        <select className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-600 outline-none">
          <option>This Month</option><option>Last Month</option><option>This Year</option>
        </select>
        <Button variant="secondary" size="sm" icon={Download}>Export Report</Button>
      </Topbar>
      <PageContent>
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard icon={Users} label="Total Students" value={stats?.totalStudents?.toLocaleString() || '10,245'} delta="↑ +10.5% last month" iconBg="bg-blue-50" />
          <StatCard icon={Building2} label="Total Companies" value={stats?.totalCompanies?.toLocaleString() || '523'} delta="↑ +8.2% last month" iconBg="bg-green-50" />
          <StatCard icon={ClipboardList} label="Active Offers" value={stats?.activeOffers?.toLocaleString() || '1,256'} delta="↑ +43.2% last month" iconBg="bg-amber-50" />
          <StatCard icon={Mail} label="Total Applications" value={stats?.totalApplications?.toLocaleString() || '8,945'} delta="↑ +41.7% last month" iconBg="bg-purple-50" />
        </div>

        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 space-y-5">
            <Card noPad>
              <CardHeader title="Platform Signups — Last 6 Months" />
              <div className="p-5"><StackedBar data={SIGNUPS} /></div>
            </Card>

            <Card noPad>
              <CardHeader title="Recent Platform Activity" />
              <div className="divide-y divide-slate-100">
                {[
                  { icon: User, bg: 'bg-green-50', text: 'Yassine El Amrani applied for Web Developer Intern at Tech Solutions', time: '2 minutes ago' },
                  { icon: Building2, bg: 'bg-blue-50', text: 'Tech Solutions posted a new offer: UI/UX Designer Intern', time: '15 minutes ago' },
                  { icon: CheckCircle, bg: 'bg-teal-50', text: 'Innoatech company registration approved', time: '1 hour ago' },
                  { icon: AlertCircle, bg: 'bg-amber-50', text: 'OCP Group updated their company profile', time: '2 hours ago' },
                  { icon: Mail, bg: 'bg-purple-50', text: '45 new applications received across all offers today', time: '3 hours ago' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 px-5 py-3.5">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${item.bg} text-slate-600`}><item.icon className="w-4 h-4" /></div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-slate-700 leading-snug">{item.text}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{item.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-5">
            <Card noPad>
              <CardHeader title="Pending Approvals" action={<Badge color="amber">2</Badge>} />
              <div className="divide-y divide-slate-100">
                {[
                  { initials: 'IN', name: 'Innoatech', desc: 'Company registration · Casablanca · 2 days ago', color: 'bg-teal-100 text-teal-600' },
                  { initials: 'IG', name: 'InnoGate', desc: 'Company registration · Rabat · 3 days ago', color: 'bg-purple-100 text-purple-600' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 px-4 py-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${item.color}`}>{item.initials}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-xs">{item.name}</div>
                      <div className="text-[11px] text-slate-400 leading-snug">{item.desc}</div>
                    </div>
                    <div className="flex gap-1 flex-shrink-0">
                      <button className="w-7 h-7 bg-green-100 text-green-600 rounded-lg text-sm hover:bg-green-200 transition-colors">✓</button>
                      <button className="w-7 h-7 bg-red-100 text-red-500 rounded-lg text-sm hover:bg-red-200 transition-colors">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card noPad>
              <CardHeader title="Quick Actions" />
              <div className="p-4 space-y-2">
                {[
                  { icon: '👤', label: 'Add New Admin' },
                  { icon: '🏷️', label: 'Manage Categories' },
                  { icon: '📊', label: 'Export Reports' },
                  { icon: '⚙️', label: 'System Settings' },
                ].map((a, i) => (
                  <button key={i} className="w-full flex items-center gap-3 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors text-left">
                    <span>{a.icon}</span>{a.label}
                  </button>
                ))}
              </div>
            </Card>

            <Card noPad>
              <CardHeader title="Platform Health" />
              <div className="p-4 space-y-2.5">
                {[
                  ['Uptime', '99.9%', 'text-green-600'],
                  ['API Response', '120ms', 'text-green-600'],
                  ['Errors (24h)', '3', 'text-amber-500'],
                  ['DB Health', 'Healthy', 'text-green-600'],
                  ['Storage', '42% used', 'text-blue-600'],
                ].map(([label, val, color]) => (
                  <div key={label} className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">{label}</span>
                    <span className={`font-semibold ${color}`}>{val}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </PageContent>
    </>
  );
}

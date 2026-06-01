import { Topbar, PageContent, StatCard, Card, CardHeader } from '../../components/common';

const CHART_DATA = [
  { month: 'Jan', apps: 25, views: 120 },
  { month: 'Feb', apps: 40, views: 200 },
  { month: 'Mar', apps: 35, views: 180 },
  { month: 'Apr', apps: 60, views: 310 },
  { month: 'May', apps: 55, views: 280 },
  { month: 'Jun', apps: 75, views: 390 },
];

function DualBar({ data }) {
  const maxApps = Math.max(...data.map(d => d.apps));
  const maxViews = Math.max(...data.map(d => d.views));
  return (
    <div>
      <div className="flex gap-4 mb-3 text-xs">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-400 inline-block" />Applications</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-300 inline-block" />Profile Views</span>
      </div>
      <div className="flex items-end gap-3 h-32">
        {data.map(d => (
          <div key={d.month} className="flex-1 flex items-end gap-0.5">
            <div className="flex-1 bg-blue-400 rounded-t hover:bg-blue-500 transition-colors" style={{ height: `${(d.apps / maxApps) * 100}px` }} title={`Apps: ${d.apps}`} />
            <div className="flex-1 bg-green-200 rounded-t hover:bg-green-300 transition-colors" style={{ height: `${(d.views / maxViews) * 100}px` }} title={`Views: ${d.views}`} />
          </div>
        ))}
      </div>
      <div className="flex gap-3 mt-1">
        {data.map(d => <div key={d.month} className="flex-1 text-center text-[10px] text-slate-400">{d.month}</div>)}
      </div>
    </div>
  );
}

function ProgressBar({ label, pct, color }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium">{label}</span>
        <span className={`text-sm font-bold ${color}`}>{pct}%</span>
      </div>
      <div className="bg-slate-100 rounded-full h-2">
        <div className={`h-2 rounded-full transition-all ${color.replace('text-', 'bg-')}`} style={{ width: pct + '%' }} />
      </div>
    </div>
  );
}

export default function CompanyAnalytics() {
  return (
    <>
      <Topbar title="Analytics" />
      <PageContent>
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard icon="📊" label="Total Views" value="12.4K" delta="↑ 18% this month" iconBg="bg-blue-50" />
          <StatCard icon="✅" label="Hired" value="24" delta="↑ 4 this month" iconBg="bg-green-50" />
          <StatCard icon="📈" label="Conversion Rate" value="15%" delta="↑ 2% vs last month" iconBg="bg-amber-50" />
          <StatCard icon="⏱️" label="Avg Response" value="4hrs" delta="↓ 30min faster" iconBg="bg-purple-50" />
        </div>

        <div className="grid grid-cols-2 gap-5 mb-5">
          <Card noPad>
            <CardHeader title="Applications & Views (Last 6 Months)" />
            <div className="p-5"><DualBar data={CHART_DATA} /></div>
          </Card>
          <Card noPad>
            <CardHeader title="Offers by Type" />
            <div className="p-5">
              <ProgressBar label="Internships" pct={68} color="text-blue-600" />
              <ProgressBar label="Full-time" pct={22} color="text-green-600" />
              <ProgressBar label="Part-time" pct={10} color="text-amber-500" />
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-3 gap-5">
          <Card noPad>
            <CardHeader title="Top Applicant Cities" />
            <div className="p-5">
              {[['Casablanca', 58], ['Rabat', 22], ['Marrakech', 12], ['Fès', 8]].map(([city, pct]) => (
                <div key={city} className="mb-3">
                  <div className="flex justify-between mb-1"><span className="text-xs font-medium">{city}</span><span className="text-xs text-slate-400">{pct}%</span></div>
                  <div className="bg-slate-100 h-1.5 rounded-full"><div className="h-1.5 rounded-full bg-blue-400" style={{ width: pct + '%' }} /></div>
                </div>
              ))}
            </div>
          </Card>

          <Card noPad>
            <CardHeader title="Application Status Breakdown" />
            <div className="p-5">
              {[['Pending', 45, 'text-amber-500'], ['Reviewed', 30, 'text-blue-500'], ['Interview', 15, 'text-teal-500'], ['Hired', 10, 'text-green-500']].map(([label, pct, color]) => (
                <div key={label} className="flex items-center gap-3 mb-3">
                  <div className="text-xs font-medium w-20">{label}</div>
                  <div className="flex-1 bg-slate-100 h-2 rounded-full">
                    <div className={`h-2 rounded-full ${color.replace('text-', 'bg-')}`} style={{ width: pct + '%' }} />
                  </div>
                  <span className={`text-xs font-bold ${color} w-8 text-right`}>{pct}%</span>
                </div>
              ))}
            </div>
          </Card>

          <Card noPad>
            <CardHeader title="Most Popular Offers" />
            <div className="p-5 space-y-3">
              {[
                { title: 'Web Developer Intern', apps: 45 },
                { title: 'UI/UX Designer Intern', apps: 32 },
                { title: 'IT Support Intern', apps: 20 },
                { title: 'Backend Developer', apps: 59 },
              ].map((o, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-400 w-4">{i + 1}.</span>
                  <div className="flex-1 text-xs font-medium text-slate-700 truncate">{o.title}</div>
                  <span className="bg-blue-50 text-blue-600 text-[11px] font-bold px-2 py-0.5 rounded-full">{o.apps}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </PageContent>
    </>
  );
}

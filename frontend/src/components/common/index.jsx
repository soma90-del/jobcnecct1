import { Building2, MapPin, Heart as HeartIcon, Inbox } from 'lucide-react';

// ─── Button ──────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', className = '', icon: Icon, ...props }) {
  const base = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    primary:   'bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-200',
    secondary: 'bg-slate-100 text-slate-700 border border-slate-300 hover:bg-slate-200',
    ghost:     'bg-transparent border border-white/20 text-white hover:border-white/50 hover:bg-white/6',
    danger:    'bg-red-600 text-white hover:bg-red-700',
    success:   'bg-green-600 text-white hover:bg-green-700'
  };
  const sizes = { sm: 'px-3 py-1.5 text-xs gap-1.5', md: 'px-4 py-2 text-sm gap-2', lg: 'px-6 py-3 text-base gap-2' };
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </button>
  );
}

// ─── Input ───────────────────────────────────────────────────────────────────
export function Input({ label, error, className = '', ...props }) {
  return (
    <div className="w-full">
      {label && <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>}
      <input
        className={`w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-blue-400 focus:bg-white transition-all ${error ? 'border-red-400' : ''} ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ─── Select ──────────────────────────────────────────────────────────────────
export function Select({ label, children, className = '', ...props }) {
  return (
    <div className="w-full">
      {label && <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>}
      <select
        className={`w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-400 transition-all ${className}`}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

// ─── Card ────────────────────────────────────────────────────────────────────
export function Card({ children, className = '', noPad = false }) {
  return (
    <div className={`bg-white border border-slate-200 rounded-xl overflow-hidden ${className}`}>
      {noPad ? children : <div className="p-5">{children}</div>}
    </div>
  );
}

export function CardHeader({ title, action }) {
  return (
    <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
      <h3 className="text-sm font-bold text-slate-800">{title}</h3>
      {action}
    </div>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────
export function Badge({ children, color = 'blue', className = '' }) {
  const colors = {
    blue:   'bg-blue-50 text-blue-600',
    green:  'bg-green-50 text-green-600',
    red:    'bg-red-50 text-red-600',
    amber:  'bg-amber-50 text-amber-600',
    purple: 'bg-purple-50 text-purple-600',
    slate:  'bg-slate-100 text-slate-500',
    teal:   'bg-teal-50 text-teal-600'
  };
  return (
    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${colors[color]} ${className}`}>
      {children}
    </span>
  );
}

// ─── StatCard ────────────────────────────────────────────────────────────────
export function StatCard({ icon: Icon, label, value, delta, iconBg = 'bg-blue-50' }) {
  const isPos = delta && (delta.startsWith('↑') || delta.startsWith('+'));
  const isNeg = delta && (delta.startsWith('↓') || delta.startsWith('-'));
  const isEmoji = typeof Icon === 'string' && Icon.length <= 2;
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3.5 ${iconBg} text-slate-600`}>
        {Icon && (isEmoji ? <span className="text-2xl">{Icon}</span> : <Icon className="w-5 h-5" />)}
      </div>
      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</div>
      <div className="font-display text-2xl font-bold text-slate-900 mb-1">{value}</div>
      {delta && (
        <div className={`text-xs font-semibold ${isPos ? 'text-green-600' : isNeg ? 'text-red-500' : 'text-slate-400'}`}>
          {delta}
        </div>
      )}
    </div>
  );
}

// ─── Avatar ──────────────────────────────────────────────────────────────────
export function Avatar({ name = '', size = 'md', color = 'blue', src }) {
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-xl' };
  const colors = { blue: 'bg-blue-100 text-blue-600', teal: 'bg-teal-100 text-teal-600', purple: 'bg-purple-100 text-purple-600', green: 'bg-green-100 text-green-600', amber: 'bg-amber-100 text-amber-600' };
  if (src) return <img src={src} className={`${sizes[size]} rounded-full object-cover`} alt={name} />;
  return (
    <div className={`${sizes[size]} ${colors[color]} rounded-full flex items-center justify-center font-bold flex-shrink-0`}>
      {initials}
    </div>
  );
}

// ─── JobCard ─────────────────────────────────────────────────────────────────
export function JobCard({ offer, onApply, onSave, isSaved }) {
  const typeColor = { Internship: 'blue', 'Full-time': 'green', 'Part-time': 'amber' };
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-11 h-11 rounded-xl bg-blue-50 border border-slate-200 flex items-center justify-center flex-shrink-0 text-slate-600">
          {offer.company?.logo ? <img src={offer.company.logo} className="w-full h-full object-cover rounded-xl" alt="" /> : <Building2 className="w-5 h-5" />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-slate-900 text-sm mb-0.5 truncate">{offer.title}</div>
          <div className="text-slate-500 text-xs">{offer.company?.companyName} · {offer.city}</div>
        </div>
        <Badge color={typeColor[offer.type] || 'blue'}>{offer.type}</Badge>
      </div>
      {offer.skills?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {offer.skills.slice(0, 4).map(s => (
            <span key={s} className="bg-slate-100 text-slate-500 text-[11px] font-semibold px-2 py-0.5 rounded-md">{s}</span>
          ))}
        </div>
      )}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <div className="text-[11px] text-slate-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> {offer.city}</div>
        <div className="flex gap-2">
          {onSave && (
            <button onClick={(e) => { e.stopPropagation(); onSave(offer._id); }}
              className="text-slate-400 hover:text-red-500 hover:scale-110 transition-transform">
              <HeartIcon className={`w-5 h-5 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
          )}
          {onApply && (
            <Button size="sm" onClick={(e) => { e.stopPropagation(); onApply(offer._id); }}>
              Apply
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Topbar ──────────────────────────────────────────────────────────────────
export function Topbar({ title, children }) {
  return (
    <div className="bg-white border-b border-slate-200 px-7 h-14 flex items-center justify-between sticky top-0 z-40">
      <h2 className="font-display text-base font-bold text-slate-800">{title}</h2>
      <div className="flex items-center gap-3">{children}</div>
    </div>
  );
}

// ─── PageContent ─────────────────────────────────────────────────────────────
export function PageContent({ children }) {
  return <div className="p-7 fade-in">{children}</div>;
}

// ─── Spinner ─────────────────────────────────────────────────────────────────
export function Spinner() {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
    </div>
  );
}

// ─── EmptyState ──────────────────────────────────────────────────────────────
export function EmptyState({ icon: Icon = Inbox, title, subtitle }) {
  return (
    <div className="text-center py-16 px-4">
      <div className="mb-3 flex justify-center text-slate-300"><Icon className="w-12 h-12" /></div>
      <div className="font-bold text-slate-700 text-base mb-1">{title}</div>
      {subtitle && <div className="text-slate-400 text-sm">{subtitle}</div>}
    </div>
  );
}

// ─── Table ───────────────────────────────────────────────────────────────────
export function Table({ headers, children }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {headers.map(h => (
              <th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wider px-4 py-3 border-b border-slate-200 bg-slate-50">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Tr({ children }) {
  return <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">{children}</tr>;
}

export function Td({ children, className = '' }) {
  return <td className={`px-4 py-3 text-sm text-slate-700 ${className}`}>{children}</td>;
}

// ─── StatusBadge ─────────────────────────────────────────────────────────────
export function StatusBadge({ status }) {
  const map = {
    pending:     { color: 'amber', label: 'Pending' },
    reviewed:    { color: 'blue',  label: 'Reviewed' },
    shortlisted: { color: 'purple',label: 'Shortlisted' },
    interview:   { color: 'teal',  label: 'Interview' },
    accepted:    { color: 'green', label: 'Accepted' },
    rejected:    { color: 'red',   label: 'Rejected' },
    active:      { color: 'green', label: 'Active' },
    closed:      { color: 'slate', label: 'Closed' }
  };
  const s = map[status] || { color: 'slate', label: status };
  return <Badge color={s.color}>{s.label}</Badge>;
}

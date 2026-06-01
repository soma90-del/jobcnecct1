import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, User, Search, ClipboardList, MessageSquare, Heart, Settings, Building2, Plus, GraduationCap, Mail, TrendingUp, Users, Shield, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const studentNav = [
  { to: '/student', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/student/profile', label: 'My Profile', icon: User },
  { to: '/student/opportunities', label: 'Opportunities', icon: Search },
  { to: '/student/applications', label: 'Applications', icon: ClipboardList, badge: true },
  { to: '/student/messages', label: 'Messages', icon: MessageSquare, badge: true },
  { to: '/student/saved', label: 'Saved', icon: Heart },
  { to: '/student/settings', label: 'Settings', icon: Settings }
];

const companyNav = [
  { to: '/company', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/company/profile', label: 'Company Profile', icon: Building2 },
  { to: '/company/post-offer', label: 'Post an Offer', icon: Plus },
  { to: '/company/offers', label: 'Manage Offers', icon: ClipboardList },
  { to: '/company/students', label: 'Search Students', icon: GraduationCap },
  { to: '/company/applications', label: 'Applications', icon: Mail, badge: true },
  { to: '/company/messages', label: 'Messages', icon: MessageSquare, badge: true },
  { to: '/company/analytics', label: 'Analytics', icon: TrendingUp }
];

const adminNav = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'Users Management', icon: Users },
  { to: '/admin/companies', label: 'Companies', icon: Building2 },
  { to: '/admin/moderation', label: 'Moderation', icon: Shield },
  { to: '/admin/analytics', label: 'Analytics', icon: TrendingUp }
];

const navMap = { student: studentNav, company: companyNav, admin: adminNav };
const avatarColors = { student: 'bg-blue-500', company: 'bg-teal-500', admin: 'bg-purple-600' };

export default function DashboardLayout({ role }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = navMap[role] || studentNav;

  const handleLogout = () => { logout(); navigate('/'); };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 flex flex-col fixed top-0 left-0 h-screen z-50 overflow-y-auto" style={{ background: '#0A1628' }}>
        {/* Logo */}
        <div className="px-5 py-5">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="text-white font-display font-bold text-lg">JobConnect</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 pb-4 space-y-0.5">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer
                ${isActive
                  ? 'text-white bg-blue-600/25 border-l-[3px] border-blue-400'
                  : 'text-white/55 hover:text-white hover:bg-white/6'
                }`
              }
            >
              <item.icon className="w-[18px] h-[18px]" />
              {item.label}
              {item.badge && (
                <span className="ml-auto bg-blue-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>
              )}
            </NavLink>
          ))}

          <div className="pt-4 border-t border-white/10 mt-4">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-white/55 hover:text-white hover:bg-white/6 w-full transition-all"
            >
              <LogOut className="w-[18px] h-[18px]" />
              Logout
            </button>
          </div>
        </nav>

        {/* User */}
        <div className="p-3">
          <div className="flex items-center gap-3 p-2.5 rounded-lg bg-white/4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${avatarColors[role]}`}>
              {initials}
            </div>
            <div className="min-w-0">
              <div className="text-white text-xs font-semibold truncate">{user?.name}</div>
              <div className="text-white/40 text-[10px] capitalize">{role}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-56 flex-1 min-h-screen bg-slate-50">
        <Outlet />
      </main>
    </div>
  );
}

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Public pages
import HomePage from './pages/public/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Student pages
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import StudentOpportunities from './pages/student/Opportunities';
import StudentApplications from './pages/student/Applications';
import StudentMessages from './pages/student/Messages';
import StudentSaved from './pages/student/Saved';
import StudentSettings from './pages/student/Settings';

// Company pages
import CompanyDashboard from './pages/company/Dashboard';
import CompanyProfile from './pages/company/Profile';
import PostOffer from './pages/company/PostOffer';
import ManageOffers from './pages/company/ManageOffers';
import SearchStudents from './pages/company/SearchStudents';
import CompanyApplications from './pages/company/Applications';
import CompanyMessages from './pages/company/Messages';
import CompanyAnalytics from './pages/company/Analytics';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminCompanies from './pages/admin/Companies';
import AdminModeration from './pages/admin/Moderation';
import AdminAnalytics from './pages/admin/Analytics';

// Layouts
import DashboardLayout from './components/layout/DashboardLayout';

// Protected route wrapper
function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"/></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

// Redirect already logged-in users
function GuestRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) {
    if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (user.role === 'company') return <Navigate to="/company" replace />;
    return <Navigate to="/student" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />

          {/* Student Dashboard */}
          <Route path="/student" element={
            <ProtectedRoute allowedRoles={['student']}>
              <DashboardLayout role="student" />
            </ProtectedRoute>
          }>
            <Route index element={<StudentDashboard />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="opportunities" element={<StudentOpportunities />} />
            <Route path="applications" element={<StudentApplications />} />
            <Route path="messages" element={<StudentMessages />} />
            <Route path="saved" element={<StudentSaved />} />
            <Route path="settings" element={<StudentSettings />} />
          </Route>

          {/* Company Dashboard */}
          <Route path="/company" element={
            <ProtectedRoute allowedRoles={['company']}>
              <DashboardLayout role="company" />
            </ProtectedRoute>
          }>
            <Route index element={<CompanyDashboard />} />
            <Route path="profile" element={<CompanyProfile />} />
            <Route path="post-offer" element={<PostOffer />} />
            <Route path="offers" element={<ManageOffers />} />
            <Route path="students" element={<SearchStudents />} />
            <Route path="applications" element={<CompanyApplications />} />
            <Route path="messages" element={<CompanyMessages />} />
            <Route path="analytics" element={<CompanyAnalytics />} />
          </Route>

          {/* Admin Dashboard */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout role="admin" />
            </ProtectedRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="companies" element={<AdminCompanies />} />
            <Route path="moderation" element={<AdminModeration />} />
            <Route path="analytics" element={<AdminAnalytics />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

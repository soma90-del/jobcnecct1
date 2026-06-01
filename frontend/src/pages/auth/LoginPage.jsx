import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Building2, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      if (user.role === 'admin') navigate('/admin/dashboard');
      else if (user.role === 'company') navigate('/company');
      else navigate('/student');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: '#0A1628' }}>
      <div className="w-full max-w-md">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-10 backdrop-blur-xl">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="text-white font-display font-bold text-xl">JobConnect</span>
          </div>

          <h1 className="font-display text-2xl font-extrabold text-white text-center mb-1">Welcome back</h1>
          <p className="text-white/45 text-sm text-center mb-7">Sign in to your account to continue</p>

          {/* Role toggle */}
          <div className="grid grid-cols-3 gap-2.5 mb-7">
            {['student', 'company', 'admin'].map(r => (
              <button key={r} type="button"
                onClick={() => setRole(r)}
                className={`py-2.5 rounded-lg text-xs font-bold capitalize transition-all border inline-flex items-center justify-center gap-1.5 ${role === r ? 'bg-blue-600/20 border-blue-400 text-blue-300' : 'border-white/10 text-white/50 hover:border-white/25'}`}
              >
                {r === 'student' ? <><GraduationCap className="w-3.5 h-3.5" /> Student</> : r === 'company' ? <><Building2 className="w-3.5 h-3.5" /> Company</> : <><Shield className="w-3.5 h-3.5" /> Admin</>}
              </button>
            ))}
          </div>

          {error && (
            <div className="bg-red-500/15 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-lg mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white/50 text-xs font-bold uppercase tracking-wider mb-1.5">Email Address</label>
              <input
                type="email" required value={form.email}
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                placeholder="you@example.com"
                className="w-full bg-white/5 border border-white/10 text-white placeholder-white/25 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-400 transition-colors"
              />
            </div>
            <div>
              <label className="block text-white/50 text-xs font-bold uppercase tracking-wider mb-1.5">Password</label>
              <input
                type="password" required value={form.password}
                onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 text-white placeholder-white/25 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-400 transition-colors"
              />
            </div>
            <button
              type="submit" disabled={loading}
              className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors mt-2 disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          <p className="text-center text-white/40 text-xs mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-400 font-medium hover:text-blue-300">Sign up free</Link>
          </p>
          <p className="text-center mt-3">
            <Link to="/" className="text-white/30 text-xs hover:text-white/60 transition-colors">← Back to home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

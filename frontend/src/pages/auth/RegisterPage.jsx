import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Building2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const specializations = ['Electromécanique','Développement Web','Support Informatique','Comptabilité','Marketing','Gestion','Électronique','Mécatronique'];

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student', specialization: '', city: '', companyName: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 8) return setError('Password must be at least 8 characters');
    setLoading(true);
    try {
      const user = await register(form);
      navigate(user.role === 'company' ? '/company' : '/student');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: '#0A1628' }}>
      <div className="w-full max-w-md">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-10 backdrop-blur-xl">
          <div className="flex items-center justify-center gap-2 mb-7">
            <div className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="text-white font-display font-bold text-xl">JobConnect</span>
          </div>

          <h1 className="font-display text-2xl font-extrabold text-white text-center mb-1">Create Account</h1>
          <p className="text-white/45 text-sm text-center mb-7">Join thousands of students and companies</p>

          <div className="grid grid-cols-2 gap-2.5 mb-7">
            {['student', 'company'].map(r => (
              <button key={r} type="button" onClick={() => set('role', r)}
                className={`py-2.5 rounded-lg text-xs font-bold capitalize transition-all border inline-flex items-center justify-center gap-1.5 ${form.role === r ? 'bg-blue-600/20 border-blue-400 text-blue-300' : 'border-white/10 text-white/50 hover:border-white/25'}`}
              >
                {r === 'student' ? <><GraduationCap className="w-3.5 h-3.5" /> I'm a Student</> : <><Building2 className="w-3.5 h-3.5" /> I'm a Company</>}
              </button>
            ))}
          </div>

          {error && (
            <div className="bg-red-500/15 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-lg mb-5">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <Field label="Full Name">
              <DarkInput type="text" required placeholder="Ahmed Benali" value={form.name} onChange={e => set('name', e.target.value)} />
            </Field>
            {form.role === 'company' && (
              <Field label="Company Name">
                <DarkInput type="text" required placeholder="Tech Solutions" value={form.companyName} onChange={e => set('companyName', e.target.value)} />
              </Field>
            )}
            <Field label="Email Address">
              <DarkInput type="email" required placeholder="you@example.com" value={form.email} onChange={e => set('email', e.target.value)} />
            </Field>
            {form.role === 'student' && (
              <Field label="Specialization">
                <DarkSelect value={form.specialization} onChange={e => set('specialization', e.target.value)}>
                  <option value="">Select your specialization...</option>
                  {specializations.map(s => <option key={s}>{s}</option>)}
                </DarkSelect>
              </Field>
            )}
            <Field label="City">
              <DarkSelect value={form.city} onChange={e => set('city', e.target.value)}>
                <option value="">Select your city...</option>
                {['Casablanca','Rabat','Marrakech','Fès','Tanger','Agadir','Oujda','Khouribga'].map(c => <option key={c}>{c}</option>)}
              </DarkSelect>
            </Field>
            <Field label="Password">
              <DarkInput type="password" required placeholder="Min. 8 characters" value={form.password} onChange={e => set('password', e.target.value)} />
            </Field>
            <button type="submit" disabled={loading}
              className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors mt-2 disabled:opacity-60"
            >
              {loading ? 'Creating account...' : 'Create Account →'}
            </button>
          </form>

          <p className="text-center text-white/40 text-xs mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-400 font-medium hover:text-blue-300">Sign in</Link>
          </p>
          <p className="text-center mt-3">
            <Link to="/" className="text-white/30 text-xs hover:text-white/60">← Back to home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-white/50 text-xs font-bold uppercase tracking-wider mb-1.5">{label}</label>
      {children}
    </div>
  );
}
function DarkInput(props) {
  return <input {...props} className="w-full bg-white/5 border border-white/10 text-white placeholder-white/25 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-400 transition-colors" />;
}
function DarkSelect({ children, ...props }) {
  return <select {...props} className="w-full bg-white/5 border border-white/10 text-white/70 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-400 transition-colors [&>option]:bg-[#0A1628]">{children}</select>;
}

import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { studentsService } from '../../services/api';
import { Topbar, PageContent, Card, CardHeader, Button, Input } from '../../components/common';

const CITIES = ['Casablanca','Rabat','Marrakech','Fès','Tanger','Agadir','Oujda','Khouribga'];
const SPECS = ['Electromécanique','Développement Web','Support Informatique','Comptabilité','Marketing','Électronique'];

export default function StudentProfile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '', phone: user?.phone || '', city: user?.city || '',
    bio: user?.bio || '', specialization: user?.specialization || '',
    skills: (user?.skills || []).join(', ')
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [skillInput, setSkillInput] = useState('');

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = { ...form, skills: form.skills.split(',').map(s => s.trim()).filter(Boolean) };
      const { data } = await studentsService.updateProfile(payload);
      updateUser(data.user);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      // offline demo
      setSaved(true); setTimeout(() => setSaved(false), 2500);
    } finally { setSaving(false); }
  };

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

  return (
    <>
      <Topbar title="My Profile">
        <Button size="sm" onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : saved ? '✓ Saved!' : 'Save Changes'}
        </Button>
      </Topbar>
      <PageContent>
        {/* Profile header */}
        <div className="rounded-2xl p-7 mb-6 flex items-center gap-6 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#0A1628 0%,#132547 100%)' }}>
          <div className="absolute right-0 top-0 w-48 h-48 rounded-full opacity-5 bg-white -translate-y-1/2 translate-x-1/4 pointer-events-none" />
          <div className="w-20 h-20 rounded-full border-2 border-white/20 bg-white/10 flex items-center justify-center text-white text-2xl font-bold">{initials}</div>
          <div className="flex-1">
            <h2 className="font-display text-xl font-extrabold text-white mb-1">{user?.name || 'Your Name'}</h2>
            <p className="text-white/50 text-sm mb-3">{user?.specialization || 'OFPPT Student'} · {user?.city || 'Morocco'}</p>
            <div className="flex items-center gap-3">
              <div className="bg-white/10 rounded-full h-1.5 w-48"><div className="h-1.5 rounded-full bg-blue-400" style={{ width: `${user?.profileComplete || 75}%` }} /></div>
              <span className="text-white/50 text-xs">{user?.profileComplete || 75}% complete</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm">Download CV</Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 space-y-5">
            {/* Personal Info */}
            <Card noPad>
              <CardHeader title="Personal Information" />
              <div className="p-5 grid grid-cols-2 gap-4">
                <Input label="Full Name" value={form.name} onChange={e => set('name', e.target.value)} />
                <Input label="Email" value={user?.email || ''} disabled className="bg-slate-100 cursor-not-allowed" />
                <Input label="Phone" value={form.phone} placeholder="+212 6XX-XXXXXX" onChange={e => set('phone', e.target.value)} />
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">City</label>
                  <select className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400" value={form.city} onChange={e => set('city', e.target.value)}>
                    <option value="">Select city...</option>
                    {CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Specialization</label>
                  <select className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400" value={form.specialization} onChange={e => set('specialization', e.target.value)}>
                    <option value="">Select specialization...</option>
                    {SPECS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </Card>

            {/* Bio */}
            <Card noPad>
              <CardHeader title="About Me" />
              <div className="p-5">
                <textarea className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 resize-none h-28 leading-relaxed"
                  placeholder="Write a short bio about yourself, your skills and your career goals..."
                  value={form.bio} onChange={e => set('bio', e.target.value)} />
              </div>
            </Card>

            {/* Education */}
            <Card noPad>
              <CardHeader title="Education" action={<Button variant="secondary" size="sm">+ Add</Button>} />
              <div className="p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-xl">🎓</div>
                  <div>
                    <div className="font-semibold text-sm">{form.specialization || 'Technicien Spécialisé en Electromécanique'}</div>
                    <div className="text-slate-500 text-xs">OFPPT · ISTA Ain Sebaa, Casablanca</div>
                    <div className="text-slate-400 text-xs mt-0.5">2022 – 2024</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Right */}
          <div className="space-y-5">
            {/* Skills */}
            <Card noPad>
              <CardHeader title="Skills" action={<Button variant="secondary" size="sm">Edit</Button>} />
              <div className="p-5">
                <Input placeholder="Add a skill..." value={skillInput}
                  onChange={e => setSkillInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && skillInput.trim()) { set('skills', form.skills ? form.skills + ', ' + skillInput.trim() : skillInput.trim()); setSkillInput(''); } }} />
                <div className="flex flex-wrap gap-2 mt-3">
                  {form.skills.split(',').filter(s => s.trim()).map((s, i) => (
                    <span key={i} className="bg-blue-50 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                      {s.trim()}
                      <button onClick={() => set('skills', form.skills.split(',').filter((_, j) => j !== i).join(','))} className="text-blue-400 hover:text-blue-600 ml-0.5 text-sm leading-none">×</button>
                    </span>
                  ))}
                </div>
              </div>
            </Card>

            {/* Languages */}
            <Card noPad>
              <CardHeader title="Languages" />
              <div className="p-5 space-y-3">
                {[{ lang: 'Arabic', level: 'Native', pct: 100, color: 'bg-green-500' }, { lang: 'French', level: 'Fluent', pct: 85, color: 'bg-blue-500' }, { lang: 'English', level: 'Intermediate', pct: 55, color: 'bg-amber-500' }].map(l => (
                  <div key={l.lang}>
                    <div className="flex justify-between mb-1"><span className="text-sm font-medium">{l.lang}</span><span className="text-[11px] font-semibold text-slate-500">{l.level}</span></div>
                    <div className="bg-slate-200 rounded-full h-1.5"><div className={`h-1.5 rounded-full ${l.color}`} style={{ width: l.pct + '%' }} /></div>
                  </div>
                ))}
              </div>
            </Card>

            {/* CV Upload */}
            <Card noPad>
              <CardHeader title="CV" />
              <div className="p-5">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer group">
                  <div className="text-2xl mb-2">📄</div>
                  <div className="font-semibold text-xs text-slate-600 group-hover:text-blue-600">Drop your CV here</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">PDF only · Max 5MB</div>
                </div>
                {user?.cv && <p className="text-center text-xs text-green-600 font-medium mt-2">✓ CV uploaded</p>}
              </div>
            </Card>
          </div>
        </div>
      </PageContent>
    </>
  );
}

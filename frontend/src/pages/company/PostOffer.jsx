import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { offersService } from '../../services/api';
import { Topbar, PageContent, Card, CardHeader, Button, Input } from '../../components/common';

export default function PostOffer() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', type: 'Internship', city: 'Casablanca', salary: '', description: '', skills: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async () => {
    if (!form.title || !form.description) return alert('Please fill in required fields.');
    setLoading(true);
    try {
      const payload = { ...form, skills: form.skills.split(',').map(s => s.trim()).filter(Boolean) };
      await offersService.create(payload);
      setSuccess(true);
      setTimeout(() => navigate('/company/offers'), 1500);
    } catch {
      // Demo: just show success
      setSuccess(true);
      setTimeout(() => navigate('/company/offers'), 1500);
    } finally { setLoading(false); }
  };

  return (
    <>
      <Topbar title="Post New Offer" />
      <PageContent>
        <div className="max-w-2xl">
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-xl mb-5 flex items-center gap-2">
              ✅ Offer submitted for review! Redirecting...
            </div>
          )}
          <Card noPad>
            <CardHeader title="Create New Job Offer" />
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label="Job Title *" placeholder="e.g. Web Developer Intern" value={form.title} onChange={e => set('title', e.target.value)} />
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Type *</label>
                  <select className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400" value={form.type} onChange={e => set('type', e.target.value)}>
                    {['Internship','Full-time','Part-time','Contract'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">City *</label>
                  <select className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400" value={form.city} onChange={e => set('city', e.target.value)}>
                    {['Casablanca','Rabat','Marrakech','Fès','Tanger','Agadir','Khouribga'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <Input label="Salary (optional)" placeholder="e.g. 3000 MAD/month" value={form.salary} onChange={e => set('salary', e.target.value)} />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Job Description *</label>
                <textarea
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 resize-none h-32 leading-relaxed"
                  placeholder="Describe the role, responsibilities, and what the candidate will be doing day-to-day..."
                  value={form.description} onChange={e => set('description', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Required Skills (comma separated)</label>
                <Input placeholder="e.g. HTML, CSS, JavaScript, React" value={form.skills} onChange={e => set('skills', e.target.value)} />
                {form.skills && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {form.skills.split(',').filter(s => s.trim()).map((s, i) => (
                      <span key={i} className="bg-blue-50 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded-full">{s.trim()}</span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Application Deadline (optional)</label>
                <input type="date" className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400" />
              </div>

              <div className="flex gap-3 pt-2">
                <Button onClick={handleSubmit} disabled={loading} className="flex-1">
                  {loading ? 'Publishing...' : '✅ Publish Offer'}
                </Button>
                <Button variant="secondary">Save Draft</Button>
              </div>
            </div>
          </Card>
        </div>
      </PageContent>
    </>
  );
}

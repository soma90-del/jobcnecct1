// Company Profile
import { useState } from 'react';
import { Topbar, PageContent, Card, CardHeader, Button, Input } from '../../components/common';

export function CompanyProfilePage() {
  const [form, setForm] = useState({ companyName: 'Tech Solutions', industry: 'Information Technology', location: 'Casablanca', website: 'techsolutions.ma', phone: '+212 522-000000', description: 'Tech Solutions is a leading IT company based in Casablanca, specializing in web development, mobile apps, and cloud solutions. We are committed to nurturing local talent and providing opportunities to OFPPT graduates.' });
  const [saved, setSaved] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <>
      <Topbar title="Company Profile">
        <Button size="sm" onClick={save}>{saved ? '✓ Saved!' : 'Save Changes'}</Button>
      </Topbar>
      <PageContent>
        <div className="rounded-2xl p-7 mb-6 flex items-center gap-6 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#0A1628 0%,#132547 100%)' }}>
          <div className="w-20 h-20 rounded-2xl border-2 border-white/20 bg-white/10 flex items-center justify-center text-3xl">🏢</div>
          <div className="flex-1">
            <h2 className="font-display text-xl font-extrabold text-white mb-1">{form.companyName}</h2>
            <p className="text-white/50 text-sm mb-2">{form.industry} · {form.location}</p>
            <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2.5 py-1 rounded-full">✓ Verified Company</span>
          </div>
          <Button variant="ghost" size="sm">View Public Profile</Button>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <Card noPad>
            <CardHeader title="Company Information" />
            <div className="p-5 grid grid-cols-2 gap-4">
              <Input label="Company Name" value={form.companyName} onChange={e => set('companyName', e.target.value)} />
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Industry</label>
                <select className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400" value={form.industry} onChange={e => set('industry', e.target.value)}>
                  {['Information Technology','Industry & Manufacturing','Finance','Marketing','Healthcare','Energy'].map(i => <option key={i}>{i}</option>)}
                </select>
              </div>
              <Input label="City" value={form.location} onChange={e => set('location', e.target.value)} />
              <Input label="Website" value={form.website} onChange={e => set('website', e.target.value)} />
              <Input label="Phone" value={form.phone} onChange={e => set('phone', e.target.value)} />
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Company Size</label>
                <select className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400">
                  {['1-10','11-50','51-200','201-500','500+'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </Card>

          <Card noPad>
            <CardHeader title="About the Company" />
            <div className="p-5">
              <textarea className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 resize-none h-40 leading-relaxed"
                value={form.description} onChange={e => set('description', e.target.value)} />
              <div className="mt-4">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Company Logo</label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-blue-400 cursor-pointer transition-colors">
                  <div className="text-2xl mb-1">🖼️</div>
                  <div className="text-xs text-slate-500">Upload logo (JPG, PNG · Max 2MB)</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </PageContent>
    </>
  );
}

export default CompanyProfilePage;

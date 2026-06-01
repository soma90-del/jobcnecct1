import { useState } from 'react';
import { Topbar, PageContent, Card, CardHeader, Button } from '../../components/common';
import { useAuth } from '../../context/AuthContext';

export default function StudentSettings() {
  const { user, logout } = useAuth();
  const [notifs, setNotifs] = useState({ email: true, browser: true, weekly: false });
  const [visibility, setVisibility] = useState(true);
  const [saved, setSaved] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <>
      <Topbar title="Settings">
        <Button size="sm" onClick={save}>{saved ? '✓ Saved!' : 'Save Changes'}</Button>
      </Topbar>
      <PageContent>
        <div className="max-w-2xl space-y-5">

          {/* Account */}
          <Card noPad>
            <CardHeader title="Account Settings" />
            <div className="p-5 space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <div>
                  <div className="font-medium text-sm">Email Address</div>
                  <div className="text-xs text-slate-400 mt-0.5">{user?.email}</div>
                </div>
                <Button variant="secondary" size="sm">Change</Button>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <div>
                  <div className="font-medium text-sm">Password</div>
                  <div className="text-xs text-slate-400 mt-0.5">Last changed 30 days ago</div>
                </div>
                <Button variant="secondary" size="sm">Update</Button>
              </div>
              <div className="flex justify-between items-center py-3">
                <div>
                  <div className="font-medium text-sm">Two-Factor Authentication</div>
                  <div className="text-xs text-slate-400 mt-0.5">Add extra security to your account</div>
                </div>
                <Button variant="secondary" size="sm">Enable</Button>
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card noPad>
            <CardHeader title="Notification Preferences" />
            <div className="p-5 space-y-4">
              {[
                { key: 'email', label: 'Email Notifications', desc: 'Receive emails for new opportunities and updates' },
                { key: 'browser', label: 'Browser Notifications', desc: 'Get notified directly in your browser' },
                { key: 'weekly', label: 'Weekly Digest', desc: 'Receive a weekly summary of new opportunities' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <div>
                    <div className="font-medium text-sm">{item.label}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{item.desc}</div>
                  </div>
                  <button
                    onClick={() => setNotifs(p => ({ ...p, [item.key]: !p[item.key] }))}
                    className={`w-11 h-6 rounded-full transition-colors relative ${notifs[item.key] ? 'bg-blue-600' : 'bg-slate-200'}`}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${notifs[item.key] ? 'left-5' : 'left-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>
          </Card>

          {/* Privacy */}
          <Card noPad>
            <CardHeader title="Privacy" />
            <div className="p-5">
              <div className="flex items-center justify-between py-2">
                <div>
                  <div className="font-medium text-sm">Profile Visibility</div>
                  <div className="text-xs text-slate-400 mt-0.5">Make your profile visible to companies searching for candidates</div>
                </div>
                <button
                  onClick={() => setVisibility(p => !p)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${visibility ? 'bg-blue-600' : 'bg-slate-200'}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${visibility ? 'left-5' : 'left-0.5'}`} />
                </button>
              </div>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card noPad>
            <CardHeader title="Danger Zone" />
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-xl">
                <div>
                  <div className="font-semibold text-sm text-red-700">Delete Account</div>
                  <div className="text-xs text-red-500 mt-0.5">Permanently remove your account and all data. This cannot be undone.</div>
                </div>
                <Button variant="danger" size="sm">Delete</Button>
              </div>
            </div>
          </Card>
        </div>
      </PageContent>
    </>
  );
}

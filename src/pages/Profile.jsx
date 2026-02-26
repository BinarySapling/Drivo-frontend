import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateUser, logout } = useAuth();
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({ name: user?.name || '', phoneNumber: user?.phoneNumber || '' });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [saving, setSaving] = useState(false);

  const handleProfile = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const res = await authService.updateProfile(form);
      updateUser(res.data?.user);
      toast.success('Profile updated');
    } catch (e) { toast.error(e.message); } finally { setSaving(false); }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) { toast.error('Passwords do not match'); return; }
    if (pwForm.newPassword.length < 6) { toast.error('New password must be at least 6 characters'); return; }
    try {
      setSaving(true);
      await authService.changePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success('Password changed. Please log in again.');
      logout();
    } catch (e) { toast.error(e.message); } finally { setSaving(false); }
  };

  return (
    <div className="min-h-screen bg-dark-900 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-xs font-black text-brand-green uppercase tracking-[0.3em] mb-3 text-center md:text-left">Secure Identity</h1>
          <h2 className="text-4xl font-black text-white tracking-tight uppercase text-center md:text-left">ACCOUNT PROFILE<span className="text-brand-green">.</span></h2>
        </div>

        {/* Avatar / Info */}
        <div className="card flex flex-col md:flex-row items-center gap-6 mb-10 bg-dark-800/50 backdrop-blur-xl border-white/5 p-8">
          <div className="w-24 h-24 rounded-[2rem] bg-brand-green/10 flex items-center justify-center text-brand-green text-4xl font-black border border-brand-green/20 shadow-glow-green/20">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="text-center md:text-left">
            <p className="text-2xl font-black text-white uppercase tracking-tight">{user?.name}</p>
            <p className="text-gray-500 font-medium text-sm mb-4">{user?.email}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <span className="text-[10px] font-black uppercase tracking-widest bg-brand-green/10 text-brand-green px-4 py-1.5 rounded-full border border-brand-green/20">{user?.role}</span>
              {user?.role === 'RENTER' && (
                <span className={`text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border ${user?.isVerified ? 'bg-brand-green/10 text-brand-green border-brand-green/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}`}>
                  {user?.isVerified ? 'VERIFIED RENTER' : 'PENDING AUDIT'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-dark-800/50 p-1 rounded-2xl border border-white/5 mb-8">
          {['profile', 'password'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-3 px-6 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 ${tab === t ? 'bg-brand-green text-black shadow-glow-green/30' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}>
              {t === 'profile' ? 'IDENTITY' : 'SECURITY'}
            </button>
          ))}
        </div>

        {tab === 'profile' ? (
          <form onSubmit={handleProfile} className="card space-y-4">
            <div>
              <label className="label">Full Name</label>
              <input className="input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required minLength={2} maxLength={50} />
            </div>
            <div>
              <label className="label">Phone Number</label>
              <input className="input" value={form.phoneNumber} onChange={e => setForm(f => ({ ...f, phoneNumber: e.target.value }))} placeholder="Optional" />
            </div>
            <div>
              <label className="label">Email Address</label>
              <input className="input opacity-50 cursor-not-allowed bg-dark-900/50" value={user?.email} disabled />
              <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-2 px-1">Identity locking enabled: Email cannot be modified.</p>
            </div>
            <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving…' : 'Save Changes'}</button>
          </form>
        ) : (
          <form onSubmit={handlePassword} className="card space-y-4">
            <div>
              <label className="label">Current Password</label>
              <input className="input" type="password" value={pwForm.currentPassword} onChange={e => setPwForm(f => ({ ...f, currentPassword: e.target.value }))} required />
            </div>
            <div>
              <label className="label">New Password</label>
              <input className="input" type="password" value={pwForm.newPassword} onChange={e => setPwForm(f => ({ ...f, newPassword: e.target.value }))} required minLength={6} />
            </div>
            <div>
              <label className="label">Confirm New Password</label>
              <input className="input" type="password" value={pwForm.confirmPassword} onChange={e => setPwForm(f => ({ ...f, confirmPassword: e.target.value }))} required />
            </div>
            <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Changing…' : 'Change Password'}</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;

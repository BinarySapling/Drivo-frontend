import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function ResetPassword() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token') || '';
    const navigate = useNavigate();

    const [form, setForm] = useState({ newPassword: '', confirmPassword: '' });
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const validate = () => {
        if (!token) { toast.error('Invalid or missing reset token'); return false; }
        if (form.newPassword.length < 6) { toast.error('Password must be at least 6 characters'); return false; }
        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.newPassword)) {
            toast.error('Password must include uppercase, lowercase, and a number'); return false;
        }
        if (form.newPassword !== form.confirmPassword) { toast.error('Passwords do not match'); return false; }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setLoading(true);
        try {
            await api.post('/auth/reset-password', { token, newPassword: form.newPassword });
            toast.success('Password reset! Please log in with your new password.');
            navigate('/login');
        } catch (err) {
            toast.error(err.message || 'Failed to reset password. The link may have expired.');
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black p-4">
                <div className="max-w-md w-full text-center space-y-6">
                    <div className="text-6xl mb-4">🚫</div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">INVALID LINK<span className="text-red-500">.</span></h2>
                    <p className="text-gray-500 font-medium">This security link is invalid or has expired.</p>
                    <Link to="/forgot-password" className="btn-secondary inline-block">REQUEST NEW ONE</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-black py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-12 card bg-dark-800/50 backdrop-blur-xl border-white/5 p-10">
                <div>
                    <h1 className="text-center text-4xl font-black text-white uppercase tracking-tighter">
                        NEW ACCESS<span className="text-brand-green">.</span>
                    </h1>
                    <p className="mt-4 text-center text-sm text-gray-500 font-medium">
                        Choose a secure password for your Drivo account.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {['newPassword', 'confirmPassword'].map((field) => (
                        <div key={field}>
                            <label className="label">
                                {field === 'newPassword' ? 'New Password' : 'Confirm Password'}
                            </label>
                            <input
                                id={field}
                                name={field}
                                type={showPass ? 'text' : 'password'}
                                value={form[field]}
                                onChange={handleChange}
                                placeholder="••••••••"
                                required
                                autoComplete={field === 'newPassword' ? 'new-password' : 'off'}
                                className="input"
                            />
                        </div>
                    ))}

                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest cursor-pointer hover:text-gray-300 transition-colors">
                            <input type="checkbox" className="rounded bg-dark-900 border-white/10 text-brand-green focus:ring-brand-green/30" checked={showPass} onChange={() => setShowPass(!showPass)} />
                            Show password
                        </label>
                    </div>

                    <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest leading-relaxed">
                        Min 6 characters · Upper, Lower & Number required
                    </p>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full disabled:opacity-50"
                    >
                        {loading ? 'RESETTING…' : 'UPDATE PASSWORD'}
                    </button>
                </form>

                <div className="text-center border-t border-white/5 pt-8">
                    <Link to="/login" className="text-xs font-bold text-gray-500 hover:text-brand-green uppercase tracking-widest transition-all">
                        ← Back to Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
}

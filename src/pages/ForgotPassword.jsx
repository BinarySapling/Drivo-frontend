import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email.trim()) {
            toast.error('Please enter your email address');
            return;
        }
        setLoading(true);
        try {
            await api.post('/auth/forgot-password', { email: email.trim().toLowerCase() });
            setSent(true);
            toast.success('Check your inbox — a reset link has been sent!');
        } catch (err) {
            toast.error(err.message || 'Failed to send reset email');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-12 card bg-dark-800/50 backdrop-blur-xl border-white/5 p-10">
                <div>
                    <h1 className="text-center text-4xl font-black text-white uppercase tracking-tighter">
                        RECOVERY<span className="text-brand-green">.</span>
                    </h1>
                    <p className="mt-4 text-center text-sm text-gray-500 font-medium">
                        Enter your registered email and we'll send you a recovery link.
                    </p>
                </div>

                {sent ? (
                    <div className="bg-brand-green/10 border border-brand-green/20 rounded-2xl p-8 text-center animate-pulse">
                        <p className="text-brand-green font-black uppercase tracking-widest text-sm mb-2">📧 TRANSMITTED</p>
                        <p className="text-xs text-gray-400 font-medium">
                            Check your inbox. The secure link expires in 15 minutes.
                        </p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div>
                            <label className="label">
                                Email Address
                            </label>
                            <input
                                id="forgot-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                autoComplete="email"
                                className="input"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full disabled:opacity-50"
                        >
                            {loading ? 'SENDING ACCESS…' : 'SEND RECOVERY LINK'}
                        </button>
                    </form>
                )}

                <div className="text-center border-t border-white/5 pt-8">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                        Remember it?{' '}
                        <Link to="/login" className="text-brand-green hover:underline decoration-2 underline-offset-4 transition-all">
                            Back to Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

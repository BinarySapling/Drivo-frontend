import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services';
import toast from 'react-hot-toast';

const Register = () => {
  const navigate = useNavigate();
  const { verifyOtp } = useAuth();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('register'); // 'register' | 'otp'
  const [pendingEmail, setPendingEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    role: 'USER', phoneNumber: '',
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) { toast.error('Passwords do not match'); return; }
    if (formData.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const { confirmPassword, ...payload } = formData;
      await authService.register(payload);
      setPendingEmail(formData.email);
      setStep('otp');
      toast.success('Account created! Check your email for the verification code.');
    } catch (error) {
      toast.error(error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) { toast.error('Please enter the 6-digit code'); return; }
    setLoading(true);
    try {
      await verifyOtp(pendingEmail, otp);
      toast.success('Email verified! Welcome to Drivo 🎉');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Invalid code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await authService.register({ ...formData, email: pendingEmail });
      toast.success('A new code has been sent to your email.');
    } catch (e) {
      toast.error(e.message);
    }
  };

  // ── OTP Step ──────────────────────────────────────────────────────────────
  if (step === 'otp') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black py-12 px-4 focus-within:">
        <div className="max-w-md w-full space-y-10 card bg-dark-800/50 backdrop-blur-xl border-white/5 p-10">
          <div className="text-center">
            <div className="w-20 h-20 bg-brand-green/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-brand-green/20">
              <span className="text-4xl">📧</span>
            </div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter">SECURE CODE<span className="text-brand-green">.</span></h2>
            <p className="mt-4 text-sm text-gray-500 font-medium">
              We've sent a 6-digit verification code to <span className="text-gray-300">{pendingEmail}</span>
            </p>
          </div>
          <form onSubmit={handleVerifyOtp} className="mt-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Verification Code</label>
              <input
                type="text" inputMode="numeric" maxLength={6} pattern="\d{6}"
                className="input-field text-center text-2xl tracking-widest font-bold"
                placeholder="000000" value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                required autoFocus
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
              {loading ? 'Verifying…' : 'Verify Email'}
            </button>
            <p className="text-center text-xs font-bold text-gray-500 uppercase tracking-widest">
              Didn't receive it?{' '}
              <button type="button" onClick={handleResend} className="text-brand-green hover:underline decoration-2 underline-offset-4 transition-all">
                Resend code
              </button>
            </p>
          </form>
        </div>
      </div>
    );
  }

  // ── Register Step ─────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex items-center justify-center bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-10 card bg-dark-800/50 backdrop-blur-xl border-white/5 p-10">
        <div>
          <h2 className="text-center text-4xl font-black text-white uppercase tracking-tighter">JOIN DRIVO<span className="text-brand-green">.</span></h2>
          <p className="mt-4 text-center text-sm text-gray-500 font-medium tracking-tight">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-brand-green hover:underline decoration-2 underline-offset-4 transition-all">Sign in</Link>
          </p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={handleRegister}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input id="name" name="name" type="text" required value={formData.name} onChange={handleChange}
              className="input-field" placeholder="Enter your full name" />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
            <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange}
              className="input-field" placeholder="Enter your email" />
          </div>

          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">Phone Number (optional)</label>
            <input id="phoneNumber" name="phoneNumber" type="tel" value={formData.phoneNumber} onChange={handleChange}
              className="input-field" placeholder="Enter your phone number" />
          </div>

          <div>
            <label htmlFor="role" className="label">Register as</label>
            <select id="role" name="role" value={formData.role} onChange={handleChange} className="input">
              <option value="USER">User (Book cars)</option>
              <option value="RENTER">Renter (List cars)</option>
            </select>
            {formData.role === 'RENTER' && (
              <p className="mt-2 text-[10px] text-brand-green font-bold uppercase tracking-widest opacity-80">✱ Renter accounts require admin approval</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input id="password" name="password" type="password" required value={formData.password} onChange={handleChange}
              className="input-field" placeholder="At least 6 characters" />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
            <input id="confirmPassword" name="confirmPassword" type="password" required value={formData.confirmPassword} onChange={handleChange}
              className="input-field" placeholder="Repeat your password" />
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed mt-2">
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, LogIn, UserPlus } from 'lucide-react';
import { useAuthProgress } from '../context/AuthProgressContext';
import { usePageMeta } from '../utils/seo';

function mapAuthError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('auth/operation-not-allowed')) {
    return 'Email/Password sign-in is not yet enabled in Firebase Console (Authentication -> Sign-in method -> Email/Password). You can sign in immediately using Google Sign-In above, or enable Email/Password in your Firebase Console.';
  }
  if (msg.includes('auth/invalid-credential') || msg.includes('auth/wrong-password')) {
    return 'Invalid email or password. Please try again.';
  }
  if (msg.includes('auth/email-already-in-use')) {
    return 'An account with this email already exists. Try logging in instead.';
  }
  if (msg.includes('auth/weak-password')) {
    return 'Please choose a password with at least 6 characters.';
  }
  if (msg.includes('auth/popup-closed-by-user')) {
    return 'Sign-in popup was closed before finishing.';
  }
  return msg;
}

export function LoginPage() {
  usePageMeta(
    'Student Login – Learn Python School',
    'Sign in to Learn Python School to sync your lesson progress, quiz scores, and course certificates.'
  );

  const { signInWithGoogle, loginWithEmail, firebaseEnabled } = useAuthProgress();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    setError(null);
    setLoading(true);
    try {
      await signInWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await loginWithEmail(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 space-y-6">
        <div className="space-y-1.5 text-center">
          <h1 className="font-display text-2xl font-bold text-[#10243A]">Student Login</h1>
          <p className="text-sm text-slate-600">
            Access your saved Python progress and certificates across devices.
          </p>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-3.5 text-xs sm:text-sm text-red-900 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => void handleGoogle()}
          disabled={loading || !firebaseEnabled}
          className="w-full py-2.5 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#10243A] font-semibold text-sm transition-colors disabled:opacity-50"
        >
          Continue with Google
        </button>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-200 w-full" />
          <span className="bg-white px-3 text-xs text-slate-400">or</span>
          <div className="border-t border-slate-200 w-full" />
        </div>

        <form onSubmit={(e) => void handleEmailLogin(e)} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="login-email" className="block text-sm font-medium text-[#10243A]">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0878E8]"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="login-password" className="block text-sm font-medium text-[#10243A]">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0878E8]"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !firebaseEnabled}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#0878E8] text-white font-semibold text-sm hover:bg-[#0663C2] disabled:opacity-50 transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>

        <div className="text-center text-sm text-slate-600 space-y-2 pt-2 border-t border-slate-100">
          <p>
            New to Learn Python School?{' '}
            <Link to="/register" className="font-semibold text-[#0878E8] hover:underline">
              Create a free account
            </Link>
          </p>
          <p className="text-xs text-slate-500">
            Prefer not to register?{' '}
            <Link to="/tutorials" className="underline hover:text-[#10243A]">
              Continue learning as a guest
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  usePageMeta(
    'Student Registration – Learn Python School',
    'Create a free Learn Python School student account to track progress and save certificates.'
  );

  const { signInWithGoogle, registerWithEmail, firebaseEnabled } = useAuthProgress();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    setError(null);
    setLoading(true);
    try {
      await signInWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await registerWithEmail(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 space-y-6">
        <div className="space-y-1.5 text-center">
          <h1 className="font-display text-2xl font-bold text-[#10243A]">
            Create Student Account
          </h1>
          <p className="text-sm text-slate-600">
            Save your Python progress across sessions and unlock cloud-synced certificates.
          </p>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-3.5 text-xs sm:text-sm text-red-900 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => void handleGoogle()}
          disabled={loading || !firebaseEnabled}
          className="w-full py-2.5 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#10243A] font-semibold text-sm transition-colors disabled:opacity-50"
        >
          Sign Up with Google
        </button>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-200 w-full" />
          <span className="bg-white px-3 text-xs text-slate-400">or</span>
          <div className="border-t border-slate-200 w-full" />
        </div>

        <form onSubmit={(e) => void handleRegister(e)} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="reg-name" className="block text-sm font-medium text-[#10243A]">
              Full Name
            </label>
            <input
              id="reg-name"
              type="text"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Maya Lin"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0878E8]"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="reg-email" className="block text-sm font-medium text-[#10243A]">
              Email Address
            </label>
            <input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0878E8]"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="reg-password" className="block text-sm font-medium text-[#10243A]">
              Password
            </label>
            <input
              id="reg-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0878E8]"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !firebaseEnabled}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#0878E8] text-white font-semibold text-sm hover:bg-[#0663C2] disabled:opacity-50 transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>{loading ? 'Creating Account...' : 'Create Free Account'}</span>
          </button>
        </form>

        <div className="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#0878E8] hover:underline">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
}

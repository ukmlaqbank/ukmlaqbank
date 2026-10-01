import React, { useState, useEffect } from 'react';
import { Lock, Mail, User, CheckCircle2, ShieldCheck, CreditCard, ArrowRight } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../data/plans';

interface AuthPageProps {
  navigate: (path: string) => void;
  type: 'login' | 'register' | 'password-reset' | 'manage-subscriptions';
}

export const AuthPages: React.FC<AuthPageProps> = ({ navigate, type }) => {
  // Login State
  const [loginForm, setLoginForm] = useState({ username: '', password: '', remember: false });
  const [loginSuccess, setLoginSuccess] = useState(false);

  // Register State
  const [registerForm, setRegisterForm] = useState({
    username: '',
    email: '',
    firstName: '',
    lastName: '',
    password: '',
    confirmPassword: '',
    plan: 'quarterly',
    autoRenew: true
  });
  const [registerSuccess, setRegisterSuccess] = useState(false);

  // Check URL parameters for preselected plan
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const planParam = params.get('subscription_plan');
      if (planParam && SUBSCRIPTION_PLANS.some((p) => p.id === planParam)) {
        setRegisterForm((prev) => ({ ...prev, plan: planParam }));
      } else if (planParam === 'monthly') {
        setRegisterForm((prev) => ({ ...prev, plan: 'quarterly' }));
      }
    } catch {
      // Ignore in non-browser env
    }
  }, []);

  // Reset State
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // Manage Subscriptions State
  const [manageEmail, setManageEmail] = useState('');
  const [manageSent, setManageSent] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginSuccess(true);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterSuccess(true);
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSent(true);
  };

  const handleManageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setManageSent(true);
  };

  // 1. LOGIN VIEW
  if (type === 'login') {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-[#28897d]/10 text-[#28897d] rounded-xl flex items-center justify-center mx-auto mb-3">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Sign in to your account</h1>
            <p className="text-xs text-slate-500 mt-1">Access your UKMLA question bank &amp; mock exams</p>
          </div>

          {loginSuccess ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Welcome Back!</h2>
              <p className="text-xs text-slate-600">Your session is active. Redirecting to practice dashboard...</p>
              <button
                onClick={() => navigate('/')}
                className="mt-2 text-xs font-semibold text-[#28897d] hover:underline"
              >
                Go to Homepage
              </button>
            </div>
          ) : (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Username or Email Address
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={loginForm.username}
                    onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                    placeholder="doctor@example.com"
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#28897d]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#28897d]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={loginForm.remember}
                    onChange={(e) => setLoginForm({ ...loginForm, remember: e.target.checked })}
                    className="rounded border-slate-300 text-[#28897d] focus:ring-[#28897d]"
                  />
                  <span>Remember Me</span>
                </label>

                <button
                  type="button"
                  onClick={() => navigate('/password-reset/')}
                  className="text-[#28897d] hover:underline font-medium"
                >
                  Lost your password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-[#28897d] hover:bg-[#206f65] text-white font-semibold text-sm rounded-lg shadow transition-all"
              >
                Log In
              </button>

              <div className="text-center pt-4 border-t border-slate-100 text-xs text-slate-600">
                Don’t have an active subscription?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/register/')}
                  className="text-[#28897d] font-bold hover:underline"
                >
                  Register Now
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  // 2. REGISTER VIEW
  if (type === 'register') {
    return (
      <div className="bg-slate-50 min-h-screen py-14 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Subscribe for UKMLA Exam Questions</h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Fill the form below to unlock full access to 5,000+ MCQs and mock exams.
            </p>
          </div>

          {registerSuccess ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Registration Successful!</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Your account is set up. You now have full access to the UKMLA Question Bank.
              </p>
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-[#28897d] text-white font-semibold rounded-lg text-sm"
              >
                Start Practicing Questions
              </button>
            </div>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-6">
              {/* Account Credentials */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b pb-2">
                  1. Account Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      Username *
                    </label>
                    <input
                      type="text"
                      required
                      value={registerForm.username}
                      onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
                      placeholder="johndoe"
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-[#28897d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      required
                      value={registerForm.email}
                      onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                      placeholder="doctor@example.com"
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-[#28897d]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={registerForm.firstName}
                      onChange={(e) => setRegisterForm({ ...registerForm, firstName: e.target.value })}
                      placeholder="John"
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-[#28897d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={registerForm.lastName}
                      onChange={(e) => setRegisterForm({ ...registerForm, lastName: e.target.value })}
                      placeholder="Doe"
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-[#28897d]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      Password *
                    </label>
                    <input
                      type="password"
                      required
                      value={registerForm.password}
                      onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-[#28897d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      Repeat Password *
                    </label>
                    <input
                      type="password"
                      required
                      value={registerForm.confirmPassword}
                      onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-[#28897d]"
                    />
                  </div>
                </div>
              </div>

              {/* Plan Choice */}
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b pb-2">
                  2. Choose Subscription Plan
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SUBSCRIPTION_PLANS.map((p) => (
                    <label
                      key={p.id}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        registerForm.plan === p.id
                          ? 'border-[#28897d] bg-[#28897d]/5 ring-1 ring-[#28897d]'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="plan"
                        value={p.id}
                        checked={registerForm.plan === p.id}
                        onChange={() => setRegisterForm({ ...registerForm, plan: p.id })}
                        className="mt-1 text-[#28897d] focus:ring-[#28897d]"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-baseline">
                          <span className="text-xs font-bold text-slate-900">{p.name}</span>
                          <span className="text-xs font-extrabold text-[#28897d]">{p.price}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{p.period}</p>
                      </div>
                    </label>
                  ))}
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer pt-2">
                  <input
                    type="checkbox"
                    checked={registerForm.autoRenew}
                    onChange={(e) => setRegisterForm({ ...registerForm, autoRenew: e.target.checked })}
                    className="rounded border-slate-300 text-[#28897d] focus:ring-[#28897d]"
                  />
                  <span>Automatically renew subscription</span>
                </label>
              </div>

              {/* Secure Payment Details Box */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#28897d]" />
                    <span>Secure Encrypted Checkout</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <CreditCard className="w-4 h-4" />
                    <span>Cards &amp; Apple Pay</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500">
                  By clicking Register, you agree to our Terms &amp; Conditions and Refund Policy.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-[#28897d] hover:bg-[#206f65] text-white font-bold text-sm rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Complete Registration</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-xs text-slate-500">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/login/')}
                  className="text-[#28897d] font-bold hover:underline"
                >
                  Log in here
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  // 3. PASSWORD RESET
  if (type === 'password-reset') {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-slate-900">Reset Your Password</h1>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Please enter your username or email address. You will receive a link to create a new password via email.
            </p>
          </div>

          {resetSent ? (
            <div className="text-center py-6 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h2 className="text-lg font-bold text-slate-900">Password Reset Email Sent</h2>
              <p className="text-xs text-slate-600">
                If an account exists for {resetEmail}, you will receive a secure reset link shortly.
              </p>
              <button
                onClick={() => navigate('/login/')}
                className="mt-2 text-xs font-semibold text-[#28897d] hover:underline"
              >
                Return to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleResetSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Username or Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="doctor@example.com"
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#28897d]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-[#28897d] hover:bg-[#206f65] text-white font-semibold text-sm rounded-lg shadow transition-all"
              >
                Reset Password
              </button>

              <div className="text-center pt-4 text-xs text-slate-500">
                <button
                  type="button"
                  onClick={() => navigate('/login/')}
                  className="text-[#28897d] font-medium hover:underline"
                >
                  &larr; Back to Login
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  // 4. MANAGE SUBSCRIPTIONS
  return (
    <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Manage Subscriptions</h1>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            Please fill in your subscriber email address below to receive an instant access link to manage your plan or invoices.
          </p>
        </div>

        {manageSent ? (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h2 className="text-lg font-bold text-slate-900">Access Link Dispatched</h2>
            <p className="text-xs text-slate-600">
              Check your inbox ({manageEmail}) for your private subscription management portal link.
            </p>
          </div>
        ) : (
          <form onSubmit={handleManageSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Email Address:
              </label>
              <input
                type="email"
                required
                value={manageEmail}
                onChange={(e) => setManageEmail(e.target.value)}
                placeholder="Enter email address"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#28897d]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-[#28897d] hover:bg-[#206f65] text-white font-semibold text-sm rounded-lg shadow transition-all"
            >
              Send Link
            </button>

            <div className="text-center pt-2 text-xs text-slate-500">
              Need immediate assistance?{' '}
              <button
                type="button"
                onClick={() => navigate('/contact/')}
                className="text-[#28897d] font-medium hover:underline"
              >
                Contact Support
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

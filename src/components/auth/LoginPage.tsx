import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { RoleSelectDropdown } from './RoleSelectDropdown';
import { ForgotPasswordView } from './ForgotPasswordView';
import { OtpVerificationView } from './OtpVerificationView';
import { ResetPasswordView } from './ResetPasswordView';
import { LoginSuccessView } from './LoginSuccessView';
import { AccountLockedView } from './AccountLockedView';
import { demoAccounts } from '../../data/demoAccounts';
import type { UserRole } from '../../types';
import loginVisual from '../../assets/login_visual.jpg';
import {
  Zap,
  Building2,
  ShieldCheck,
  BarChart3,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Sparkles
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, authFlow, setAuthFlow } = useAuth();
  const { showToast } = useToast();

  const [selectedRole, setSelectedRole] = useState<UserRole>('Super Admin');
  const [emailOrMobile, setEmailOrMobile] = useState('admin@electrohub.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ role?: string; emailOrMobile?: string; password?: string }>({});

  const handleDemoAutofill = (demoRole: UserRole) => {
    const demo = demoAccounts.find((a) => a.role === demoRole);
    if (demo) {
      setSelectedRole(demo.role);
      setEmailOrMobile(demo.email);
      setPassword(demo.password);
      setErrors({});
      showToast('Demo Credentials Loaded', `Loaded credentials for ${demo.role} (${demo.name}).`, 'info');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Inline Validation
    const newErrors: { role?: string; emailOrMobile?: string; password?: string } = {};

    if (!selectedRole) {
      newErrors.role = 'Please select your role.';
    }

    if (!emailOrMobile.trim()) {
      newErrors.emailOrMobile = 'Enter a valid email or mobile number.';
    } else if (
      !emailOrMobile.includes('@') &&
      !/^\+?\d{10,12}$/.test(emailOrMobile.replace(/\s+/g, ''))
    ) {
      newErrors.emailOrMobile = 'Enter a valid email or 10-digit mobile number.';
    }

    if (!password) {
      newErrors.password = 'Please enter your password.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    setTimeout(() => {
      login({
        role: selectedRole,
        emailOrMobile: emailOrMobile.trim(),
        password,
        rememberMe,
      });
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-3 sm:p-6 lg:p-8 font-sans select-none">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px] border border-slate-800/40">
        
        {/* ================= LEFT PANEL (DESKTOP / TABLET) ================= */}
        <div className="lg:col-span-5 bg-[#0F2747] p-6 sm:p-8 lg:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Subtle Glow Backdrop */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-brand-600/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Top Brand Header */}
          <div className="relative z-10 space-y-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-lg shadow-brand-600/40">
                <Zap className="w-6 h-6 fill-white text-white" />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight text-white leading-none">ElectroHub</h1>
                <span className="text-[10px] text-cyan-400 font-semibold tracking-wider uppercase block mt-0.5">
                  Electronics Shop & Service System
                </span>
              </div>
            </div>
          </div>

          {/* Center 3D Showroom Visual & Headline */}
          <div className="relative z-10 my-6 sm:my-8 text-center space-y-4">
            <div className="space-y-1.5 text-left">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                Manage Your Business Smarter
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
                Manage sales, services, inventory, customers and finances from one powerful platform.
              </p>
            </div>

            {/* 3D Appliance Visual Showcase */}
            <div className="relative mx-auto max-w-sm rounded-2xl overflow-hidden border border-slate-700/60 shadow-2xl group">
              <img
                src={loginVisual}
                alt="ElectroHub Showroom Visual"
                className="w-full h-48 sm:h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2747] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-cyan-300 font-medium">
                <span>AC • Refrigerator • TV • Washer</span>
                <span className="font-bold text-white bg-brand-600/80 px-2 py-0.5 rounded text-[10px]">ERP v2.5</span>
              </div>
            </div>
          </div>

          {/* Bottom 3 Feature Pills */}
          <div className="relative z-10 grid grid-cols-3 gap-2 text-center pt-2 border-t border-slate-800/80">
            <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60 backdrop-blur-xs flex flex-col items-center">
              <Building2 className="w-4 h-4 text-cyan-400 mb-1" />
              <span className="text-[10px] font-bold text-slate-200 leading-tight">Multi-Branch</span>
            </div>

            <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60 backdrop-blur-xs flex flex-col items-center">
              <ShieldCheck className="w-4 h-4 text-emerald-400 mb-1" />
              <span className="text-[10px] font-bold text-slate-200 leading-tight">Secure & Reliable</span>
            </div>

            <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60 backdrop-blur-xs flex flex-col items-center">
              <BarChart3 className="w-4 h-4 text-purple-400 mb-1" />
              <span className="text-[10px] font-bold text-slate-200 leading-tight">Real-Time Analytics</span>
            </div>
          </div>
        </div>

        {/* ================= RIGHT PANEL (FORM / FLOW VIEWS) ================= */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 lg:p-12 text-slate-900 flex flex-col justify-between">
          
          {/* Top Bar: Language */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span>English (US)</span>
            </div>

            <span className="text-[11px] font-bold text-brand-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
              Production B2B SaaS
            </span>
          </div>

          {/* Child Flow Conditionals */}
          <div className="my-auto py-4 max-w-md mx-auto w-full">
            {authFlow === 'forgot-password' && <ForgotPasswordView />}
            {authFlow === 'otp-verification' && <OtpVerificationView />}
            {authFlow === 'reset-password' && <ResetPasswordView />}
            {authFlow === 'login-success' && <LoginSuccessView />}
            {authFlow === 'account-locked' && <AccountLockedView />}

            {authFlow === 'login' && (
              <div className="space-y-5 animate-in fade-in-50 duration-200">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Welcome Back! 👋
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Sign in to your ElectroHub account
                  </p>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  {/* Role Selector */}
                  <RoleSelectDropdown
                    value={selectedRole}
                    onChange={(r) => {
                      setSelectedRole(r);
                      setErrors((prev) => ({ ...prev, role: undefined }));
                    }}
                    error={errors.role}
                  />

                  {/* Email / Mobile */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email or Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        placeholder="admin@electrohub.com or 9823011223"
                        value={emailOrMobile}
                        onChange={(e) => {
                          setEmailOrMobile(e.target.value);
                          setErrors((prev) => ({ ...prev, emailOrMobile: undefined }));
                        }}
                        className={`w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-xl border bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all ${
                          errors.emailOrMobile ? 'border-rose-400 bg-rose-50/20' : 'border-slate-200 focus:border-brand-500'
                        }`}
                      />
                    </div>
                    {errors.emailOrMobile && (
                      <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.emailOrMobile}</p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-slate-700">
                        Password <span className="text-rose-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setAuthFlow('forgot-password')}
                        className="text-xs font-bold text-brand-600 hover:underline"
                      >
                        Forgot Password?
                      </button>
                    </div>

                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setErrors((prev) => ({ ...prev, password: undefined }));
                        }}
                        className={`w-full pl-9 pr-10 py-2.5 text-xs sm:text-sm rounded-xl border bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all ${
                          errors.password ? 'border-rose-400 bg-rose-50/20' : 'border-slate-200 focus:border-brand-500'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-[11px] text-rose-500 mt-1 font-medium">{errors.password}</p>
                    )}
                  </div>

                  {/* Remember Me Checkbox */}
                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-slate-600">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 text-brand-600 rounded border-slate-300 focus:ring-brand-500"
                      />
                      <span>Remember me</span>
                    </label>
                  </div>

                  {/* Primary Login Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 px-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md shadow-brand-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isLoading ? (
                      <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <KeyRound className="w-4 h-4" />
                        <span>Login</span>
                      </>
                    )}
                  </button>
                </form>

                {/* Quick Demo Switcher Bar */}
                <div className="pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-500" /> Demo Roles Autofill:
                    </span>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                    {demoAccounts.map((acc) => (
                      <button
                        key={acc.role}
                        type="button"
                        onClick={() => handleDemoAutofill(acc.role)}
                        className={`p-1.5 rounded-lg border text-[10px] font-bold transition-all text-center truncate ${
                          selectedRole === acc.role
                            ? 'bg-blue-50 border-brand-400 text-brand-700'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                        title={`Load ${acc.role} credentials`}
                      >
                        {acc.role}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Security Note */}
          <div className="pt-4 border-t border-slate-100 text-center">
            <p className="text-[11px] text-slate-400 font-medium flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Secure role-based access control enabled</span>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

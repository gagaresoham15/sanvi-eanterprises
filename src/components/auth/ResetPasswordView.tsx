import React, { useState, useMemo } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Lock, Eye, EyeOff, Check, X, ArrowLeft } from 'lucide-react';

export const ResetPasswordView: React.FC = () => {
  const { setAuthFlow, resetPassword } = useAuth();
  const { showToast } = useToast();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const criteria = useMemo(() => {
    return {
      length: newPassword.length >= 8,
      upper: /[A-Z]/.test(newPassword),
      lower: /[a-z]/.test(newPassword),
      number: /[0-9]/.test(newPassword),
      special: /[^A-Za-z0-9]/.test(newPassword),
    };
  }, [newPassword]);

  const strength = useMemo(() => {
    const passedCount = Object.values(criteria).filter(Boolean).length;
    if (passedCount <= 2) return { label: 'Weak', score: 1, color: 'bg-rose-500', text: 'text-rose-600' };
    if (passedCount === 3 || passedCount === 4) return { label: 'Good', score: 2, color: 'bg-amber-500', text: 'text-amber-600' };
    return { label: 'Strong', score: 3, color: 'bg-emerald-500', text: 'text-emerald-600' };
  }, [criteria]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      showToast('Password Mismatch', 'New password and confirm password do not match.', 'error');
      return;
    }

    if (!criteria.length) {
      showToast('Validation Error', 'Password must be at least 8 characters long.', 'warning');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      resetPassword(newPassword);
      setIsSubmitting(false);
    }, 450);
  };

  return (
    <div className="space-y-5 animate-in fade-in-50 duration-200">
      <div className="text-center space-y-1.5">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-brand-600 flex items-center justify-center mx-auto mb-2 shadow-2xs">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Reset Password</h2>
        <p className="text-xs text-slate-500 max-w-xs mx-auto">
          Create a new strong password for your ElectroHub account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            label="New Password *"
            type={showNew ? 'text' : 'password'}
            placeholder="••••••••"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="text-slate-400 hover:text-slate-600 p-1 pointer-events-auto"
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            }
            required
          />

          {/* Strength Meter Bar */}
          {newPassword && (
            <div className="mt-2 space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-500 font-medium">Strength:</span>
                <span className={`font-bold ${strength.text}`}>{strength.label}</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden flex gap-1">
                <div className={`h-full rounded-full flex-1 ${strength.score >= 1 ? strength.color : 'bg-slate-200'}`} />
                <div className={`h-full rounded-full flex-1 ${strength.score >= 2 ? strength.color : 'bg-slate-200'}`} />
                <div className={`h-full rounded-full flex-1 ${strength.score >= 3 ? strength.color : 'bg-slate-200'}`} />
              </div>
            </div>
          )}
        </div>

        <Input
          label="Confirm Password *"
          type={showConfirm ? 'text' : 'password'}
          placeholder="••••••••"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="text-slate-400 hover:text-slate-600 p-1 pointer-events-auto"
            >
              {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
          required
        />

        {/* Criteria Checklist */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1.5 text-[11px]">
          <span className="font-bold text-slate-700 block mb-1">Password Requirements:</span>
          <div className="grid grid-cols-2 gap-1.5 text-slate-600">
            <span className={`flex items-center gap-1.5 ${criteria.length ? 'text-emerald-600 font-bold' : ''}`}>
              {criteria.length ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5 text-slate-300" />}
              Min. 8 characters
            </span>
            <span className={`flex items-center gap-1.5 ${criteria.upper ? 'text-emerald-600 font-bold' : ''}`}>
              {criteria.upper ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5 text-slate-300" />}
              1 Uppercase letter
            </span>
            <span className={`flex items-center gap-1.5 ${criteria.lower ? 'text-emerald-600 font-bold' : ''}`}>
              {criteria.lower ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5 text-slate-300" />}
              1 Lowercase letter
            </span>
            <span className={`flex items-center gap-1.5 ${criteria.number ? 'text-emerald-600 font-bold' : ''}`}>
              {criteria.number ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5 text-slate-300" />}
              1 Number digit
            </span>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isSubmitting}
          className="w-full font-bold shadow-md shadow-brand-600/20 text-xs sm:text-sm"
        >
          Reset Password
        </Button>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={() => setAuthFlow('login')}
            className="text-xs font-semibold text-slate-500 hover:text-brand-600 inline-flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Login
          </button>
        </div>
      </form>
    </div>
  );
};

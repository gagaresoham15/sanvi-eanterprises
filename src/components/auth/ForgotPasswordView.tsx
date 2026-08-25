import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../context/AuthContext';
import { KeyRound, ArrowLeft, Mail } from 'lucide-react';

export const ForgotPasswordView: React.FC = () => {
  const { setAuthFlow, requestPasswordReset } = useAuth();
  const [emailOrMobile, setEmailOrMobile] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      requestPasswordReset(emailOrMobile);
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <div className="space-y-5 animate-in fade-in-50 duration-200">
      <div className="text-center space-y-1.5">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-brand-600 flex items-center justify-center mx-auto mb-2 shadow-2xs">
          <KeyRound className="w-6 h-6" />
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Forgot Password?</h2>
        <p className="text-xs text-slate-500 max-w-xs mx-auto">
          Enter your registered email or mobile number and we'll send a 6-digit OTP to reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Registered Email or Mobile *"
          type="text"
          placeholder="admin@electrohub.com or 9823011223"
          value={emailOrMobile}
          onChange={(e) => setEmailOrMobile(e.target.value)}
          leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
          required
        />

        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isSubmitting}
          className="w-full font-bold shadow-md shadow-brand-600/20 text-xs sm:text-sm"
        >
          Send Reset Link
        </Button>

        <div className="text-center pt-2">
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

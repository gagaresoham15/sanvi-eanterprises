import React from 'react';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { Lock, ArrowLeft, RefreshCw } from 'lucide-react';

export const AccountLockedView: React.FC = () => {
  const { lockoutTimer, unlockAccount, setAuthFlow } = useAuth();

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins < 10 ? `0${mins}` : mins}:${secs < 10 ? `0${secs}` : secs}`;
  };

  return (
    <div className="py-6 text-center space-y-4 animate-in fade-in-50 duration-200">
      <div className="w-16 h-16 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto shadow-md shadow-rose-500/20">
        <Lock className="w-8 h-8" />
      </div>

      <div className="space-y-1.5">
        <h3 className="text-xl sm:text-2xl font-black text-rose-600 tracking-tight">Account Locked!</h3>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xs mx-auto leading-relaxed">
          Too many failed login attempts. Your account has been temporarily locked for security.
        </p>
      </div>

      <div className="p-4 bg-rose-50 border border-rose-200/80 rounded-2xl max-w-xs mx-auto space-y-1">
        <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider block">Security Lockout Timer</span>
        <span className="text-2xl font-black text-rose-600 font-mono block tabular-nums">
          {formatTimer(lockoutTimer)}
        </span>
        <p className="text-[10px] text-rose-700/80">Try again after the timer expires, or unlock using Admin OTP.</p>
      </div>

      <div className="pt-2 space-y-2 max-w-xs mx-auto">
        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={unlockAccount}
          leftIcon={<RefreshCw className="w-4 h-4 text-brand-600" />}
          className="w-full text-xs font-bold border-slate-300"
        >
          Quick Unlock (Demo Admin Reset)
        </Button>

        <button
          type="button"
          onClick={() => setAuthFlow('login')}
          className="text-xs font-semibold text-slate-500 hover:text-brand-600 inline-flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Login Screen
        </button>
      </div>
    </div>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ShieldCheck, ArrowLeft, RefreshCw } from 'lucide-react';

export const OtpVerificationView: React.FC = () => {
  const { setAuthFlow, verifyOtp, resetTarget } = useAuth();
  const { showToast } = useToast();

  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [timer, setTimer] = useState<number>(45);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Move to next box
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted) {
      const newOtp = [...otp];
      for (let i = 0; i < pasted.length; i++) {
        newOtp[i] = pasted[i];
      }
      setOtp(newOtp);
      inputRefs.current[Math.min(5, pasted.length)]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = otp.join('');
    if (fullCode.length !== 6) {
      showToast('Incomplete Code', 'Please enter all 6 verification digits.', 'warning');
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      verifyOtp(fullCode);
      setIsVerifying(false);
    }, 450);
  };

  const handleResend = () => {
    setTimer(45);
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
    showToast('Code Resent', `A new verification code was dispatched to ${resetTarget}.`, 'info');
  };

  return (
    <div className="space-y-5 animate-in fade-in-50 duration-200">
      <div className="text-center space-y-1.5">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-brand-600 flex items-center justify-center mx-auto mb-2 shadow-2xs">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Verify Your Account</h2>
        <p className="text-xs text-slate-500 max-w-xs mx-auto">
          Enter the 6-digit verification code sent to <strong className="text-slate-800">{resetTarget}</strong>
        </p>
      </div>

      <form onSubmit={handleVerify} className="space-y-5">
        {/* 6 OTP Input Boxes */}
        <div className="flex items-center justify-center gap-2 sm:gap-2.5">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => { inputRefs.current[idx] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={handlePaste}
              className="w-10 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 focus:bg-white transition-all text-slate-900"
            />
          ))}
        </div>

        <div className="text-center">
          {timer > 0 ? (
            <p className="text-xs text-slate-400 font-medium">
              Resend Code in <span className="text-brand-600 font-bold font-mono">00:{timer < 10 ? `0${timer}` : timer}</span>
            </p>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="text-xs font-bold text-brand-600 hover:underline inline-flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Resend Code
            </button>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isVerifying}
          className="w-full font-bold shadow-md shadow-brand-600/20 text-xs sm:text-sm"
        >
          Verify OTP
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

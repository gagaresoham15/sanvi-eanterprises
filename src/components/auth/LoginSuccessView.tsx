import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle2 } from 'lucide-react';

export const LoginSuccessView: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="py-8 text-center space-y-4 animate-in zoom-in-95 duration-200">
      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md shadow-emerald-500/20 animate-bounce">
        <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
      </div>

      <div className="space-y-1">
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Login Successful!</h3>
        <p className="text-xs sm:text-sm text-slate-500">
          Welcome back, <strong className="text-slate-800">{user?.name}</strong>.
        </p>
        <span className="text-[11px] font-semibold text-brand-600 bg-blue-50 px-2.5 py-0.5 rounded-full inline-block mt-1">
          {user?.role} Session ({user?.branchName})
        </span>
      </div>

      <div className="max-w-xs mx-auto pt-4 space-y-2">
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 rounded-full w-full animate-pulse transition-all duration-1000" />
        </div>
        <p className="text-[11px] text-slate-400">Loading module workspace...</p>
      </div>
    </div>
  );
};

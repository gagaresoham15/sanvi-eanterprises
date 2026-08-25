import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { ShieldOff, LayoutDashboard, ArrowLeft, Lock } from 'lucide-react';

export const AccessDeniedPage: React.FC = () => {
  const { user } = useAuth();
  const { setActiveNav } = useApp();

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4 animate-in fade-in duration-200">
      <Card className="max-w-md w-full p-6 sm:p-8 text-center space-y-5 border-rose-200/80 shadow-lg">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto shadow-sm">
          <ShieldOff className="w-8 h-8" />
        </div>

        <div className="space-y-1.5">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 uppercase tracking-wider inline-block">
            403 Forbidden Access
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Access Denied</h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
            You don't have permission to access this module with your current assigned role.
          </p>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs text-slate-600 space-y-1">
          <p className="flex items-center justify-center gap-1.5 font-semibold text-slate-800">
            <Lock className="w-3.5 h-3.5 text-rose-500" />
            Active Role: <span className="text-brand-600 font-bold">{user?.role || 'Guest'}</span>
          </p>
          <p className="text-[11px] text-slate-400">Assigned Branch: {user?.branchName || 'Default'}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => setActiveNav(user?.defaultNav || 'Dashboard')}
            leftIcon={<LayoutDashboard className="w-4 h-4" />}
            className="w-full sm:w-auto font-semibold text-xs sm:text-sm"
          >
            Go to Dashboard
          </Button>

          <Button
            variant="outline"
            size="md"
            onClick={() => window.history.back()}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            className="w-full sm:w-auto text-xs sm:text-sm"
          >
            Go Back
          </Button>
        </div>
      </Card>
    </div>
  );
};

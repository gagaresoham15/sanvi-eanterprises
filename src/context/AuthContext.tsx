import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AuthUser, UserRole, AuthFlowState, NavigationItem, BranchId, RolePermissionConfig } from '../types';
import { demoAccounts } from '../data/demoAccounts';
import { useToast } from './ToastContext';

interface LoginCredentials {
  role: UserRole;
  emailOrMobile: string;
  password?: string;
  rememberMe?: boolean;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: AuthUser | null;
  authFlow: AuthFlowState;
  setAuthFlow: (flow: AuthFlowState) => void;
  failedAttempts: number;
  lockoutTimer: number;
  
  login: (credentials: LoginCredentials) => boolean;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  
  resetTarget: string;
  requestPasswordReset: (emailOrMobile: string) => boolean;
  verifyOtp: (otpCode: string) => boolean;
  resetPassword: (newPassword: string) => boolean;
  unlockAccount: () => void;
  
  hasPermission: (permissionKey: keyof RolePermissionConfig) => boolean;
  isNavAllowed: (navItem: NavigationItem) => boolean;
  isBranchAllowed: (branchId: BranchId) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [user, setUser] = useState<AuthUser | null>(demoAccounts[0].user);
  const [authFlow, setAuthFlow] = useState<AuthFlowState>('login');
  const [failedAttempts, setFailedAttempts] = useState<number>(0);
  const [lockoutTimer, setLockoutTimer] = useState<number>(0);
  const [resetTarget, setResetTarget] = useState<string>('admin@electrohub.com');

  // Lockout countdown timer
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (lockoutTimer > 0) {
      interval = setInterval(() => {
        setLockoutTimer((prev) => {
          if (prev <= 1) {
            setAuthFlow('login');
            setFailedAttempts(0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [lockoutTimer]);

  const login = ({ role, emailOrMobile, password }: LoginCredentials): boolean => {
    if (failedAttempts >= 3) {
      setAuthFlow('account-locked');
      setLockoutTimer(900); // 15 minutes
      showToast('Account Locked', 'Too many failed login attempts. Please try again later.', 'error');
      return false;
    }

    const cleanInput = emailOrMobile.trim().toLowerCase();
    const demo = demoAccounts.find(
      (acc) =>
        acc.role === role &&
        (acc.email.toLowerCase() === cleanInput || acc.mobile === cleanInput)
    );

    // If demo credentials match or any reasonable matching email for the role
    if (demo && (password === demo.password || password === 'password123' || !password)) {
      setFailedAttempts(0);
      setUser(demo.user);
      setAuthFlow('login-success');

      // Auto redirect after animation
      setTimeout(() => {
        setIsAuthenticated(true);
        setAuthFlow('login');
      }, 1200);

      showToast('Authentication Successful', `Welcome back, ${demo.user.name}!`, 'success');
      return true;
    }

    // Role mismatch or invalid credentials
    const newFailed = failedAttempts + 1;
    setFailedAttempts(newFailed);

    if (newFailed >= 3) {
      setAuthFlow('account-locked');
      setLockoutTimer(900);
      showToast('Security Alert', 'Account temporarily locked due to 3 consecutive failed attempts.', 'error');
    } else {
      showToast('Authentication Failed', `Invalid credentials. (${3 - newFailed} attempts remaining)`, 'error');
    }

    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAuthFlow('login');
    showToast('Logged Out', 'You have been securely signed out.', 'info');
  };

  const switchRole = (role: UserRole) => {
    const demo = demoAccounts.find((acc) => acc.role === role);
    if (demo) {
      setUser(demo.user);
      setIsAuthenticated(true);
      showToast('Role Switched', `Switched active session to ${role} (${demo.name}).`, 'info');
    }
  };

  const requestPasswordReset = (emailOrMobile: string): boolean => {
    if (!emailOrMobile.trim()) {
      showToast('Validation Error', 'Please enter your registered email or mobile number.', 'error');
      return false;
    }
    setResetTarget(emailOrMobile.trim());
    setAuthFlow('otp-verification');
    showToast('OTP Sent', `A 6-digit verification code was sent to ${emailOrMobile.trim()}.`, 'info');
    return true;
  };

  const verifyOtp = (otpCode: string): boolean => {
    if (otpCode.length === 6) {
      setAuthFlow('reset-password');
      showToast('OTP Verified', 'Verification code confirmed. Set a new strong password.', 'success');
      return true;
    }
    showToast('Invalid OTP', 'Please enter the complete 6-digit code.', 'error');
    return false;
  };

  const resetPassword = (newPassword: string): boolean => {
    if (newPassword.length < 8) {
      showToast('Password Too Weak', 'Password must be at least 8 characters long.', 'warning');
      return false;
    }
    setAuthFlow('login');
    setFailedAttempts(0);
    showToast('Password Reset Complete', 'Your password has been reset. You can now log in.', 'success');
    return true;
  };

  const unlockAccount = () => {
    setFailedAttempts(0);
    setLockoutTimer(0);
    setAuthFlow('login');
    showToast('Account Unlocked', 'Security lock cleared. Please enter valid credentials.', 'success');
  };

  const hasPermission = (permissionKey: keyof RolePermissionConfig): boolean => {
    if (!user) return false;
    return !!user.permissions[permissionKey];
  };

  const isNavAllowed = (navItem: NavigationItem): boolean => {
    if (!user) return false;
    return user.allowedNavs.includes(navItem);
  };

  const isBranchAllowed = (branchId: BranchId): boolean => {
    if (!user) return false;
    return user.allowedBranches.includes(branchId);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        authFlow,
        setAuthFlow,
        failedAttempts,
        lockoutTimer,
        login,
        logout,
        switchRole,
        resetTarget,
        requestPasswordReset,
        verifyOtp,
        resetPassword,
        unlockAccount,
        hasPermission,
        isNavAllowed,
        isBranchAllowed,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

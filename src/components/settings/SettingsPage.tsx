import React, { useState } from 'react';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import {
  Building2,
  GitBranch,
  Users,
  Shield,
  FileText,
  Activity,
  Plus,
  Save,
  CheckCircle2,
  XCircle,
  Upload
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const {
    settingsSubView,
    setSettingsSubView,
    systemUsers,
    rolePermissions,
    activityLogs,
    setIsAddUserModalOpen,
  } = useApp();

  const { showToast } = useToast();

  // Form states
  const [businessName, setBusinessName] = useState('ElectroHub Enterprises');
  const [gstin, setGstin] = useState('27AAACE1234F1Z5');
  const [phone, setPhone] = useState('+91 22 4589 1200');
  const [email, setEmail] = useState('contact@electrohub.com');
  const [address, setAddress] = useState('Plot 45, Senapati Bapat Marg, Dadar West, Mumbai - 400028');
  
  const [invoicePrefix, setInvoicePrefix] = useState('INV');
  const [taxRate, setTaxRate] = useState<number>(18);
  const [currency, setCurrency] = useState('INR (₹)');
  const [dateFormat, setDateFormat] = useState('DD MMM YYYY');
  
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [lowStockAlerts, setLowStockAlerts] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);

  const handleSaveBusiness = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Settings Saved', 'Business configuration updated successfully.', 'success');
  };

  const handleSaveSystem = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('System Updated', 'System preferences and formatting rules updated.', 'success');
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">System Settings</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure business identity, branch hubs, team roles, permissions & invoice standards
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-white px-4 pt-3 rounded-xl shadow-card overflow-x-auto">
        {[
          { key: 'business', label: 'Business Profile', icon: Building2 },
          { key: 'branches', label: 'Branch Setup', icon: GitBranch },
          { key: 'users', label: 'Users & Roles', icon: Users },
          { key: 'roles', label: 'Role Permissions', icon: Shield },
          { key: 'system', label: 'System & Invoices', icon: FileText },
          { key: 'activity', label: 'Activity Audit Log', icon: Activity },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setSettingsSubView(t.key as any)}
              className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${
                settingsSubView === t.key
                  ? 'border-brand-600 text-brand-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Business Profile */}
      {settingsSubView === 'business' && (
        <form onSubmit={handleSaveBusiness}>
          <Card className="p-4 sm:p-6 space-y-5 max-w-4xl">
            <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Company & Organization Identity</CardTitle>
                <CardDescription className="text-xs">Your business details appear on all printed sales invoices and service work orders</CardDescription>
              </div>
            </div>

            <div className="flex items-center gap-4 pb-2">
              <div className="w-16 h-16 rounded-2xl bg-brand-600 text-white flex items-center justify-center font-black text-2xl shadow-md">
                EH
              </div>
              <div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  leftIcon={<Upload className="w-3.5 h-3.5 text-brand-600" />}
                  className="text-xs"
                >
                  Change Logo
                </Button>
                <p className="text-[11px] text-slate-400 mt-1">Recommended: Square PNG/SVG, max 2MB</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Business / Trading Name *"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                required
              />

              <Input
                label="GSTIN Number *"
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                required
              />

              <Input
                label="Primary Phone Contact *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />

              <Input
                label="Official Email Address *"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <div className="sm:col-span-2">
                <Input
                  label="Registered Head Office Address *"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <Button
                type="submit"
                variant="primary"
                size="md"
                leftIcon={<Save className="w-4 h-4" />}
                className="text-xs sm:text-sm font-semibold"
              >
                Save Business Profile
              </Button>
            </div>
          </Card>
        </form>
      )}

      {/* Tab 2: Branch Setup */}
      {settingsSubView === 'branches' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center font-bold text-xs">
                  B1
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Branch 1 - Mumbai Main</h4>
                  <span className="text-[10px] text-slate-400 font-mono">CODE: BR-MUM-01</span>
                </div>
              </div>
              <StatusBadge status="Active" size="sm" />
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <p><strong>Manager:</strong> Rahul Jadhav</p>
              <p><strong>Phone:</strong> +91 22 4589 1201</p>
              <p><strong>Address:</strong> Plot 45, Senapati Bapat Marg, Dadar West, Mumbai - 400028</p>
              <p><strong>Active Staff:</strong> 9 Technicians & Sales Executives</p>
            </div>
          </Card>

          <Card className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold text-xs">
                  B2
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Branch 2 - Pune East</h4>
                  <span className="text-[10px] text-slate-400 font-mono">CODE: BR-PUN-02</span>
                </div>
              </div>
              <StatusBadge status="Active" size="sm" />
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <p><strong>Manager:</strong> Pooja Deshmukh</p>
              <p><strong>Phone:</strong> +91 20 6790 3344</p>
              <p><strong>Address:</strong> Shop 12-14, East Avenue Road, Kalyani Nagar, Pune - 411006</p>
              <p><strong>Active Staff:</strong> 7 Technicians & Sales Executives</p>
            </div>
          </Card>
        </div>
      )}

      {/* Tab 3: Users Management */}
      {settingsSubView === 'users' && (
        <Card className="p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-3 border-b border-slate-100 gap-2">
            <div>
              <CardTitle className="text-sm sm:text-base">User Directory & Logins</CardTitle>
              <CardDescription className="text-xs">Manage system logins, roles and access permissions</CardDescription>
            </div>

            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => setIsAddUserModalOpen(true)}
              leftIcon={<Plus className="w-3.5 h-3.5" />}
            >
              + Add User
            </Button>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-3.5 py-2.5">Name</th>
                  <th className="px-3.5 py-2.5">Email</th>
                  <th className="px-3.5 py-2.5">Role</th>
                  <th className="px-3.5 py-2.5">Branch</th>
                  <th className="px-3.5 py-2.5">Status</th>
                  <th className="px-3.5 py-2.5">Last Login</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {systemUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/50">
                    <td className="px-3.5 py-2.5 font-bold text-slate-900">{u.name}</td>
                    <td className="px-3.5 py-2.5 text-slate-600 font-mono text-[11px]">{u.email}</td>
                    <td className="px-3.5 py-2.5">
                      <span className="font-semibold text-brand-700 bg-blue-50 px-2 py-0.5 rounded text-[11px] border border-blue-200">
                        {u.role}
                      </span>
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-600">{u.branch}</td>
                    <td className="px-3.5 py-2.5">
                      <StatusBadge status={u.status} size="sm" />
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-500 text-[11px]">{u.lastLogin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Tab 4: Role Permissions Matrix */}
      {settingsSubView === 'roles' && (
        <Card className="p-4 sm:p-5">
          <div className="pb-3 mb-3 border-b border-slate-100">
            <CardTitle className="text-sm sm:text-base">Role Permissions Access Matrix</CardTitle>
            <CardDescription className="text-xs">Granular module access rights across operational staff roles</CardDescription>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-3.5 py-2.5">Role Name</th>
                  <th className="px-3.5 py-2.5">Description</th>
                  <th className="px-3.5 py-2.5 text-center">Dashboard</th>
                  <th className="px-3.5 py-2.5 text-center">Sales</th>
                  <th className="px-3.5 py-2.5 text-center">Services</th>
                  <th className="px-3.5 py-2.5 text-center">Stock</th>
                  <th className="px-3.5 py-2.5 text-center">Reports</th>
                  <th className="px-3.5 py-2.5 text-center">Settings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {rolePermissions.map((rp) => (
                  <tr key={rp.roleName} className="hover:bg-slate-50/50">
                    <td className="px-3.5 py-2.5 font-bold text-slate-900">{rp.roleName}</td>
                    <td className="px-3.5 py-2.5 text-slate-600 max-w-[240px] truncate">{rp.description}</td>
                    <td className="px-3.5 py-2.5 text-center">
                      {rp.permissions.dashboard ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <XCircle className="w-4 h-4 text-slate-300 mx-auto" />}
                    </td>
                    <td className="px-3.5 py-2.5 text-center">
                      {rp.permissions.sales ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <XCircle className="w-4 h-4 text-slate-300 mx-auto" />}
                    </td>
                    <td className="px-3.5 py-2.5 text-center">
                      {rp.permissions.services ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <XCircle className="w-4 h-4 text-slate-300 mx-auto" />}
                    </td>
                    <td className="px-3.5 py-2.5 text-center">
                      {rp.permissions.stock ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <XCircle className="w-4 h-4 text-slate-300 mx-auto" />}
                    </td>
                    <td className="px-3.5 py-2.5 text-center">
                      {rp.permissions.reports ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <XCircle className="w-4 h-4 text-slate-300 mx-auto" />}
                    </td>
                    <td className="px-3.5 py-2.5 text-center">
                      {rp.permissions.settings ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : <XCircle className="w-4 h-4 text-slate-300 mx-auto" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Tab 5: System & Invoice Settings */}
      {settingsSubView === 'system' && (
        <form onSubmit={handleSaveSystem}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
            <Card className="p-4 sm:p-5 space-y-4">
              <div className="pb-2 border-b border-slate-100">
                <CardTitle className="text-sm sm:text-base">Invoice & Billing Format</CardTitle>
                <CardDescription className="text-xs">Configure prefixes and tax rates</CardDescription>
              </div>

              <Input
                label="Invoice Prefix Code *"
                value={invoicePrefix}
                onChange={(e) => setInvoicePrefix(e.target.value)}
                placeholder="e.g. INV"
                required
              />

              <Input
                label="Standard GST Tax Rate (%) *"
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value))}
                required
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Default Currency
                </label>
                <Select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  options={[
                    { value: 'INR (₹)', label: 'INR — Indian Rupee (₹)' },
                    { value: 'USD ($)', label: 'USD — US Dollar ($)' },
                  ]}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Date Display Format
                </label>
                <Select
                  value={dateFormat}
                  onChange={(e) => setDateFormat(e.target.value)}
                  options={[
                    { value: 'DD MMM YYYY', label: 'DD MMM YYYY (e.g. 12 May 2024)' },
                    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
                    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
                  ]}
                />
              </div>
            </Card>

            <Card className="p-4 sm:p-5 space-y-4">
              <div className="pb-2 border-b border-slate-100">
                <CardTitle className="text-sm sm:text-base">System Automation & Alerts</CardTitle>
                <CardDescription className="text-xs">Notification triggers & backups</CardDescription>
              </div>

              <div className="space-y-3 text-xs">
                <label className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <span>Enable Email Notifications</span>
                  <input
                    type="checkbox"
                    checked={emailNotifications}
                    onChange={(e) => setEmailNotifications(e.target.checked)}
                    className="w-4 h-4 text-brand-600 rounded"
                  />
                </label>

                <label className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <span>Enable SMS / WhatsApp Alerts</span>
                  <input
                    type="checkbox"
                    checked={smsNotifications}
                    onChange={(e) => setSmsNotifications(e.target.checked)}
                    className="w-4 h-4 text-brand-600 rounded"
                  />
                </label>

                <label className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <span>Low Stock Safety Alerts</span>
                  <input
                    type="checkbox"
                    checked={lowStockAlerts}
                    onChange={(e) => setLowStockAlerts(e.target.checked)}
                    className="w-4 h-4 text-brand-600 rounded"
                  />
                </label>

                <label className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <span>Nightly Automated Cloud Backup</span>
                  <input
                    type="checkbox"
                    checked={autoBackup}
                    onChange={(e) => setAutoBackup(e.target.checked)}
                    className="w-4 h-4 text-brand-600 rounded"
                  />
                </label>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  leftIcon={<Save className="w-4 h-4" />}
                  className="w-full text-xs font-semibold"
                >
                  Save System Settings
                </Button>
              </div>
            </Card>
          </div>
        </form>
      )}

      {/* Tab 6: Activity Audit Log */}
      {settingsSubView === 'activity' && (
        <Card className="p-4 sm:p-5">
          <div className="pb-3 mb-3 border-b border-slate-100">
            <CardTitle className="text-sm sm:text-base">System Activity Audit Trail</CardTitle>
            <CardDescription className="text-xs">Immutable audit trail of sales, service completions, stock movements & logins</CardDescription>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-3.5 py-2.5">Date & Time</th>
                  <th className="px-3.5 py-2.5">User</th>
                  <th className="px-3.5 py-2.5">Action</th>
                  <th className="px-3.5 py-2.5">Module</th>
                  <th className="px-3.5 py-2.5">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {activityLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50">
                    <td className="px-3.5 py-2.5 font-medium text-slate-600 whitespace-nowrap">{log.timestamp}</td>
                    <td className="px-3.5 py-2.5 font-bold text-slate-900">{log.user}</td>
                    <td className="px-3.5 py-2.5 font-semibold text-brand-700">{log.action}</td>
                    <td className="px-3.5 py-2.5">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px] font-medium">
                        {log.module}
                      </span>
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-600">{log.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

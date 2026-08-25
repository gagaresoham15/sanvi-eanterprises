import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import {
  mockCustomerServicesHistory,
  mockCustomerPaymentsHistory,
} from '../../data/mockData';
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  ShoppingBag,
  Wrench,
  CreditCard,
  Plus,
  Eye,
  Clock,
} from 'lucide-react';

export const CustomerDetailsPage: React.FC = () => {
  const {
    selectedCustomer,
    customers,
    invoices,
    setCustomersSubView,
    navigateToInvoice,
    navigateToCreateSale,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'purchases' | 'services' | 'payments'>('purchases');

  const customer = selectedCustomer || customers[0];

  if (!customer) return null;

  // Filter invoices for this customer
  const customerInvoices = invoices.filter(
    (inv) => inv.customerId === customer.id || inv.customerName.toLowerCase() === customer.name.toLowerCase()
  );

  // Fallback service and payment records
  const serviceHistory = mockCustomerServicesHistory[customer.id] || mockCustomerServicesHistory['CUST1001'] || [];
  const paymentHistory = mockCustomerPaymentsHistory[customer.id] || mockCustomerPaymentsHistory['CUST1001'] || [];

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Navigation & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setCustomersSubView('list')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Customers Directory"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Customer Details - {customer.name}
            </h2>
            <p className="text-xs text-slate-500">Customer 360 profile, purchase ledger & service records</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCustomersSubView('list')}
          >
            Back to List
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigateToCreateSale(customer)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            New Sale
          </Button>
        </div>
      </div>

      {/* Customer Header Banner */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-brand-600 text-white font-bold text-xl flex items-center justify-center shadow-md">
              {customer.name.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">{customer.name}</h3>
                <span className="text-[11px] font-semibold bg-blue-50 text-brand-700 px-2 py-0.5 rounded-full border border-blue-200/60">
                  {customer.id}
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {customer.branch === 'branch-1' ? 'Branch 1 - Mumbai Main' : 'Branch 2 - Pune East'}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400" /> {customer.mobile}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400" /> {customer.email}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" /> {customer.address}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* 4 Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
        <Card className="p-3.5 sm:p-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center">
              <ShoppingBag className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs text-slate-500 font-semibold">Total Purchase</span>
          </div>
          <p className="text-lg sm:text-xl font-bold text-slate-900 mt-2 tabular-nums">
            {formatCurrency(customer.totalPurchases)}
          </p>
        </Card>

        <Card className="p-3.5 sm:p-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center">
              <Wrench className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs text-slate-500 font-semibold">Total Services</span>
          </div>
          <p className="text-lg sm:text-xl font-bold text-slate-900 mt-2 tabular-nums">
            {formatCurrency(customer.totalServices)}
          </p>
        </Card>

        <Card className="p-3.5 sm:p-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <CreditCard className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs text-slate-500 font-semibold">Pending Payment</span>
          </div>
          <p className={`text-lg sm:text-xl font-bold mt-2 tabular-nums ${customer.pendingPayment > 0 ? 'text-rose-600' : 'text-slate-800'}`}>
            {formatCurrency(customer.pendingPayment)}
          </p>
        </Card>

        <Card className="p-3.5 sm:p-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs text-slate-500 font-semibold">Last Activity</span>
          </div>
          <p className="text-lg sm:text-xl font-bold text-slate-900 mt-2">
            {customer.lastActivity}
          </p>
        </Card>
      </div>

      {/* Tabs & Content Container */}
      <Card className="p-4 sm:p-5">
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 mb-4 overflow-x-auto">
          {[
            { key: 'overview', label: 'Overview' },
            { key: 'purchases', label: 'Purchase History' },
            { key: 'services', label: 'Service History' },
            { key: 'payments', label: 'Payment History' },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveTab(t.key as any)}
              className={`pb-2.5 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === t.key
                  ? 'border-brand-600 text-brand-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-2 text-xs">
                <h4 className="font-bold text-slate-800 text-sm mb-1">Account Information</h4>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Customer ID:</span>
                  <span className="font-semibold text-slate-800">{customer.id}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Full Name:</span>
                  <span className="font-semibold text-slate-800">{customer.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Mobile Phone:</span>
                  <span className="font-semibold text-slate-800">{customer.mobile}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Alternate Phone:</span>
                  <span className="font-semibold text-slate-800">{customer.alternateMobile || 'None'}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Email:</span>
                  <span className="font-semibold text-slate-800">{customer.email}</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-2 text-xs">
                <h4 className="font-bold text-slate-800 text-sm mb-1">Address & Notes</h4>
                <div className="py-1 border-b border-slate-200/60">
                  <span className="text-slate-500 block mb-0.5">Billing Address:</span>
                  <span className="font-medium text-slate-800">{customer.address}, {customer.city}</span>
                </div>
                <div className="py-1 border-b border-slate-200/60">
                  <span className="text-slate-500 block mb-0.5">Account Created:</span>
                  <span className="font-medium text-slate-800">{customer.createdAt}</span>
                </div>
                <div className="py-1">
                  <span className="text-slate-500 block mb-0.5">Preferences / Notes:</span>
                  <span className="font-medium text-slate-700 italic">{customer.notes || 'No special notes recorded.'}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Purchase History */}
        {activeTab === 'purchases' && (
          <div className="overflow-x-auto rounded-lg border border-slate-200 animate-in fade-in duration-150">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-3.5 py-2.5">Invoice No.</th>
                  <th className="px-3.5 py-2.5">Date</th>
                  <th className="px-3.5 py-2.5 text-center">Items</th>
                  <th className="px-3.5 py-2.5 text-right">Amount</th>
                  <th className="px-3.5 py-2.5">Payment Status</th>
                  <th className="px-3.5 py-2.5 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {customerInvoices.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400 text-xs">
                      No purchase invoices recorded yet.
                    </td>
                  </tr>
                ) : (
                  customerInvoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50/50">
                      <td className="px-3.5 py-2.5 font-bold text-brand-600">
                        <button
                          type="button"
                          onClick={() => navigateToInvoice(inv)}
                          className="hover:underline"
                        >
                          {inv.invoiceNumber}
                        </button>
                      </td>
                      <td className="px-3.5 py-2.5 text-slate-600">{inv.date}</td>
                      <td className="px-3.5 py-2.5 text-center font-semibold text-slate-700">
                        {inv.itemsCount || inv.items.length}
                      </td>
                      <td className="px-3.5 py-2.5 text-right font-bold text-slate-900 tabular-nums">
                        {formatCurrency(inv.grandTotal)}
                      </td>
                      <td className="px-3.5 py-2.5">
                        <StatusBadge status={inv.paymentStatus} size="sm" />
                      </td>
                      <td className="px-3.5 py-2.5 text-center">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-6.5 text-[11px] px-2 py-0 border-slate-200"
                          onClick={() => navigateToInvoice(inv)}
                          leftIcon={<Eye className="w-3 h-3" />}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Service History */}
        {activeTab === 'services' && (
          <div className="overflow-x-auto rounded-lg border border-slate-200 animate-in fade-in duration-150">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-3.5 py-2.5">Service ID</th>
                  <th className="px-3.5 py-2.5">Appliance</th>
                  <th className="px-3.5 py-2.5">Problem Reported</th>
                  <th className="px-3.5 py-2.5">Technician</th>
                  <th className="px-3.5 py-2.5">Date</th>
                  <th className="px-3.5 py-2.5">Status</th>
                  <th className="px-3.5 py-2.5 text-right">Charges</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {serviceHistory.map((s) => (
                  <tr key={s.serviceId} className="hover:bg-slate-50/50">
                    <td className="px-3.5 py-2.5 font-bold text-brand-600">{s.serviceId}</td>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-800">{s.appliance}</td>
                    <td className="px-3.5 py-2.5 text-slate-600">{s.problem}</td>
                    <td className="px-3.5 py-2.5 text-slate-700">{s.technician}</td>
                    <td className="px-3.5 py-2.5 text-slate-500">{s.date}</td>
                    <td className="px-3.5 py-2.5">
                      <StatusBadge status={s.status} size="sm" />
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-bold text-slate-900 tabular-nums">
                      {formatCurrency(s.charges)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 4: Payment History */}
        {activeTab === 'payments' && (
          <div className="overflow-x-auto rounded-lg border border-slate-200 animate-in fade-in duration-150">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-3.5 py-2.5">Date</th>
                  <th className="px-3.5 py-2.5">Reference #</th>
                  <th className="px-3.5 py-2.5">Type</th>
                  <th className="px-3.5 py-2.5 text-right">Amount</th>
                  <th className="px-3.5 py-2.5">Method</th>
                  <th className="px-3.5 py-2.5">Related To</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {paymentHistory.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50">
                    <td className="px-3.5 py-2.5 text-slate-600">{p.date}</td>
                    <td className="px-3.5 py-2.5 font-mono font-semibold text-slate-800">{p.reference}</td>
                    <td className="px-3.5 py-2.5 text-slate-700">{p.type}</td>
                    <td className="px-3.5 py-2.5 text-right font-bold text-emerald-600 tabular-nums">
                      {formatCurrency(p.amount)}
                    </td>
                    <td className="px-3.5 py-2.5 font-medium text-slate-700">{p.method}</td>
                    <td className="px-3.5 py-2.5 font-semibold text-brand-600">{p.relatedTo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Truck,
  Plus
} from 'lucide-react';

export const SupplierDetailsPage: React.FC = () => {
  const { selectedSupplier, suppliers, setSuppliersSubView, navigateToCreatePurchase } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'purchaseHistory' | 'paymentHistory'>('overview');

  const sup = selectedSupplier || suppliers[0];

  if (!sup) return null;

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSuppliersSubView('list')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Suppliers Directory"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                {sup.name}
              </h2>
              <StatusBadge status={sup.status} size="sm" />
            </div>
            <p className="text-xs text-slate-500">Vendor profile, purchase invoices ledger and payment history</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigateToCreatePurchase(sup)}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            + Create Purchase
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setSuppliersSubView('list')}
          >
            Back to List
          </Button>
        </div>
      </div>

      {/* Profile Header & 4 KPI Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Contact Profile Card (1 col) */}
        <Card className="p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-600 flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">{sup.name}</h4>
              <span className="text-[11px] text-slate-500">{sup.contactPerson}</span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{sup.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{sup.email}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
              <span className="leading-snug">{sup.address}</span>
            </div>
          </div>
        </Card>

        {/* 3 KPI Summary Cards (3 cols) */}
        <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <Card className="p-3.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Total Purchases</span>
            <p className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {formatCurrency(sup.totalPurchases)}
            </p>
          </Card>

          <Card className="p-3.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Total Paid</span>
            <p className="text-xl sm:text-2xl font-bold text-emerald-600 mt-1 tabular-nums">
              {formatCurrency(sup.paid)}
            </p>
          </Card>

          <Card className="p-3.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Total Pending</span>
            <p className="text-xl sm:text-2xl font-bold text-rose-600 mt-1 tabular-nums">
              {formatCurrency(sup.pending)}
            </p>
          </Card>

          <Card className="p-3.5">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Total Orders</span>
            <p className="text-xl sm:text-2xl font-bold text-brand-600 mt-1 tabular-nums">
              {sup.ordersCount || 6}
            </p>
          </Card>
        </div>
      </div>

      {/* 3 Profile Tabs */}
      <Card className="p-4 sm:p-5">
        <div className="flex border-b border-slate-200 mb-4 overflow-x-auto">
          {[
            { key: 'overview', label: 'Overview' },
            { key: 'purchaseHistory', label: 'Purchase History' },
            { key: 'paymentHistory', label: 'Payment History' },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveTab(t.key as any)}
              className={`pb-2.5 px-3.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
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
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-3 animate-in fade-in duration-150">
            <h4 className="font-bold text-slate-800 text-sm">Supplied Product Categories</h4>
            <div className="flex flex-wrap gap-2">
              {sup.categoriesSupplied.map((cat) => (
                <span
                  key={cat}
                  className="bg-white px-3 py-1 rounded-lg border border-slate-200 text-slate-700 font-semibold shadow-2xs"
                >
                  {cat}
                </span>
              ))}
            </div>
            <p className="pt-2 text-slate-500">
              Direct authorized partner and distributor of genuine electronics spares and AC split equipment.
            </p>
          </div>
        )}

        {/* Tab 2: Purchase History */}
        {activeTab === 'purchaseHistory' && (
          <div className="overflow-x-auto rounded-lg border border-slate-200 animate-in fade-in duration-150">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-3.5 py-2.5">Date</th>
                  <th className="px-3.5 py-2.5">Purchase ID</th>
                  <th className="px-3.5 py-2.5 text-center">Items</th>
                  <th className="px-3.5 py-2.5 text-right">Total Amount</th>
                  <th className="px-3.5 py-2.5 text-right">Paid Amount</th>
                  <th className="px-3.5 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {sup.purchaseHistory.map((ph) => (
                  <tr key={ph.id} className="hover:bg-slate-50/50">
                    <td className="px-3.5 py-2.5 font-medium">{ph.date}</td>
                    <td className="px-3.5 py-2.5 font-mono text-brand-600 font-bold">{ph.purchaseId}</td>
                    <td className="px-3.5 py-2.5 text-center font-semibold">{ph.itemsCount}</td>
                    <td className="px-3.5 py-2.5 text-right font-bold text-slate-900 tabular-nums">
                      {formatCurrency(ph.totalAmount)}
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-semibold text-emerald-600 tabular-nums">
                      {formatCurrency(ph.paidAmount)}
                    </td>
                    <td className="px-3.5 py-2.5"><StatusBadge status={ph.status} size="sm" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Payment History */}
        {activeTab === 'paymentHistory' && (
          <div className="overflow-x-auto rounded-lg border border-slate-200 animate-in fade-in duration-150">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-3.5 py-2.5">Date</th>
                  <th className="px-3.5 py-2.5">Reference ID</th>
                  <th className="px-3.5 py-2.5">Payment Method</th>
                  <th className="px-3.5 py-2.5 text-right">Amount Paid</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {sup.paymentHistory.map((pay) => (
                  <tr key={pay.id} className="hover:bg-slate-50/50">
                    <td className="px-3.5 py-2.5 font-medium">{pay.date}</td>
                    <td className="px-3.5 py-2.5 font-mono text-slate-700">{pay.reference}</td>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-800">{pay.method}</td>
                    <td className="px-3.5 py-2.5 text-right font-bold text-emerald-600 tabular-nums">
                      {formatCurrency(pay.amount)}
                    </td>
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

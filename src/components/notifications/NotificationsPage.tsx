import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useApp } from '../../context/AppContext';
import {
  Bell,
  AlertTriangle,
  CreditCard,
  Wrench,
  CheckCircle2,
  CheckCheck,
  Clock,
  ArrowRight
} from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  const {
    notifications,
    markAllNotificationsAsRead,
    markNotificationAsRead,
    navigateToServiceDetails,
    navigateToInvoice,
    navigateToStockOverview,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'stock' | 'payment' | 'service'>('all');

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === 'unread') return !n.isRead;
    if (activeTab === 'stock') return n.type === 'stock' || n.type === 'warning';
    if (activeTab === 'payment') return n.type === 'payment';
    if (activeTab === 'service') return n.type === 'service';
    return true;
  });

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'warning':
      case 'stock':
        return <AlertTriangle className="w-4 h-4 text-amber-600" />;
      case 'payment':
        return <CreditCard className="w-4 h-4 text-emerald-600" />;
      case 'service':
        return <Wrench className="w-4 h-4 text-brand-600" />;
      default:
        return <Bell className="w-4 h-4 text-blue-600" />;
    }
  };

  const getNotificationBg = (type: string) => {
    switch (type) {
      case 'warning':
      case 'stock':
        return 'bg-amber-50';
      case 'payment':
        return 'bg-emerald-50';
      case 'service':
        return 'bg-blue-50';
      default:
        return 'bg-slate-100';
    }
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Notifications Center</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            System alerts, low stock warnings, service tickets and payment updates
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={markAllNotificationsAsRead}
          leftIcon={<CheckCheck className="w-3.5 h-3.5" />}
        >
          Mark all as read
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-white px-4 pt-3 rounded-xl shadow-card overflow-x-auto">
        {[
          { key: 'all', label: `All Alerts (${notifications.length})` },
          { key: 'unread', label: `Unread (${notifications.filter((n) => !n.isRead).length})` },
          { key: 'stock', label: 'Stock & Inventory' },
          { key: 'payment', label: 'Payments' },
          { key: 'service', label: 'Service Jobs' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveTab(t.key as any)}
            className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === t.key
                ? 'border-brand-600 text-brand-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <Card className="p-4 sm:p-5">
        {filteredNotifications.length === 0 ? (
          <div className="py-12 text-center text-slate-400">
            <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500 mb-2 opacity-80" />
            <p className="font-semibold text-sm text-slate-700">No notifications in this category</p>
            <span className="text-xs text-slate-400">You're all caught up with your operational alerts!</span>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredNotifications.map((n) => (
              <div
                key={n.id}
                onClick={() => markNotificationAsRead(n.id)}
                className={`py-3.5 px-3 rounded-xl flex items-start gap-3.5 transition-colors cursor-pointer ${
                  !n.isRead ? 'bg-blue-50/40 hover:bg-blue-50/70' : 'hover:bg-slate-50'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${getNotificationBg(
                    n.type
                  )}`}
                >
                  {getNotificationIcon(n.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4
                      className={`text-xs sm:text-[13px] font-bold truncate ${
                        !n.isRead ? 'text-slate-900 font-extrabold' : 'text-slate-800'
                      }`}
                    >
                      {n.title}
                    </h4>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap flex items-center gap-1 flex-shrink-0">
                      <Clock className="w-3 h-3" />
                      {n.timestamp}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{n.description}</p>

                  <div className="flex items-center gap-3 mt-2">
                    {!n.isRead && (
                      <span className="inline-flex items-center px-1.5 py-0.5 text-[9px] font-bold bg-brand-600 text-white rounded">
                        New
                      </span>
                    )}

                    {n.type === 'service' && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateToServiceDetails('SRV10035');
                        }}
                        className="text-[11px] font-bold text-brand-600 hover:underline inline-flex items-center gap-1"
                      >
                        View Ticket <ArrowRight className="w-3 h-3" />
                      </button>
                    )}

                    {n.type === 'stock' && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateToStockOverview();
                        }}
                        className="text-[11px] font-bold text-brand-600 hover:underline inline-flex items-center gap-1"
                      >
                        View Stock <ArrowRight className="w-3 h-3" />
                      </button>
                    )}

                    {n.type === 'payment' && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateToInvoice('INV10045');
                        }}
                        className="text-[11px] font-bold text-brand-600 hover:underline inline-flex items-center gap-1"
                      >
                        View Invoice <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

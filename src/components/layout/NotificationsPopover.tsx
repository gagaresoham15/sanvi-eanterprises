import React, { useRef, useEffect } from 'react';
import {
  CheckCheck,
  AlertTriangle,
  CreditCard,
  Wrench,
  Info,
  ChevronRight,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { cn } from '../../utils/cn';

export const NotificationsPopover: React.FC = () => {
  const {
    notifications,
    unreadNotificationsCount,
    markAllNotificationsAsRead,
    markNotificationAsRead,
    isNotificationsOpen,
    setIsNotificationsOpen,
  } = useApp();

  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    if (isNotificationsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isNotificationsOpen, setIsNotificationsOpen]);

  if (!isNotificationsOpen) return null;

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'stock':
        return <AlertTriangle className="w-4 h-4 text-amber-600" />;
      case 'payment':
        return <CreditCard className="w-4 h-4 text-emerald-600" />;
      case 'service':
        return <Wrench className="w-4 h-4 text-brand-600" />;
      default:
        return <Info className="w-4 h-4 text-blue-600" />;
    }
  };

  const getNotifBg = (type: string) => {
    switch (type) {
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
    <div
      ref={popoverRef}
      className="absolute right-0 top-full mt-2 w-80 sm:w-96 max-w-[calc(100vw-1.5rem)] bg-white rounded-2xl shadow-popover border border-slate-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-bold text-slate-800">Notifications</h4>
          {unreadNotificationsCount > 0 && (
            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-brand-600 text-white rounded-full">
              {unreadNotificationsCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {unreadNotificationsCount > 0 && (
            <button
              type="button"
              onClick={markAllNotificationsAsRead}
              className="text-xs text-brand-600 hover:text-brand-700 font-semibold flex items-center gap-1 hover:underline"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              Mark all as read
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsNotificationsOpen(false)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs">No notifications</div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markNotificationAsRead(n.id)}
              className={cn(
                'flex items-start gap-3 p-3.5 transition-colors cursor-pointer hover:bg-slate-50',
                !n.isRead ? 'bg-blue-50/30' : 'bg-white'
              )}
            >
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                  getNotifBg(n.type)
                )}
              >
                {getNotifIcon(n.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h5 className="text-xs font-semibold text-slate-800 line-clamp-1">{n.title}</h5>
                  <span className="text-[10px] text-slate-400 flex-shrink-0">{n.timestamp}</span>
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">{n.description}</p>
              </div>
              {!n.isRead && (
                <span className="w-2 h-2 rounded-full bg-brand-600 flex-shrink-0 mt-1.5" />
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-2.5 border-t border-slate-100 bg-slate-50/50 text-center">
        <button
          type="button"
          onClick={() => {
            setIsNotificationsOpen(false);
          }}
          className="text-xs text-brand-600 hover:text-brand-700 font-semibold inline-flex items-center gap-1"
        >
          View all notifications <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

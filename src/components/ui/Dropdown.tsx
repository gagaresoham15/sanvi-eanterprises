import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../utils/cn';

export interface DropdownItem {
  key: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
  danger?: boolean;
  disabled?: boolean;
  divider?: boolean;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items?: DropdownItem[];
  children?: React.ReactNode;
  align?: 'left' | 'right';
  className?: string;
  menuWidth?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  trigger,
  items,
  children,
  align = 'right',
  className,
  menuWidth = 'w-56',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={cn('relative inline-block text-left', className)} ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>

      {isOpen && (
        <div
          className={cn(
            'absolute mt-2 bg-white rounded-xl shadow-popover border border-slate-100 py-1.5 z-40 animate-in fade-in zoom-in-95 duration-100 max-w-[calc(100vw-1.5rem)]',
            align === 'right' ? 'right-0' : 'left-0',
            menuWidth
          )}
        >
          {items
            ? items.map((item) => {
                if (item.divider) {
                  return <div key={item.key} className="my-1 border-t border-slate-100" />;
                }
                return (
                  <button
                    key={item.key}
                    type="button"
                    disabled={item.disabled}
                    onClick={() => {
                      if (item.onClick) item.onClick();
                      setIsOpen(false);
                    }}
                    className={cn(
                      'w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-left transition-colors font-medium',
                      item.danger
                        ? 'text-danger-600 hover:bg-rose-50'
                        : 'text-slate-700 hover:bg-slate-50',
                      item.disabled && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    {item.icon && <span className="text-slate-400">{item.icon}</span>}
                    <span className="flex-1">{item.label}</span>
                  </button>
                );
              })
            : children}
        </div>
      )}
    </div>
  );
};

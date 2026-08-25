import React, { useState, useMemo } from 'react';
import { Search, Receipt, Wrench, Package, Users, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency } from '../../utils/cn';

export const GlobalSearchModal: React.FC = () => {
  const { isNavAllowed } = useAuth();
  const {
    isSearchModalOpen,
    setIsSearchModalOpen,
    invoices,
    customers,
    services,
    stockItems,
    navigateToInvoice,
    navigateToCustomer,
    setSelectedService,
    setSelectedStockItem,
  } = useApp();

  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    if (!query.trim()) return { invoices: [], customers: [], services: [], stock: [] };
    const q = query.toLowerCase();

    return {
      invoices: isNavAllowed('Sales & Billing')
        ? invoices.filter(
            (inv) =>
              inv.customerName.toLowerCase().includes(q) ||
              inv.invoiceNumber.toLowerCase().includes(q) ||
              inv.customerMobile.includes(q)
          )
        : [],
      customers: isNavAllowed('Customers')
        ? customers.filter(
            (c) =>
              c.name.toLowerCase().includes(q) ||
              c.mobile.includes(q) ||
              c.email.toLowerCase().includes(q) ||
              c.city.toLowerCase().includes(q)
          )
        : [],
      services: isNavAllowed('Services')
        ? services.filter(
            (s) =>
              s.id.toLowerCase().includes(q) ||
              s.customerName.toLowerCase().includes(q) ||
              s.appliance.toLowerCase().includes(q) ||
              s.technician.toLowerCase().includes(q)
          )
        : [],
      stock: isNavAllowed('Stock')
        ? stockItems.filter(
            (stk) =>
              stk.productName.toLowerCase().includes(q) ||
              stk.category.toLowerCase().includes(q) ||
              stk.supplier.toLowerCase().includes(q)
          )
        : [],
    };
  }, [query, invoices, customers, services, stockItems, isNavAllowed]);

  if (!isSearchModalOpen) return null;

  const totalMatches =
    searchResults.invoices.length +
    searchResults.customers.length +
    searchResults.services.length +
    searchResults.stock.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-950/60 backdrop-blur-xs transition-opacity duration-200"
        onClick={() => setIsSearchModalOpen(false)}
      />

      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-100 gap-3">
          <Search className="w-5 h-5 text-brand-600 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search invoices, customers, services, products..."
            className="flex-1 text-sm bg-transparent border-none outline-none text-slate-800 placeholder:text-slate-400"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
            ESC
          </kbd>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!query.trim() ? (
            <div className="py-10 text-center text-slate-400 text-xs">
              Type anything to search across Invoices, Customers, Services, and Stock items.
            </div>
          ) : totalMatches === 0 ? (
            <div className="py-10 text-center text-slate-500 text-xs">
              No results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div className="space-y-3 p-2">
              {/* Invoices Results */}
              {searchResults.invoices.length > 0 && (
                <div>
                  <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-1.5">
                    Sales Invoices ({searchResults.invoices.length})
                  </h5>
                  <div className="space-y-1">
                    {searchResults.invoices.map((inv) => (
                      <div
                        key={inv.id}
                        onClick={() => {
                          navigateToInvoice(inv);
                          setIsSearchModalOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-blue-50/60 cursor-pointer border border-transparent hover:border-blue-200/60 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-7 h-7 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center">
                            <Receipt className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800">
                              {inv.invoiceNumber} - {inv.customerName}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              {inv.date} • {inv.itemsCount || inv.items.length} items • {inv.paymentStatus}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold text-slate-800 block">
                            {formatCurrency(inv.grandTotal)}
                          </span>
                          {inv.pendingAmount > 0 && (
                            <span className="text-[10px] font-semibold text-rose-600">
                              {formatCurrency(inv.pendingAmount)} due
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Customers Results */}
              {searchResults.customers.length > 0 && (
                <div>
                  <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-1.5">
                    Customers ({searchResults.customers.length})
                  </h5>
                  <div className="space-y-1">
                    {searchResults.customers.map((c) => (
                      <div
                        key={c.id}
                        onClick={() => {
                          navigateToCustomer(c);
                          setIsSearchModalOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 cursor-pointer border border-transparent hover:border-slate-200 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <Users className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800">{c.name}</p>
                            <p className="text-[10px] text-slate-400">
                              {c.mobile} • {c.city}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-slate-700">
                          {formatCurrency(c.totalPurchases)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Service Results */}
              {searchResults.services.length > 0 && (
                <div>
                  <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-1.5">
                    Service Jobs ({searchResults.services.length})
                  </h5>
                  <div className="space-y-1">
                    {searchResults.services.map((s) => (
                      <div
                        key={s.id}
                        onClick={() => {
                          setSelectedService(s);
                          setIsSearchModalOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 cursor-pointer border border-transparent hover:border-slate-200 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-7 h-7 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center">
                            <Wrench className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800">
                              {s.id} - {s.customerName}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              {s.appliance} • Tech: {s.technician}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-slate-600">{s.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Stock Results */}
              {searchResults.stock.length > 0 && (
                <div>
                  <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-1.5">
                    Products & Inventory ({searchResults.stock.length})
                  </h5>
                  <div className="space-y-1">
                    {searchResults.stock.map((stk) => (
                      <div
                        key={stk.id}
                        onClick={() => {
                          setSelectedStockItem(stk);
                          setIsSearchModalOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 cursor-pointer border border-transparent hover:border-slate-200 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                            <Package className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800">{stk.productName}</p>
                            <p className="text-[10px] text-slate-400">
                              {stk.branchName} • {stk.category}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-slate-700">
                          {stk.currentStock} {stk.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

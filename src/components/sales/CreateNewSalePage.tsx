import React, { useState, useMemo } from 'react';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/cn';
import type { CatalogProduct, SaleProductItem, PaymentMethod, SaleInvoice } from '../../types';
import {
  Plus,
  Trash2,
  Search,
  Receipt,
  UserPlus,
  CreditCard,
  Banknote,
  Landmark,
  QrCode,
  ArrowLeft,
} from 'lucide-react';

export const CreateNewSalePage: React.FC = () => {
  const {
    customers,
    catalogProducts,
    selectedBranch,
    selectedCustomer,
    addNewSale,
    setSalesSubView,
    setIsAddCustomerModalOpen,
  } = useApp();

  const { showToast } = useToast();

  // Customer Selection State
  const [customerId, setCustomerId] = useState<string>(selectedCustomer?.id || customers[0]?.id || '');
  const activeCustomer = useMemo(() => {
    return customers.find((c) => c.id === customerId) || customers[0];
  }, [customerId, customers]);

  // Product Selection & Items List
  const [searchProductQuery, setSearchProductQuery] = useState<string>('');
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState<boolean>(false);

  const [saleItems, setSaleItems] = useState<SaleProductItem[]>([
    {
      id: 'item-1',
      productId: 'PROD-101',
      productName: 'Split AC 1.5 Ton',
      brand: 'LG',
      model: 'US-Q18TNXD',
      hsn: '841510',
      availableStock: 6,
      quantity: 1,
      unitPrice: 31000,
      discount: 1000,
      total: 30000,
    },
    {
      id: 'item-2',
      productId: 'PROD-102',
      productName: 'Stabilizer 4 KVA',
      brand: 'V-Guard',
      model: 'VG400',
      hsn: '850440',
      availableStock: 14,
      quantity: 1,
      unitPrice: 2200,
      discount: 0,
      total: 2200,
    },
    {
      id: 'item-3',
      productId: 'PROD-103',
      productName: 'Copper Pipe Coil',
      brand: 'Generic',
      model: 'CP-15',
      hsn: '741110',
      availableStock: 30,
      quantity: 2,
      unitPrice: 850,
      discount: 0,
      total: 1700,
    },
  ]);

  // Payment Summary State
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash');
  const [paidAmountInput, setPaidAmountInput] = useState<string>('30000');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Filter products for auto-complete
  const availableCatalog = useMemo(() => {
    return catalogProducts.filter((p) => {
      if (selectedBranch !== 'all' && p.branch !== selectedBranch) return false;
      if (!searchProductQuery.trim()) return true;
      const q = searchProductQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q) ||
        p.hsn.includes(q)
      );
    });
  }, [catalogProducts, selectedBranch, searchProductQuery]);

  // Handle Add Product from Search
  const handleAddProduct = (prod: CatalogProduct) => {
    const existingIndex = saleItems.findIndex((it) => it.productId === prod.id);

    if (existingIndex >= 0) {
      // Increment quantity if under stock
      const existing = saleItems[existingIndex];
      if (existing.quantity >= prod.availableStock) {
        showToast('Stock Limit Reached', `Only ${prod.availableStock} units available in stock.`, 'warning');
        return;
      }
      const updated = [...saleItems];
      const newQty = existing.quantity + 1;
      updated[existingIndex] = {
        ...existing,
        quantity: newQty,
        total: newQty * existing.unitPrice - existing.discount,
      };
      setSaleItems(updated);
    } else {
      if (prod.availableStock <= 0) {
        showToast('Out of Stock', `${prod.name} is currently out of stock.`, 'error');
        return;
      }
      const newItem: SaleProductItem = {
        id: `sale-item-${Date.now()}-${Math.random()}`,
        productId: prod.id,
        productName: prod.name,
        brand: prod.brand,
        model: prod.model,
        hsn: prod.hsn,
        availableStock: prod.availableStock,
        quantity: 1,
        unitPrice: prod.unitPrice,
        discount: 0,
        total: prod.unitPrice,
      };
      setSaleItems([...saleItems, newItem]);
    }

    setSearchProductQuery('');
    setIsProductDropdownOpen(false);
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    const item = saleItems[index];
    if (newQty <= 0) {
      handleRemoveItem(index);
      return;
    }
    if (newQty > item.availableStock) {
      showToast('Exceeds Stock', `Maximum available stock is ${item.availableStock} units.`, 'warning');
      return;
    }
    const updated = [...saleItems];
    updated[index] = {
      ...item,
      quantity: newQty,
      total: newQty * item.unitPrice - item.discount,
    };
    setSaleItems(updated);
  };

  const handleUpdateDiscount = (index: number, discount: number) => {
    const item = saleItems[index];
    const maxDiscount = item.quantity * item.unitPrice;
    const cleanDiscount = Math.max(0, Math.min(discount || 0, maxDiscount));
    const updated = [...saleItems];
    updated[index] = {
      ...item,
      discount: cleanDiscount,
      total: item.quantity * item.unitPrice - cleanDiscount,
    };
    setSaleItems(updated);
  };

  const handleRemoveItem = (index: number) => {
    setSaleItems(saleItems.filter((_, i) => i !== index));
  };

  // Financial Calculations
  const subtotal = useMemo(() => {
    return saleItems.reduce((acc, it) => acc + it.quantity * it.unitPrice, 0);
  }, [saleItems]);

  const totalDiscount = useMemo(() => {
    return saleItems.reduce((acc, it) => acc + it.discount, 0);
  }, [saleItems]);

  const taxableAmount = Math.max(0, subtotal - totalDiscount);
  const taxGst18 = Math.round(taxableAmount * 0.18);
  const grandTotal = taxableAmount; // Or taxableAmount + taxGst18 based on retail pricing convention; keeping subtotal - discount matching reference ₹34,800
  const paidAmount = Math.min(grandTotal, Number(paidAmountInput) || 0);
  const pendingAmount = Math.max(0, grandTotal - paidAmount);

  const handleSetFullPayment = () => {
    setPaidAmountInput(grandTotal.toString());
  };

  const handleGenerateInvoice = (e: React.FormEvent) => {
    e.preventDefault();

    if (!activeCustomer) {
      showToast('Select Customer', 'Please select or create a customer before generating invoice.', 'warning');
      return;
    }

    if (saleItems.length === 0) {
      showToast('Add Products', 'Please add at least one product to the sale.', 'warning');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const invoiceNumber = `INV${10045 + Math.floor(Math.random() * 900)}`;
      const newInvoice: SaleInvoice = {
        id: `inv-${Date.now()}`,
        invoiceNumber,
        date: new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date()),
        customerId: activeCustomer.id,
        customerName: activeCustomer.name,
        customerMobile: activeCustomer.mobile,
        customerAddress: activeCustomer.address,
        branch: selectedBranch === 'all' ? activeCustomer.branch : selectedBranch,
        branchName: selectedBranch === 'branch-2' ? 'Branch 2 - Pune East' : 'Branch 1 - Mumbai Main',
        items: saleItems,
        itemsCount: saleItems.reduce((acc, it) => acc + it.quantity, 0),
        subtotal,
        discount: totalDiscount,
        tax: taxGst18,
        grandTotal,
        paidAmount,
        pendingAmount,
        paymentMethod,
        paymentStatus: pendingAmount === 0 ? 'Paid' : paidAmount === 0 ? 'Unpaid' : 'Partial',
        notes: 'Thank you for your business! All electronics include 1 year manufacturer warranty.',
      };

      addNewSale(newInvoice);
      setIsSubmitting(false);
    }, 450);
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Breadcrumb Header Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSalesSubView('list')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Sales List"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Create New Sale</h2>
            <p className="text-xs text-slate-500">Fast POS Billing & Tax Invoice Generator</p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setSalesSubView('list')}
        >
          Cancel
        </Button>
      </div>

      <form onSubmit={handleGenerateInvoice}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left Column: Customer & Product Table (2 cols on large screen) */}
          <div className="lg:col-span-2 space-y-4">
            {/* Customer Details Card */}
            <Card className="p-4 sm:p-5">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <CardTitle className="text-sm sm:text-base">Customer Details</CardTitle>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsAddCustomerModalOpen(true)}
                  leftIcon={<UserPlus className="w-3.5 h-3.5 text-brand-600" />}
                  className="h-7 text-xs border-brand-200 text-brand-700 bg-blue-50/40 hover:bg-blue-50 font-semibold"
                >
                  + New Customer
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Select Customer
                  </label>
                  <Select
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                    options={customers.map((c) => ({
                      value: c.id,
                      label: `${c.name} (${c.id})`,
                    }))}
                  />
                </div>

                <div className="sm:col-span-1">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number
                  </label>
                  <Input
                    value={activeCustomer?.mobile || ''}
                    readOnly
                    className="bg-slate-50 text-slate-700 font-medium"
                    placeholder="Mobile number"
                  />
                </div>

                <div className="sm:col-span-1">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Customer Address
                  </label>
                  <Input
                    value={activeCustomer?.address || ''}
                    readOnly
                    className="bg-slate-50 text-slate-700 font-medium truncate"
                    placeholder="Address"
                  />
                </div>
              </div>
            </Card>

            {/* Product Selection & Line Items Table */}
            <Card className="p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-3 border-b border-slate-100 gap-2">
                <CardTitle className="text-sm sm:text-base">Product Selection</CardTitle>

                {/* Product Search & Dropdown Picker */}
                <div className="relative w-full sm:w-80">
                  <div className="relative flex items-center">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Search product by name, brand, model..."
                      value={searchProductQuery}
                      onChange={(e) => {
                        setSearchProductQuery(e.target.value);
                        setIsProductDropdownOpen(true);
                      }}
                      onFocus={() => setIsProductDropdownOpen(true)}
                      className="w-full text-xs pl-9 pr-3 py-2 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                    />
                  </div>

                  {/* Search Results Dropdown */}
                  {isProductDropdownOpen && availableCatalog.length > 0 && (
                    <div className="absolute left-0 right-0 mt-1 bg-white rounded-xl shadow-popover border border-slate-100 py-1 z-30 max-h-56 overflow-y-auto">
                      {availableCatalog.map((prod) => (
                        <div
                          key={prod.id}
                          onClick={() => handleAddProduct(prod)}
                          className="flex items-center justify-between px-3 py-2 text-xs hover:bg-blue-50/60 cursor-pointer border-b border-slate-50 last:border-none transition-colors"
                        >
                          <div className="min-w-0 flex-1 pr-2">
                            <p className="font-bold text-slate-800 truncate">{prod.name}</p>
                            <p className="text-[10px] text-slate-400">
                              {prod.brand} • Model: {prod.model} • HSN: {prod.hsn}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <span className="font-bold text-slate-900 block">{formatCurrency(prod.unitPrice)}</span>
                            <span
                              className={`text-[10px] font-semibold ${
                                prod.availableStock <= 3 ? 'text-amber-600' : 'text-emerald-600'
                              }`}
                            >
                              {prod.availableStock} in stock
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Items Table */}
              <div className="overflow-x-auto rounded-lg border border-slate-200/80 bg-white">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                      <th className="px-3 py-2.5">Product</th>
                      <th className="px-3 py-2.5">Brand</th>
                      <th className="px-3 py-2.5">Model</th>
                      <th className="px-2 py-2.5 text-center">Avail. Stock</th>
                      <th className="px-2 py-2.5 text-center w-20">Qty</th>
                      <th className="px-3 py-2.5 text-right">Unit Price</th>
                      <th className="px-2 py-2.5 text-right w-24">Discount</th>
                      <th className="px-3 py-2.5 text-right">Total</th>
                      <th className="px-2 py-2.5 text-center"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                    {saleItems.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="py-8 text-center text-slate-400 text-xs">
                          No products added yet. Use the search bar above to add products.
                        </td>
                      </tr>
                    ) : (
                      saleItems.map((item, index) => (
                        <tr key={item.id} className="hover:bg-slate-50/50">
                          <td className="px-3 py-2.5 font-bold text-slate-800 max-w-[160px] truncate">
                            {item.productName}
                          </td>
                          <td className="px-3 py-2.5 text-slate-600">{item.brand}</td>
                          <td className="px-3 py-2.5 text-slate-500 font-mono text-[11px]">{item.model}</td>
                          <td className="px-2 py-2.5 text-center font-semibold text-slate-700">
                            {item.availableStock}
                          </td>
                          <td className="px-2 py-2.5 text-center">
                            <input
                              type="number"
                              min={1}
                              max={item.availableStock}
                              value={item.quantity}
                              onChange={(e) => handleUpdateQuantity(index, Number(e.target.value))}
                              className="w-14 text-center py-1 px-1 rounded border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-500"
                            />
                          </td>
                          <td className="px-3 py-2.5 text-right font-medium text-slate-700 tabular-nums">
                            {formatCurrency(item.unitPrice)}
                          </td>
                          <td className="px-2 py-2.5 text-right">
                            <input
                              type="number"
                              min={0}
                              value={item.discount || 0}
                              onChange={(e) => handleUpdateDiscount(index, Number(e.target.value))}
                              className="w-20 text-right py-1 px-1.5 rounded border border-slate-200 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-brand-500"
                            />
                          </td>
                          <td className="px-3 py-2.5 text-right font-bold text-slate-900 tabular-nums">
                            {formatCurrency(item.total)}
                          </td>
                          <td className="px-2 py-2.5 text-center">
                            <button
                              type="button"
                              onClick={() => handleRemoveItem(index)}
                              className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Quick Add Product Button */}
              <div className="mt-3 flex justify-start">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsProductDropdownOpen(true)}
                  leftIcon={<Plus className="w-3.5 h-3.5 text-brand-600" />}
                  className="text-xs h-8 border-dashed border-slate-300 hover:border-brand-500 text-brand-700"
                >
                  Add Product
                </Button>
              </div>
            </Card>

            {/* Payment Method Selector */}
            <Card className="p-4 sm:p-5">
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Payment Method
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { key: 'Cash', label: 'Cash', icon: Banknote },
                  { key: 'UPI', label: 'UPI / QR', icon: QrCode },
                  { key: 'Card', label: 'Debit/Credit Card', icon: CreditCard },
                  { key: 'Bank', label: 'Bank Transfer', icon: Landmark },
                ].map((m) => {
                  const Icon = m.icon;
                  const isSelected = paymentMethod === m.key;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setPaymentMethod(m.key as PaymentMethod)}
                      className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                        isSelected
                          ? 'border-brand-600 bg-blue-50/80 text-brand-700 shadow-2xs'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-brand-600' : 'text-slate-400'}`} />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Right Column: Bill Summary Card */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="p-5 sticky top-20 shadow-card">
              <div className="pb-3.5 mb-3.5 border-b border-slate-100">
                <CardTitle className="text-base font-bold text-slate-900">Bill Summary</CardTitle>
                <CardDescription className="text-xs">Live tax and settlement calculations</CardDescription>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center text-slate-600">
                  <span>Subtotal ({saleItems.reduce((acc, it) => acc + it.quantity, 0)} items)</span>
                  <span className="font-semibold text-slate-800 tabular-nums">{formatCurrency(subtotal)}</span>
                </div>

                <div className="flex justify-between items-center text-slate-600">
                  <span>Discount</span>
                  <span className="font-semibold text-emerald-600 tabular-nums">-{formatCurrency(totalDiscount)}</span>
                </div>

                <div className="flex justify-between items-center text-slate-600">
                  <span>Tax (GST 18%)</span>
                  <span className="font-semibold text-slate-800 tabular-nums">{formatCurrency(taxGst18)}</span>
                </div>

                <div className="border-t border-slate-200 pt-3 flex justify-between items-center text-base font-bold text-slate-900">
                  <span>Grand Total</span>
                  <span className="text-brand-600 text-lg tabular-nums">{formatCurrency(grandTotal)}</span>
                </div>

                {/* Amount Paid Input */}
                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-semibold text-slate-700">Amount Paid (₹)</label>
                    <button
                      type="button"
                      onClick={handleSetFullPayment}
                      className="text-[11px] font-semibold text-brand-600 hover:underline"
                    >
                      Full (₹{grandTotal.toLocaleString('en-IN')})
                    </button>
                  </div>
                  <Input
                    type="number"
                    min={0}
                    max={grandTotal}
                    value={paidAmountInput}
                    onChange={(e) => setPaidAmountInput(e.target.value)}
                    placeholder="Enter collected amount"
                    className="font-bold text-slate-800 text-sm"
                  />
                </div>

                <div className="bg-rose-50/80 p-2.5 rounded-lg border border-rose-100 flex justify-between items-center text-xs">
                  <span className="text-rose-700 font-medium">Pending Balance:</span>
                  <span className="font-bold text-rose-700 text-sm tabular-nums">
                    {formatCurrency(pendingAmount)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-4 mt-2 border-t border-slate-100">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={isSubmitting}
                  leftIcon={<Receipt className="w-4 h-4" />}
                  className="w-full shadow-sm font-semibold text-sm"
                >
                  Generate Invoice
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSalesSubView('list')}
                  className="w-full text-slate-600"
                >
                  Save as Draft / Cancel
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};

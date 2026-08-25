import React, { useState } from 'react';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/cn';
import type { BranchId, PaymentMethod, PurchaseRecord, PurchaseProductLineItem } from '../../types';
import {
  ArrowLeft,
  UserPlus,
  Plus,
  Trash2,
  ShoppingCart
} from 'lucide-react';

export const CreatePurchasePage: React.FC = () => {
  const {
    suppliers,
    selectedSupplier,
    productItems,
    selectedBranch,
    addNewPurchase,
    setPurchasesSubView,
    setIsAddSupplierModalOpen,
  } = useApp();

  const { showToast } = useToast();

  const [supplierId, setSupplierId] = useState<string>(selectedSupplier?.id || suppliers[0]?.id || '');
  const [branch, setBranch] = useState<BranchId>(selectedBranch === 'all' ? 'branch-1' : selectedBranch);
  const [invoiceNumber, setInvoiceNumber] = useState<string>(`INV-SUP-${Math.floor(100 + Math.random() * 900)}`);
  const [purchaseDate, setPurchaseDate] = useState<string>('07 May 2024');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Bank Transfer');
  const [paidAmount, setPaidAmount] = useState<number>(20000);
  const [tax, setTax] = useState<number>(1650);
  const [notes, setNotes] = useState<string>('Stock received in good condition.');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Line items state
  const [items, setItems] = useState<PurchaseProductLineItem[]>([
    {
      id: '1',
      productId: productItems[0]?.id || 'PROD-1',
      productName: productItems[0]?.name || 'Split AC 1.5 Ton',
      category: productItems[0]?.category || 'Air Conditioner',
      quantity: 2,
      purchaseCost: 26500,
      total: 53000,
    },
    {
      id: '2',
      productId: 'PART-1',
      productName: 'AC Gas R410A',
      category: 'AC Parts',
      quantity: 5,
      purchaseCost: 850,
      total: 4250,
    },
  ]);

  const activeSupplier = suppliers.find((s) => s.id === supplierId) || suppliers[0];

  const handleProductChange = (index: number, prodId: string) => {
    const found = productItems.find((p) => p.id === prodId);
    if (!found) return;

    setItems((prev) =>
      prev.map((item, i) => {
        if (i === index) {
          return {
            ...item,
            productId: found.id,
            productName: found.name,
            category: found.category,
            purchaseCost: found.purchaseCost,
            total: item.quantity * found.purchaseCost,
          };
        }
        return item;
      })
    );
  };

  const handleQuantityChange = (index: number, qty: number) => {
    setItems((prev) =>
      prev.map((item, i) => {
        if (i === index) {
          return {
            ...item,
            quantity: Math.max(1, qty),
            total: Math.max(1, qty) * item.purchaseCost,
          };
        }
        return item;
      })
    );
  };

  const handleCostChange = (index: number, cost: number) => {
    setItems((prev) =>
      prev.map((item, i) => {
        if (i === index) {
          return {
            ...item,
            purchaseCost: Math.max(0, cost),
            total: item.quantity * Math.max(0, cost),
          };
        }
        return item;
      })
    );
  };

  const handleAddLine = () => {
    const fallbackProd = productItems[items.length % productItems.length] || productItems[0];
    const newItem: PurchaseProductLineItem = {
      id: `${Date.now()}-${items.length}`,
      productId: fallbackProd.id,
      productName: fallbackProd.name,
      category: fallbackProd.category,
      quantity: 1,
      purchaseCost: fallbackProd.purchaseCost,
      total: fallbackProd.purchaseCost,
    };
    setItems((prev) => [...prev, newItem]);
  };

  const handleRemoveLine = (index: number) => {
    if (items.length <= 1) {
      showToast('Minimum Item Required', 'Purchase order must have at least one product item.', 'warning');
      return;
    }
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  // Financial calculations
  const subtotal = items.reduce((acc, it) => acc + it.total, 0);
  const totalCost = subtotal + tax;
  const pendingAmount = Math.max(0, totalCost - paidAmount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!activeSupplier) {
      showToast('Select Supplier', 'Please select or add a supplier.', 'warning');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newPurchaseId = `PUR${10047 + Math.floor(Math.random() * 900)}`;
      const nowFormatted = new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date());

      const newPurchase: PurchaseRecord = {
        id: newPurchaseId,
        date: purchaseDate || nowFormatted,
        supplierId: activeSupplier.id,
        supplierName: activeSupplier.name,
        branch,
        branchName: branch === 'branch-2' ? 'Branch 2 - Pune East' : 'Branch 1 - Mumbai Main',
        invoiceNumber: invoiceNumber.trim() || `INV-SUP-${Math.floor(100 + Math.random() * 900)}`,
        items,
        itemsCount: items.reduce((acc, it) => acc + it.quantity, 0),
        subtotal,
        tax,
        totalCost,
        paid: paidAmount,
        pending: pendingAmount,
        paymentStatus: pendingAmount === 0 ? 'Paid' : paidAmount > 0 ? 'Partial' : 'Pending',
        paymentMethod,
        notes,
      };

      addNewPurchase(newPurchase);
      setIsSubmitting(false);
    }, 450);
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPurchasesSubView('list')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Purchases List"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Create Purchase</h2>
            <p className="text-xs text-slate-500">Record vendor invoice & automatically increment branch stock</p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setPurchasesSubView('list')}
        >
          Cancel
        </Button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Main Input Section (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            {/* Supplier & Invoice Details Card */}
            <Card className="p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                <div>
                  <CardTitle className="text-sm sm:text-base">Supplier & Invoice Info</CardTitle>
                  <CardDescription className="text-xs">Select vendor and register supplier invoice number</CardDescription>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsAddSupplierModalOpen(true)}
                  leftIcon={<UserPlus className="w-3.5 h-3.5 text-brand-600" />}
                  className="h-8 text-xs border-brand-200 text-brand-700 bg-blue-50/50 hover:bg-blue-50 font-semibold self-start sm:self-auto"
                >
                  + Add New Supplier
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Select Supplier *
                  </label>
                  <Select
                    value={supplierId}
                    onChange={(e) => setSupplierId(e.target.value)}
                    options={suppliers.map((s) => ({
                      value: s.id,
                      label: `${s.name} (${s.contactPerson})`,
                    }))}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Receiving Branch *
                  </label>
                  <Select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value as BranchId)}
                    options={[
                      { value: 'branch-1', label: 'Branch 1 - Mumbai Main' },
                      { value: 'branch-2', label: 'Branch 2 - Pune East' },
                    ]}
                  />
                </div>

                <Input
                  label="Supplier Invoice / PO No. *"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  placeholder="e.g. INV-ABC-245"
                  required
                />

                <Input
                  label="Purchase Date"
                  value={purchaseDate}
                  onChange={(e) => setPurchaseDate(e.target.value)}
                  placeholder="e.g. 07 May 2024"
                  required
                />

                <div className="sm:col-span-2">
                  <Input
                    label="Internal Notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Stock received in good condition."
                  />
                </div>
              </div>
            </Card>

            {/* Line Items Table Card */}
            <Card className="p-4 sm:p-5">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <div>
                  <CardTitle className="text-sm sm:text-base">Purchased Products</CardTitle>
                  <CardDescription className="text-xs">Add products and unit wholesale costs</CardDescription>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleAddLine}
                  leftIcon={<Plus className="w-3.5 h-3.5 text-brand-600" />}
                  className="h-7 text-xs border-brand-200 text-brand-700 hover:bg-blue-50 font-semibold"
                >
                  + Add Product
                </Button>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                      <th className="px-3.5 py-2.5">Product</th>
                      <th className="px-3.5 py-2.5 text-center w-24">Qty</th>
                      <th className="px-3.5 py-2.5 text-right w-32">Purchase Cost</th>
                      <th className="px-3.5 py-2.5 text-right w-32">Total</th>
                      <th className="px-3 py-2.5 text-center w-12"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {items.map((item, idx) => (
                      <tr key={item.id} className="hover:bg-slate-50/50">
                        <td className="px-3.5 py-2">
                          <Select
                            value={item.productId}
                            onChange={(e) => handleProductChange(idx, e.target.value)}
                            options={productItems.map((p) => ({
                              value: p.id,
                              label: `${p.name} (${p.brand})`,
                            }))}
                          />
                        </td>
                        <td className="px-3.5 py-2">
                          <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) => handleQuantityChange(idx, Number(e.target.value))}
                            className="w-full text-center text-xs p-1.5 border border-slate-200 rounded font-semibold focus:outline-none focus:border-brand-500"
                          />
                        </td>
                        <td className="px-3.5 py-2">
                          <input
                            type="number"
                            min={0}
                            value={item.purchaseCost}
                            onChange={(e) => handleCostChange(idx, Number(e.target.value))}
                            className="w-full text-right text-xs p-1.5 border border-slate-200 rounded font-semibold focus:outline-none focus:border-brand-500"
                          />
                        </td>
                        <td className="px-3.5 py-2 text-right font-bold text-slate-900 tabular-nums">
                          {formatCurrency(item.total)}
                        </td>
                        <td className="px-3 py-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveLine(idx)}
                            className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors"
                            title="Remove row"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Financial Summary & Actions (1 col) */}
          <div className="space-y-4">
            <Card className="p-4 sm:p-5 space-y-4">
              <div className="pb-3 border-b border-slate-100">
                <CardTitle className="text-sm sm:text-base">Payment & Settlement</CardTitle>
                <CardDescription className="text-xs">Payable amount and settlement method</CardDescription>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-slate-800 tabular-nums">{formatCurrency(subtotal)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-600">GST / Delivery Tax (₹):</span>
                  <input
                    type="number"
                    value={tax}
                    onChange={(e) => setTax(Number(e.target.value))}
                    className="w-24 text-right text-xs p-1 border border-slate-200 rounded font-semibold focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div className="border-t border-slate-200 pt-2 flex justify-between text-sm sm:text-base font-bold text-slate-900">
                  <span>Total Purchase Cost:</span>
                  <span className="text-brand-600 tabular-nums">{formatCurrency(totalCost)}</span>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Payment Method
                    </label>
                    <Select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                      options={[
                        { value: 'Bank Transfer', label: 'Bank Transfer (NEFT/RTGS)' },
                        { value: 'UPI', label: 'UPI / Online' },
                        { value: 'Cash', label: 'Cash' },
                        { value: 'Cheque', label: 'Cheque' },
                      ]}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Paid Amount (₹)
                    </label>
                    <input
                      type="number"
                      value={paidAmount}
                      onChange={(e) => setPaidAmount(Number(e.target.value))}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg font-bold text-slate-900 focus:outline-none focus:border-brand-500"
                    />
                  </div>

                  <div className="flex justify-between items-center text-xs pt-1">
                    <span className="text-slate-500">Pending Payables:</span>
                    <span
                      className={`font-bold tabular-nums ${
                        pendingAmount > 0 ? 'text-amber-600' : 'text-emerald-600'
                      }`}
                    >
                      {formatCurrency(pendingAmount)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={isSubmitting}
                  leftIcon={<ShoppingCart className="w-4 h-4" />}
                  className="w-full font-semibold shadow-sm text-xs sm:text-sm"
                >
                  Save Purchase
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPurchasesSubView('list')}
                  className="w-full text-xs"
                >
                  Cancel
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};

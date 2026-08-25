import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import { Receipt, CheckCircle } from 'lucide-react';

export const PaymentModal: React.FC = () => {
  const { selectedPayment, setSelectedPayment, recordPayment } = useApp();
  const [paymentAmount, setPaymentAmount] = useState<string>('');
  const [paymentMode, setPaymentMode] = useState<string>('UPI');
  const [referenceNo, setReferenceNo] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!selectedPayment) return null;

  const handleFullAmount = () => {
    setPaymentAmount(selectedPayment.pendingAmount.toString());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(paymentAmount);
    if (!amount || amount <= 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      recordPayment(selectedPayment.id, amount);
      setIsSubmitting(false);
      setPaymentAmount('');
      setReferenceNo('');
    }, 400);
  };

  return (
    <Modal
      isOpen={!!selectedPayment}
      onClose={() => setSelectedPayment(null)}
      title={
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Payment & Invoice Details
            </h3>
            <p className="text-xs text-slate-500 font-normal">
              Invoice #{selectedPayment.invoiceNumber}
            </p>
          </div>
        </div>
      }
      size="md"
    >
      <div className="space-y-4">
        {/* Customer & Invoice Summary Card */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-2.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500">Customer Name:</span>
            <span className="font-bold text-slate-800">{selectedPayment.customerName}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500">Total Invoice Amount:</span>
            <span className="font-semibold text-slate-800">
              {formatCurrency(selectedPayment.totalAmount)}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500">Paid so far:</span>
            <span className="font-medium text-emerald-600">
              {formatCurrency(selectedPayment.paidAmount)}
            </span>
          </div>
          <div className="border-t border-slate-200 pt-2 flex justify-between items-center text-sm font-bold">
            <span className="text-slate-700">Remaining Pending:</span>
            <span className="text-rose-600 font-bold">
              {formatCurrency(selectedPayment.pendingAmount)}
            </span>
          </div>
        </div>

        {/* Payment Entry Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">
                Payment Amount to Collect (₹)
              </label>
              <button
                type="button"
                onClick={handleFullAmount}
                className="text-[11px] font-semibold text-brand-600 hover:text-brand-700 hover:underline"
              >
                Pay Full Pending (₹{selectedPayment.pendingAmount.toLocaleString('en-IN')})
              </button>
            </div>
            <Input
              type="number"
              placeholder={`Enter amount up to ${selectedPayment.pendingAmount}`}
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(e.target.value)}
              max={selectedPayment.pendingAmount}
              min={1}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Payment Method"
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
              options={[
                { value: 'UPI', label: 'UPI / QR Code' },
                { value: 'Cash', label: 'Cash' },
                { value: 'Card', label: 'Credit / Debit Card' },
                { value: 'Bank Transfer', label: 'Direct NEFT/IMPS' },
              ]}
            />
            <Input
              label="Transaction / Ref ID"
              placeholder="e.g. UPI-992144"
              value={referenceNo}
              onChange={(e) => setReferenceNo(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSelectedPayment(null)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isSubmitting}
              leftIcon={<CheckCircle className="w-4 h-4" />}
            >
              Record Payment
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

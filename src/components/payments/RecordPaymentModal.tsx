import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import type { PaymentTransaction, PaymentMethod, BranchId } from '../../types';
import { CreditCard, Plus } from 'lucide-react';

export const RecordPaymentModal: React.FC = () => {
  const { isRecordPaymentModalOpen, setIsRecordPaymentModalOpen, recordNewPayment, selectedBranch, customers, suppliers } = useApp();
  const { showToast } = useToast();

  const [partyType, setPartyType] = useState<PaymentTransaction['partyType']>('Customer');
  const [partyName, setPartyName] = useState(customers[0]?.name || 'Rajesh Patil');
  const [reference, setReference] = useState('INV10045');
  const [amount, setAmount] = useState<number>(20000);
  const [method, setMethod] = useState<PaymentMethod>('UPI');
  const [status, setStatus] = useState<PaymentTransaction['status']>('Received');
  const [branch, setBranch] = useState<BranchId>(selectedBranch === 'all' ? 'branch-1' : selectedBranch);
  const [date, setDate] = useState('08 May 2024');
  const [notes, setNotes] = useState('Payment settlement');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isRecordPaymentModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partyName.trim() || amount <= 0) {
      showToast('Validation Error', 'Party name and valid amount are required.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newPayment: PaymentTransaction = {
        id: `PAY${10055 + Math.floor(Math.random() * 900)}`,
        date: date || 'Today',
        partyType,
        partyName: partyName.trim(),
        reference: reference.trim() || 'MANUAL-REF',
        amount,
        method,
        status,
        branch,
        branchName: branch === 'branch-2' ? 'Branch 2 - Pune East' : 'Branch 1 - Mumbai Main',
        notes: notes.trim(),
      };

      recordNewPayment(newPayment);
      setIsSubmitting(false);

      // Reset
      setNotes('');
    }, 400);
  };

  return (
    <Modal
      isOpen={isRecordPaymentModalOpen}
      onClose={() => setIsRecordPaymentModalOpen(false)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Record Payment</h3>
            <p className="text-xs text-slate-500 font-normal">Settle customer sales, vendor bills or technician service invoices</p>
          </div>
        </div>
      }
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Payment Category *
            </label>
            <Select
              value={partyType}
              onChange={(e) => {
                const val = e.target.value as PaymentTransaction['partyType'];
                setPartyType(val);
                if (val === 'Customer') {
                  setPartyName(customers[0]?.name || 'Rajesh Patil');
                  setReference('INV10045');
                  setStatus('Received');
                } else if (val === 'Supplier') {
                  setPartyName(suppliers[0]?.name || 'ABC Electronics');
                  setReference('PUR10046');
                  setStatus('Paid');
                } else {
                  setPartyName('Amit Sharma');
                  setReference('SRV10035');
                  setStatus('Received');
                }
              }}
              options={[
                { value: 'Customer', label: 'Customer Payment (Sale Receipt)' },
                { value: 'Supplier', label: 'Supplier Payment (Purchase Payout)' },
                { value: 'Service', label: 'Service Payment (Job Settlement)' },
              ]}
            />
          </div>

          <Input
            label="Party / Entity Name *"
            value={partyName}
            onChange={(e) => setPartyName(e.target.value)}
            placeholder="e.g. Rajesh Patil / ABC Electronics"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Invoice / Service Reference *"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="e.g. INV10045 or PUR10046"
            required
          />

          <Input
            label="Transaction Amount (₹) *"
            type="number"
            min={1}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Payment Method *
            </label>
            <Select
              value={method}
              onChange={(e) => setMethod(e.target.value as PaymentMethod)}
              options={[
                { value: 'UPI', label: 'UPI / QR' },
                { value: 'Cash', label: 'Cash' },
                { value: 'Card', label: 'Card' },
                { value: 'Bank Transfer', label: 'Bank (NEFT)' },
                { value: 'Cheque', label: 'Cheque' },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Status *
            </label>
            <Select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              options={[
                { value: 'Received', label: 'Received (Inbound)' },
                { value: 'Paid', label: 'Paid (Outbound)' },
                { value: 'Pending', label: 'Pending Verification' },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Branch Location
            </label>
            <Select
              value={branch}
              onChange={(e) => setBranch(e.target.value as BranchId)}
              options={[
                { value: 'branch-1', label: 'Branch 1 - Mumbai' },
                { value: 'branch-2', label: 'Branch 2 - Pune' },
              ]}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Payment Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <Input
            label="Notes / Transaction ID"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. UTR / UPI Ref: 48921820492"
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsRecordPaymentModalOpen(false)}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            isLoading={isSubmitting}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Record Payment
          </Button>
        </div>
      </form>
    </Modal>
  );
};

import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import type { ExpenseRecord, ExpenseCategory, BranchId, PaymentMethod } from '../../types';
import { TrendingDown, Plus, Receipt } from 'lucide-react';

export const AddExpenseModal: React.FC = () => {
  const { isAddExpenseModalOpen, setIsAddExpenseModalOpen, addNewExpense, selectedBranch, userProfile } = useApp();
  const { showToast } = useToast();

  const [category, setCategory] = useState<ExpenseCategory>('Salary');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState<number>(5000);
  const [date, setDate] = useState('08 May 2024');
  const [branch, setBranch] = useState<BranchId>(selectedBranch === 'all' ? 'branch-1' : selectedBranch);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Bank Transfer');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAddExpenseModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || amount <= 0) {
      showToast('Validation Error', 'Description and valid amount are required.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newExpense: ExpenseRecord = {
        id: `EXP${10030 + Math.floor(Math.random() * 900)}`,
        date: date || 'Today',
        category,
        description: description.trim(),
        branch,
        branchName: branch === 'branch-2' ? 'Branch 2 - Pune East' : 'Branch 1 - Mumbai Main',
        amount,
        addedBy: userProfile.name,
        paymentMethod,
      };

      addNewExpense(newExpense);
      setIsSubmitting(false);

      // Reset
      setDescription('');
      setAmount(5000);
    }, 400);
  };

  return (
    <Modal
      isOpen={isAddExpenseModalOpen}
      onClose={() => setIsAddExpenseModalOpen(false)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-rose-50 text-rose-600">
            <TrendingDown className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Record New Expense</h3>
            <p className="text-xs text-slate-500 font-normal">Log operational, rent, salary, utilities or transport overhead</p>
          </div>
        </div>
      }
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Expense Category *
            </label>
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
              options={[
                { value: 'Salary', label: 'Salary & Payroll' },
                { value: 'Rent', label: 'Store & Warehouse Rent' },
                { value: 'Electricity', label: 'Electricity & Utilities' },
                { value: 'Transport', label: 'Transport & Fuel' },
                { value: 'Marketing', label: 'Marketing & Advertising' },
                { value: 'Spare Parts', label: 'Spare Parts & Tools' },
                { value: 'Maintenance', label: 'Store Maintenance' },
                { value: 'Other', label: 'Other Miscellaneous' },
              ]}
            />
          </div>

          <Input
            label="Expense Amount (₹) *"
            type="number"
            min={1}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            required
          />
        </div>

        <Input
          label="Expense Description *"
          placeholder="e.g. May month workshop electricity bill"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Expense Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Branch Location *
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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Payment Method *
            </label>
            <Select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
              options={[
                { value: 'Bank Transfer', label: 'Bank Transfer (NEFT/RTGS)' },
                { value: 'UPI', label: 'UPI / Online' },
                { value: 'Cash', label: 'Cash' },
                { value: 'Card', label: 'Company Credit/Debit Card' },
                { value: 'Cheque', label: 'Cheque' },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Receipt / Bill Attachment
            </label>
            <div className="border border-dashed border-slate-300 rounded-lg p-2 flex items-center justify-center gap-2 text-xs text-slate-500 bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
              <Receipt className="w-4 h-4 text-slate-400" />
              <span>Upload receipt (PDF/JPG)</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsAddExpenseModalOpen(false)}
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
            Save Expense
          </Button>
        </div>
      </form>
    </Modal>
  );
};

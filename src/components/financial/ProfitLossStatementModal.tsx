import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/cn';
import { Printer, FileText, CheckCircle2 } from 'lucide-react';

export const ProfitLossStatementModal: React.FC = () => {
  const { isProfitLossModalOpen, setIsProfitLossModalOpen, selectedBranch } = useApp();

  if (!isProfitLossModalOpen) return null;

  const branchLabel = selectedBranch === 'all' ? 'All Branches Consolidated' : selectedBranch === 'branch-1' ? 'Branch 1 - Mumbai Main' : 'Branch 2 - Pune East';

  const productSales = selectedBranch === 'branch-2' ? 289200 : selectedBranch === 'branch-1' ? 394800 : 684000;
  const serviceIncome = selectedBranch === 'branch-2' ? 240800 : selectedBranch === 'branch-1' ? 350200 : 591000;
  const otherIncome = 0;
  const totalIncome = productSales + serviceIncome + otherIncome;

  const salaryExpense = selectedBranch === 'branch-2' ? 70000 : selectedBranch === 'branch-1' ? 100000 : 170000;
  const rentExpense = selectedBranch === 'branch-2' ? 35000 : selectedBranch === 'branch-1' ? 50000 : 85000;
  const electricityExpense = selectedBranch === 'branch-2' ? 21000 : selectedBranch === 'branch-1' ? 30000 : 51000;
  const transportExpense = selectedBranch === 'branch-2' ? 18000 : selectedBranch === 'branch-1' ? 16200 : 34200;
  const marketingExpense = selectedBranch === 'branch-2' ? 14750 : selectedBranch === 'branch-1' ? 15000 : 29750;
  const sparePartsExpense = selectedBranch === 'branch-2' ? 12000 : selectedBranch === 'branch-1' ? 17750 : 29750;
  const otherExpense = selectedBranch === 'branch-2' ? 10600 : selectedBranch === 'branch-1' ? 15000 : 25600;
  const totalExpenses = salaryExpense + rentExpense + electricityExpense + transportExpense + marketingExpense + sparePartsExpense + otherExpense;

  const netProfit = totalIncome - totalExpenses;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isProfitLossModalOpen}
      onClose={() => setIsProfitLossModalOpen(false)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Profit & Loss Statement</h3>
            <p className="text-xs text-slate-500 font-normal">Period: 01 May 2024 - 31 May 2024 ({branchLabel})</p>
          </div>
        </div>
      }
      size="lg"
    >
      <div className="space-y-4 text-xs text-slate-700 printable-area">
        {/* Income Section */}
        <div className="rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-emerald-50/80 px-4 py-2.5 border-b border-emerald-100 flex items-center justify-between">
            <span className="font-bold text-emerald-900 text-xs sm:text-sm uppercase tracking-wide">Total Income</span>
            <span className="font-bold text-emerald-700 text-sm sm:text-base tabular-nums">
              {formatCurrency(totalIncome)}
            </span>
          </div>

          <div className="divide-y divide-slate-100 p-2 sm:p-3 space-y-1">
            <div className="flex justify-between py-1 px-2">
              <span className="text-slate-600">Product Sales Revenue (Appliances)</span>
              <span className="font-bold text-slate-900 tabular-nums">{formatCurrency(productSales)}</span>
            </div>
            <div className="flex justify-between py-1 px-2">
              <span className="text-slate-600">Service Charges & Repair Labor</span>
              <span className="font-bold text-slate-900 tabular-nums">{formatCurrency(serviceIncome)}</span>
            </div>
            <div className="flex justify-between py-1 px-2">
              <span className="text-slate-600">Other Operating Incomes</span>
              <span className="font-bold text-slate-900 tabular-nums">₹ 0</span>
            </div>
          </div>
        </div>

        {/* Expenses Section */}
        <div className="rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-rose-50/80 px-4 py-2.5 border-b border-rose-100 flex items-center justify-between">
            <span className="font-bold text-rose-900 text-xs sm:text-sm uppercase tracking-wide">Total Expenses</span>
            <span className="font-bold text-rose-700 text-sm sm:text-base tabular-nums">
              {formatCurrency(totalExpenses)}
            </span>
          </div>

          <div className="divide-y divide-slate-100 p-2 sm:p-3 space-y-1">
            <div className="flex justify-between py-1 px-2">
              <span className="text-slate-600">Staff Salaries & Technicians Wages</span>
              <span className="font-semibold text-slate-900 tabular-nums">{formatCurrency(salaryExpense)}</span>
            </div>
            <div className="flex justify-between py-1 px-2">
              <span className="text-slate-600">Showroom & Workshop Rent</span>
              <span className="font-semibold text-slate-900 tabular-nums">{formatCurrency(rentExpense)}</span>
            </div>
            <div className="flex justify-between py-1 px-2">
              <span className="text-slate-600">Electricity & Power Utilities</span>
              <span className="font-semibold text-slate-900 tabular-nums">{formatCurrency(electricityExpense)}</span>
            </div>
            <div className="flex justify-between py-1 px-2">
              <span className="text-slate-600">Transport & Vehicle Fuel</span>
              <span className="font-semibold text-slate-900 tabular-nums">{formatCurrency(transportExpense)}</span>
            </div>
            <div className="flex justify-between py-1 px-2">
              <span className="text-slate-600">Marketing, Banners & Promotion</span>
              <span className="font-semibold text-slate-900 tabular-nums">{formatCurrency(marketingExpense)}</span>
            </div>
            <div className="flex justify-between py-1 px-2">
              <span className="text-slate-600">Spare Parts & Hardware Consumables</span>
              <span className="font-semibold text-slate-900 tabular-nums">{formatCurrency(sparePartsExpense)}</span>
            </div>
            <div className="flex justify-between py-1 px-2">
              <span className="text-slate-600">Miscellaneous & Pantry Expenses</span>
              <span className="font-semibold text-slate-900 tabular-nums">{formatCurrency(otherExpense)}</span>
            </div>
          </div>
        </div>

        {/* Net Profit Summary */}
        <div className="p-4 bg-slate-900 text-white rounded-xl flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <div>
              <h4 className="font-bold text-sm sm:text-base">Net Operating Profit</h4>
              <span className="text-[11px] text-slate-300">Profit Margin: 66.6%</span>
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-emerald-400 tabular-nums">
            {formatCurrency(netProfit)}
          </p>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100 print:hidden">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsProfitLossModalOpen(false)}
          >
            Close
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={handlePrint}
            leftIcon={<Printer className="w-4 h-4" />}
          >
            Print P&L
          </Button>
        </div>
      </div>
    </Modal>
  );
};

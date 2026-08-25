import React, { useState, useMemo } from 'react';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { ConfirmationDialog } from '../ui/ConfirmationDialog';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import type { BranchId } from '../../types';
import {
  ArrowLeft,
  ArrowRightLeft,
} from 'lucide-react';

export const StockTransferPage: React.FC = () => {
  const {
    productItems,
    selectedProduct,
    executeStockTransfer,
    setStockSubView,
  } = useApp();

  const { showToast } = useToast();

  const [fromBranch, setFromBranch] = useState<BranchId>('branch-1');
  const [toBranch, setToBranch] = useState<BranchId>('branch-2');
  const [productId, setProductId] = useState<string>(selectedProduct?.id || productItems[0]?.id || '');
  const [transferQty, setTransferQty] = useState<number>(3);
  const [reason, setReason] = useState<string>('Customer Demand');
  const [notes, setNotes] = useState<string>('Transfer for urgent delivery requirement in Branch 2');
  const [isConfirmOpen, setIsConfirmOpen] = useState<boolean>(false);
  const [isTransferring, setIsTransferring] = useState<boolean>(false);

  const activeProduct = useMemo(() => {
    return productItems.find((p) => p.id === productId) || productItems[0];
  }, [productId, productItems]);

  const availableStock = activeProduct?.currentStock || 0;
  const remainingStock = Math.max(0, availableStock - transferQty);

  const handleStartTransfer = (e: React.FormEvent) => {
    e.preventDefault();

    if (fromBranch === toBranch) {
      showToast('Invalid Transfer', 'Source and destination branches cannot be the same.', 'error');
      return;
    }

    if (transferQty <= 0) {
      showToast('Invalid Quantity', 'Transfer quantity must be at least 1.', 'warning');
      return;
    }

    if (transferQty > availableStock) {
      showToast('Insufficient Stock', `Only ${availableStock} units available at source branch.`, 'error');
      return;
    }

    setIsConfirmOpen(true);
  };

  const handleConfirmTransfer = () => {
    setIsTransferring(true);
    setTimeout(() => {
      executeStockTransfer(fromBranch, toBranch, productId, transferQty, reason);
      setIsTransferring(false);
      setIsConfirmOpen(false);
    }, 450);
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStockSubView('overview')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Stock Overview"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Branch Stock Transfer</h2>
            <p className="text-xs text-slate-500">Move inventory between store locations with live reconciliation</p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setStockSubView('overview')}
        >
          Cancel
        </Button>
      </div>

      <form onSubmit={handleStartTransfer}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Transfer Form (2 cols) */}
          <Card className="lg:col-span-2 p-4 sm:p-5 space-y-4">
            <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
              <div>
                <CardTitle className="text-sm sm:text-base">Transfer Details</CardTitle>
                <CardDescription className="text-xs">Specify source, destination, product and transfer volume</CardDescription>
              </div>
              <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center">
                <ArrowRightLeft className="w-4 h-4" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  From Branch (Source) *
                </label>
                <Select
                  value={fromBranch}
                  onChange={(e) => setFromBranch(e.target.value as BranchId)}
                  options={[
                    { value: 'branch-1', label: 'Branch 1 - Mumbai Main' },
                    { value: 'branch-2', label: 'Branch 2 - Pune East' },
                  ]}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  To Branch (Destination) *
                </label>
                <Select
                  value={toBranch}
                  onChange={(e) => setToBranch(e.target.value as BranchId)}
                  options={[
                    { value: 'branch-2', label: 'Branch 2 - Pune East' },
                    { value: 'branch-1', label: 'Branch 1 - Mumbai Main' },
                  ]}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select Product *
              </label>
              <Select
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                options={productItems.map((p) => ({
                  value: p.id,
                  label: `${p.name} (${p.brand}) — Stock: ${p.currentStock} Units`,
                }))}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Input
                  label="Transfer Quantity *"
                  type="number"
                  min={1}
                  max={availableStock}
                  value={transferQty}
                  onChange={(e) => setTransferQty(Number(e.target.value))}
                  required
                />
                <span className="text-[11px] text-slate-500 mt-1 block">
                  Available in {fromBranch === 'branch-1' ? 'Branch 1' : 'Branch 2'}:{' '}
                  <strong className="text-slate-800">{availableStock} Units</strong>
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Transfer Reason *
                </label>
                <Select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  options={[
                    { value: 'Customer Demand', label: 'Customer Demand' },
                    { value: 'Urgent Restock', label: 'Urgent Restock' },
                    { value: 'Seasonal Rebalance', label: 'Seasonal Rebalance' },
                    { value: 'Damaged Replacement', label: 'Damaged Replacement' },
                  ]}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Transfer Notes
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add logistics reference or handover notes..."
                className="w-full text-xs p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-slate-800"
              />
            </div>
          </Card>

          {/* Transfer Summary Card (1 col) */}
          <div className="space-y-4">
            <Card className="p-4 sm:p-5 space-y-4 bg-slate-50/50 border-slate-200">
              <div className="pb-3 border-b border-slate-200/80">
                <CardTitle className="text-sm sm:text-base">Transfer Summary</CardTitle>
                <CardDescription className="text-xs">Live stock preview before confirmation</CardDescription>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Product</span>
                  <span className="font-bold text-slate-900 text-sm block truncate">{activeProduct?.name}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/60">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">From Branch</span>
                    <span className="font-semibold text-slate-800">
                      {fromBranch === 'branch-1' ? 'Branch 1' : 'Branch 2'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">To Branch</span>
                    <span className="font-semibold text-brand-600">
                      {toBranch === 'branch-1' ? 'Branch 1' : 'Branch 2'}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/60">
                  <div className="flex justify-between text-xs py-1">
                    <span className="text-slate-500">Transfer Quantity:</span>
                    <span className="font-bold text-slate-900 tabular-nums">{transferQty} Units</span>
                  </div>
                  <div className="flex justify-between text-xs py-1">
                    <span className="text-slate-500">Available After Transfer:</span>
                    <span className="font-bold text-emerald-600 tabular-nums">{remainingStock} Units</span>
                  </div>
                </div>

                {notes && (
                  <p className="text-[11px] text-slate-500 italic bg-white p-2 rounded border border-slate-200">
                    Note: {notes}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  leftIcon={<ArrowRightLeft className="w-4 h-4" />}
                  className="w-full font-semibold shadow-sm text-xs sm:text-sm"
                >
                  Transfer Stock
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setStockSubView('overview')}
                  className="w-full text-xs"
                >
                  Cancel
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </form>

      {/* Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmTransfer}
        title="Confirm Stock Transfer"
        message={`Are you sure you want to transfer ${transferQty} units of ${activeProduct?.name} from ${
          fromBranch === 'branch-1' ? 'Branch 1 - Mumbai' : 'Branch 2 - Pune'
        } to ${toBranch === 'branch-1' ? 'Branch 1 - Mumbai' : 'Branch 2 - Pune'}?`}
        confirmText="Confirm Transfer"
        isLoading={isTransferring}
        variant="primary"
      />
    </div>
  );
};

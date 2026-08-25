import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { Package, Truck } from 'lucide-react';
import { formatCurrency } from '../../utils/cn';

export const StockReorderModal: React.FC = () => {
  const { selectedStockItem, setSelectedStockItem, reorderStock } = useApp();
  const [orderQuantity, setOrderQuantity] = useState<number>(10);
  const [urgency, setUrgency] = useState<string>('Standard');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!selectedStockItem) return null;

  const defaultReorder = Math.max(1, selectedStockItem.minStock * 2 - selectedStockItem.currentStock);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderQuantity <= 0) return;
    setIsSubmitting(true);
    setTimeout(() => {
      reorderStock(selectedStockItem.id, orderQuantity);
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <Modal
      isOpen={!!selectedStockItem}
      onClose={() => setSelectedStockItem(null)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
            <Package className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Create Stock Reorder
            </h3>
            <p className="text-xs text-slate-500 font-normal">
              {selectedStockItem.productName} ({selectedStockItem.branchName})
            </p>
          </div>
        </div>
      }
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Item Stock Status Card */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-2.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500">Product Name:</span>
            <span className="font-bold text-slate-800">{selectedStockItem.productName}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500">Category:</span>
            <span className="font-medium text-slate-700">{selectedStockItem.category}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500">Supplier:</span>
            <span className="font-semibold text-slate-700">{selectedStockItem.supplier}</span>
          </div>

          <div className="border-t border-slate-200 pt-2 grid grid-cols-2 gap-2 text-xs">
            <div className="bg-white p-2 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Current Stock</span>
              <span className="text-base font-bold text-rose-600">
                {selectedStockItem.currentStock} {selectedStockItem.unit}
              </span>
            </div>
            <div className="bg-white p-2 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Minimum Threshold</span>
              <span className="text-base font-bold text-slate-700">
                {selectedStockItem.minStock} {selectedStockItem.unit}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <Input
            label={`Order Quantity (${selectedStockItem.unit})`}
            type="number"
            min={1}
            value={orderQuantity || defaultReorder}
            onChange={(e) => setOrderQuantity(Number(e.target.value))}
            required
          />

          <Select
            label="Shipping Urgency"
            value={urgency}
            onChange={(e) => setUrgency(e.target.value)}
            options={[
              { value: 'Standard', label: 'Standard Delivery (2-3 days)' },
              { value: 'Express', label: 'Express Delivery (Tomorrow)' },
              { value: 'Urgent', label: 'Urgent Dispatch (Today)' },
            ]}
          />
        </div>

        <div className="bg-blue-50/60 p-3 rounded-lg border border-blue-100 flex items-center justify-between text-xs">
          <span className="text-slate-600">Estimated Reorder Cost:</span>
          <span className="font-bold text-brand-700 text-sm">
            {formatCurrency(selectedStockItem.unitPrice * (orderQuantity || defaultReorder))}
          </span>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSelectedStockItem(null)}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            isLoading={isSubmitting}
            leftIcon={<Truck className="w-4 h-4" />}
          >
            Place Purchase Order
          </Button>
        </div>
      </form>
    </Modal>
  );
};

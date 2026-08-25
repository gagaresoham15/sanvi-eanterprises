import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import type { SparePartInventoryItem, BranchId, StockStatus } from '../../types';
import { Wrench, Plus } from 'lucide-react';

export const AddSparePartItemModal: React.FC = () => {
  const { isAddSparePartInventoryModalOpen, setIsAddSparePartInventoryModalOpen, addNewSparePartInventoryItem, selectedBranch } = useApp();
  const { showToast } = useToast();

  const [partName, setPartName] = useState('');
  const [category, setCategory] = useState<SparePartInventoryItem['category']>('AC Parts');
  const [brand, setBrand] = useState('Voltas');
  const [stock, setStock] = useState<number>(5);
  const [minStock, setMinStock] = useState<number>(2);
  const [purchaseCost, setPurchaseCost] = useState<number>(850);
  const [sellingPrice, setSellingPrice] = useState<number>(1200);
  const [branch, setBranch] = useState<BranchId>(selectedBranch === 'all' ? 'branch-1' : selectedBranch);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAddSparePartInventoryModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partName.trim()) {
      showToast('Validation Error', 'Part Name is required.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const status: StockStatus = stock === 0 ? 'Out of Stock' : stock <= minStock ? 'Low Stock' : 'In Stock';

      const newPart: SparePartInventoryItem = {
        id: `PART-${Date.now()}`,
        partName: partName.trim(),
        category,
        brand,
        branch,
        branchName: branch === 'branch-2' ? 'Branch 2 - Pune East' : 'Branch 1 - Mumbai Main',
        stock,
        minStock,
        purchaseCost,
        sellingPrice,
        status,
      };

      addNewSparePartInventoryItem(newPart);
      setIsSubmitting(false);

      // Reset
      setPartName('');
      setStock(5);
    }, 400);
  };

  return (
    <Modal
      isOpen={isAddSparePartInventoryModalOpen}
      onClose={() => setIsAddSparePartInventoryModalOpen(false)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-50 text-brand-600">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Add New Spare Part</h3>
            <p className="text-xs text-slate-500 font-normal">Register replacement component in inventory</p>
          </div>
        </div>
      }
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Part Name *"
          placeholder="e.g. Capacitor 35 MFD / 450V"
          value={partName}
          onChange={(e) => setPartName(e.target.value)}
          required
        />

        <div className="grid grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Category *
            </label>
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              options={[
                { value: 'AC Parts', label: 'AC Parts' },
                { value: 'Refrigerator Parts', label: 'Refrigerator Parts' },
                { value: 'WM Parts', label: 'Washing Machine Parts' },
                { value: 'TV Parts', label: 'TV Parts' },
                { value: 'General', label: 'General / Electrical' },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Brand / Manufacturer
            </label>
            <Select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              options={[
                { value: 'Voltas', label: 'Voltas' },
                { value: 'LG', label: 'LG' },
                { value: 'Samsung', label: 'Samsung' },
                { value: 'Whirlpool', label: 'Whirlpool' },
                { value: 'Universal', label: 'Universal' },
              ]}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <Input
            label="Initial Stock Quantity *"
            type="number"
            min={0}
            value={stock}
            onChange={(e) => setStock(Number(e.target.value))}
            required
          />

          <Input
            label="Minimum Stock Alert *"
            type="number"
            min={1}
            value={minStock}
            onChange={(e) => setMinStock(Number(e.target.value))}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <Input
            label="Purchase Cost (₹) *"
            type="number"
            value={purchaseCost}
            onChange={(e) => setPurchaseCost(Number(e.target.value))}
            required
          />

          <Input
            label="Selling Price (₹) *"
            type="number"
            value={sellingPrice}
            onChange={(e) => setSellingPrice(Number(e.target.value))}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Branch Allocation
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

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsAddSparePartInventoryModalOpen(false)}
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
            Save Spare Part
          </Button>
        </div>
      </form>
    </Modal>
  );
};

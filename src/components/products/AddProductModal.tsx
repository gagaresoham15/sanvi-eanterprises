import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import type { ProductItem, BranchId, StockStatus } from '../../types';
import { Cpu, Plus } from 'lucide-react';

export const AddProductModal: React.FC = () => {
  const { isAddProductModalOpen, setIsAddProductModalOpen, addNewProduct, selectedBranch } = useApp();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Air Conditioner');
  const [brand, setBrand] = useState('LG');
  const [model, setModel] = useState('');
  const [sku, setSku] = useState('');
  const [sellingPrice, setSellingPrice] = useState<number>(34990);
  const [purchaseCost, setPurchaseCost] = useState<number>(26000);
  const [currentStock, setCurrentStock] = useState<number>(10);
  const [minStock, setMinStock] = useState<number>(3);
  const [branch, setBranch] = useState<BranchId>(selectedBranch === 'all' ? 'branch-1' : selectedBranch);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAddProductModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !model.trim()) {
      showToast('Validation Error', 'Product Name and Model Number are required.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const generatedSku = sku.trim() || `${category.slice(0, 2).toUpperCase()}-${brand.slice(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
      const status: StockStatus = currentStock === 0 ? 'Out of Stock' : currentStock <= minStock ? 'Low Stock' : 'In Stock';

      const newProduct: ProductItem = {
        id: `PROD-${Date.now()}`,
        name: name.trim(),
        category,
        brand,
        model: model.trim(),
        sku: generatedSku,
        sellingPrice,
        purchaseCost,
        currentStock,
        minStock,
        branch,
        branchName: branch === 'branch-2' ? 'Branch 2 - Pune East' : 'Branch 1 - Mumbai Main',
        status,
        description: description.trim(),
      };

      addNewProduct(newProduct);
      setIsSubmitting(false);

      // Reset
      setName('');
      setModel('');
      setSku('');
      setDescription('');
    }, 400);
  };

  return (
    <Modal
      isOpen={isAddProductModalOpen}
      onClose={() => setIsAddProductModalOpen(false)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-50 text-brand-600">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Add New Product</h3>
            <p className="text-xs text-slate-500 font-normal">Register electronic inventory item & set pricing</p>
          </div>
        </div>
      }
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Product Name *"
            placeholder="e.g. Split AC 1.5 Ton Inverter"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Category *
            </label>
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={[
                { value: 'Air Conditioner', label: 'Air Conditioner' },
                { value: 'Refrigerator', label: 'Refrigerator' },
                { value: 'Washing Machine', label: 'Washing Machine' },
                { value: 'Television', label: 'Television' },
                { value: 'Microwave', label: 'Microwave' },
                { value: 'Air Cooler', label: 'Air Cooler' },
                { value: 'Stabilizer', label: 'Stabilizer' },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Brand *
            </label>
            <Select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              options={[
                { value: 'LG', label: 'LG' },
                { value: 'Whirlpool', label: 'Whirlpool' },
                { value: 'Samsung', label: 'Samsung' },
                { value: 'Sony', label: 'Sony' },
                { value: 'IFB', label: 'IFB' },
                { value: 'Crompton', label: 'Crompton' },
                { value: 'V-Guard', label: 'V-Guard' },
                { value: 'Daikin', label: 'Daikin' },
                { value: 'Voltas', label: 'Voltas' },
              ]}
            />
          </div>

          <Input
            label="Model Number *"
            placeholder="e.g. LS-Q18"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <Input
            label="SKU Code"
            placeholder="Auto-generated if empty"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
          />

          <Input
            label="Selling Price (₹) *"
            type="number"
            value={sellingPrice}
            onChange={(e) => setSellingPrice(Number(e.target.value))}
            required
          />

          <Input
            label="Purchase Cost (₹) *"
            type="number"
            value={purchaseCost}
            onChange={(e) => setPurchaseCost(Number(e.target.value))}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <Input
            label="Initial Stock Quantity *"
            type="number"
            min={0}
            value={currentStock}
            onChange={(e) => setCurrentStock(Number(e.target.value))}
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

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Branch Allocation *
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

        <Input
          label="Product Description"
          placeholder="e.g. Inverter compressor with copper condenser coil"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsAddProductModalOpen(false)}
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
            Save Product
          </Button>
        </div>
      </form>
    </Modal>
  );
};

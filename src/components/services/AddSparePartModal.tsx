import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/cn';
import type { SparePartUsed } from '../../types';
import { Wrench, Plus } from 'lucide-react';

const COMMON_SPARE_PARTS = [
  { name: 'Capacitor 45uF / 50uF', price: 350 },
  { name: 'Fan Motor 18W AC Outdoor', price: 1200 },
  { name: 'R32 Refrigerant Gas Refill', price: 900 },
  { name: 'Defrost Timer Sensor', price: 850 },
  { name: 'Drain Pump Assembly', price: 900 },
  { name: 'Magnetic Door Gasket Seal', price: 450 },
  { name: 'Universal PCB Control Board', price: 950 },
  { name: 'Copper Flare Nut & Union 1/2"', price: 150 },
  { name: 'Compressor Relay & Overload Protector', price: 650 },
];

export const AddSparePartModal: React.FC = () => {
  const { isAddSparePartModalOpen, setIsAddSparePartModalOpen, selectedServiceJob, addSparePartToJob } = useApp();
  const { showToast } = useToast();

  const [selectedPreset, setSelectedPreset] = useState<string>('');
  const [partName, setPartName] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [unitPrice, setUnitPrice] = useState<number>(350);

  if (!isAddSparePartModalOpen || !selectedServiceJob) return null;

  const handlePresetChange = (val: string) => {
    setSelectedPreset(val);
    const found = COMMON_SPARE_PARTS.find((p) => p.name === val);
    if (found) {
      setPartName(found.name);
      setUnitPrice(found.price);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partName.trim() || quantity <= 0 || unitPrice < 0) {
      showToast('Validation Error', 'Please enter a valid part name, quantity, and unit price.', 'error');
      return;
    }

    const newPart: SparePartUsed = {
      id: `part-${Date.now()}`,
      partName: partName.trim(),
      quantity,
      unitPrice,
      total: quantity * unitPrice,
    };

    addSparePartToJob(selectedServiceJob.id, newPart);
    setPartName('');
    setQuantity(1);
    setSelectedPreset('');
  };

  return (
    <Modal
      isOpen={isAddSparePartModalOpen}
      onClose={() => setIsAddSparePartModalOpen(false)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-50 text-brand-600">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Add Spare Part / Material</h3>
            <p className="text-xs text-slate-500 font-normal">
              Attach replacement parts or materials used for {selectedServiceJob.id}
            </p>
          </div>
        </div>
      }
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Quick Select Common Parts
          </label>
          <Select
            value={selectedPreset}
            onChange={(e) => handlePresetChange(e.target.value)}
            options={[
              { value: '', label: '-- Select from common inventory parts --' },
              ...COMMON_SPARE_PARTS.map((p) => ({
                value: p.name,
                label: `${p.name} (₹${p.price})`,
              })),
            ]}
          />
        </div>

        <Input
          label="Part / Material Name *"
          placeholder="e.g. Capacitor 50uF"
          value={partName}
          onChange={(e) => setPartName(e.target.value)}
          required
        />

        <div className="grid grid-cols-2 gap-3.5">
          <Input
            label="Quantity *"
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            required
          />

          <Input
            label="Unit Price (₹) *"
            type="number"
            min={0}
            value={unitPrice}
            onChange={(e) => setUnitPrice(Number(e.target.value))}
            required
          />
        </div>

        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-600 font-medium">Calculated Total Cost:</span>
          <span className="font-bold text-slate-900 text-sm">{formatCurrency(quantity * unitPrice)}</span>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsAddSparePartModalOpen(false)}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add to Service Invoice
          </Button>
        </div>
      </form>
    </Modal>
  );
};

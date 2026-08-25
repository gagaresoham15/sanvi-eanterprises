import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useApp } from '../../context/AppContext';
import { Check } from 'lucide-react';

export const AddBranchModal: React.FC = () => {
  const { isAddBranchModalOpen, setIsAddBranchModalOpen, addBranch } = useApp();

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [manager, setManager] = useState('');
  const [staffCount, setStaffCount] = useState<number>(5);
  const [totalRevenue, setTotalRevenue] = useState<number>(500000);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAddBranchModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !location.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      addBranch({
        name: name.trim(),
        location: location.trim(),
        address: address.trim() || `${location.trim()}, Maharashtra`,
        phone: phone.trim() || '+91 22 4589 1299',
        manager: manager.trim() ? `${manager.trim()} (Branch Manager)` : 'Assigned Manager',
        staffCount: Number(staffCount) || 1,
        totalRevenue: Number(totalRevenue) || 0,
      });

      // Reset Form
      setName('');
      setLocation('');
      setAddress('');
      setPhone('');
      setManager('');
      setStaffCount(5);
      setTotalRevenue(500000);
      setIsSubmitting(false);
      setIsAddBranchModalOpen(false);
    }, 400);
  };

  return (
    <Modal
      isOpen={isAddBranchModalOpen}
      onClose={() => setIsAddBranchModalOpen(false)}
      title="Add New Store Branch"
      description="Register a new retail branch hub, location manager, contact details & staff allocation"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Branch Name *"
            placeholder="e.g. Branch 3 - Nagpur Central"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
          />

          <Input
            label="Location / Area *"
            placeholder="e.g. Dharampeth, Nagpur"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
        </div>

        <Input
          label="Full Store Address"
          placeholder="e.g. Shop 12, Commercial Complex, Dharampeth, Nagpur - 440010"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Contact Phone Number"
            placeholder="e.g. +91 712 254 8899"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <Input
            label="Branch Manager"
            placeholder="e.g. Vikas Patil"
            value={manager}
            onChange={(e) => setManager(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Initial Staff Count"
            type="number"
            min="1"
            max="100"
            value={staffCount}
            onChange={(e) => setStaffCount(Number(e.target.value))}
            required
          />

          <Input
            label="Monthly Revenue Target (₹)"
            type="number"
            min="0"
            step="10000"
            value={totalRevenue}
            onChange={(e) => setTotalRevenue(Number(e.target.value))}
            required
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsAddBranchModalOpen(false)}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            isLoading={isSubmitting}
            leftIcon={<Check className="w-4 h-4" />}
          >
            Save Branch
          </Button>
        </div>
      </form>
    </Modal>
  );
};

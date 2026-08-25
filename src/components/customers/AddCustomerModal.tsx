import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import type { Customer, BranchId } from '../../types';
import { UserPlus, Check } from 'lucide-react';

export const AddCustomerModal: React.FC = () => {
  const { isAddCustomerModalOpen, setIsAddCustomerModalOpen, addNewCustomer, selectedBranch } = useApp();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [alternateMobile, setAlternateMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Pune, Maharashtra');
  const [notes, setNotes] = useState('');
  const [branch, setBranch] = useState<BranchId>(selectedBranch === 'all' ? 'branch-1' : selectedBranch);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAddCustomerModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim()) {
      showToast('Validation Error', 'Customer Name and Mobile number are required.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newCustomer: Customer = {
        id: `CUST${1001 + Math.floor(Math.random() * 900)}`,
        name: name.trim(),
        mobile: mobile.trim(),
        alternateMobile: alternateMobile.trim() || undefined,
        email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}@gmail.com`,
        address: address.trim() || 'Pune, Maharashtra',
        city: city.trim(),
        notes: notes.trim() || 'Customer created via POS terminal',
        branch: branch,
        totalPurchases: 0,
        totalServices: 0,
        pendingPayment: 0,
        lastActivity: 'Today',
        createdAt: 'Today',
      };

      addNewCustomer(newCustomer);
      setIsSubmitting(false);

      // Reset form
      setName('');
      setMobile('');
      setAlternateMobile('');
      setEmail('');
      setAddress('');
      setNotes('');
    }, 400);
  };

  return (
    <Modal
      isOpen={isAddCustomerModalOpen}
      onClose={() => setIsAddCustomerModalOpen(false)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-50 text-brand-600">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Add New Customer</h3>
            <p className="text-xs text-slate-500 font-normal">Register customer profile for sales & service bookings</p>
          </div>
        </div>
      }
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Full Name *"
            placeholder="e.g. Vikram Joshi"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <Input
            label="Mobile Number *"
            type="tel"
            placeholder="e.g. 9123456780"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
          />

          <Input
            label="Alternate Mobile"
            type="tel"
            placeholder="e.g. 9823456780"
            value={alternateMobile}
            onChange={(e) => setAlternateMobile(e.target.value)}
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="e.g. vikram.joshi@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="sm:col-span-2">
            <Input
              label="Complete Street Address *"
              placeholder="e.g. 456, Wakad Road, Pune"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div className="sm:col-span-1">
            <Input
              label="City *"
              placeholder="e.g. Pune"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Select
            label="Home Branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value as BranchId)}
            options={[
              { value: 'branch-1', label: 'Branch 1 - Mumbai Main' },
              { value: 'branch-2', label: 'Branch 2 - Pune East' },
            ]}
          />

          <Input
            label="Notes / Preferences"
            placeholder="e.g. Regular customer, VIP discount"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsAddCustomerModalOpen(false)}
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
            Save Customer
          </Button>
        </div>
      </form>
    </Modal>
  );
};

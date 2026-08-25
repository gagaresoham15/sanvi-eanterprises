import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import type { Supplier } from '../../types';
import { Truck, Plus } from 'lucide-react';

export const AddSupplierModal: React.FC = () => {
  const { isAddSupplierModalOpen, setIsAddSupplierModalOpen, addNewSupplier } = useApp();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [categories, setCategories] = useState('Air Conditioners, Refrigerators, Spare Parts');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAddSupplierModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      showToast('Validation Error', 'Supplier Name and Phone Number are required.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newSup: Supplier = {
        id: `SUP-${Date.now()}`,
        name: name.trim(),
        contactPerson: contactPerson.trim() || 'Managing Director',
        phone: phone.trim(),
        email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}@gmail.com`,
        address: address.trim() || 'Maharashtra, India',
        categoriesSupplied: categories.split(',').map((c) => c.trim()).filter(Boolean),
        totalPurchases: 0,
        paid: 0,
        pending: 0,
        status: 'Active',
        ordersCount: 0,
        purchaseHistory: [],
        paymentHistory: [],
      };

      addNewSupplier(newSup);
      setIsSubmitting(false);

      // Reset
      setName('');
      setContactPerson('');
      setPhone('');
      setEmail('');
      setAddress('');
    }, 400);
  };

  return (
    <Modal
      isOpen={isAddSupplierModalOpen}
      onClose={() => setIsAddSupplierModalOpen(false)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-50 text-brand-600">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Add New Supplier</h3>
            <p className="text-xs text-slate-500 font-normal">Register distributor or manufacturer vendor record</p>
          </div>
        </div>
      }
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Supplier / Company Name *"
          placeholder="e.g. ABC Electronics"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <div className="grid grid-cols-2 gap-3.5">
          <Input
            label="Contact Person Name"
            placeholder="e.g. Amit Sharma"
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
          />

          <Input
            label="Phone Number *"
            type="tel"
            placeholder="e.g. 9876543210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <Input
          label="Email Address"
          type="email"
          placeholder="e.g. info@abcelectronics.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          label="Supplied Categories / Products"
          placeholder="e.g. AC Units, Compressors, Thermostats"
          value={categories}
          onChange={(e) => setCategories(e.target.value)}
        />

        <Input
          label="Business Office Address"
          placeholder="e.g. 123, Laxmi Road, Pune, Maharashtra"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsAddSupplierModalOpen(false)}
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
            Save Supplier
          </Button>
        </div>
      </form>
    </Modal>
  );
};

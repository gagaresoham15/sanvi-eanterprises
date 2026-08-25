import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import type { SystemUser } from '../../types';
import { UserPlus, Plus } from 'lucide-react';

export const AddUserModal: React.FC = () => {
  const { isAddUserModalOpen, setIsAddUserModalOpen, addNewUser } = useApp();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<SystemUser['role']>('Sales Executive');
  const [branch, setBranch] = useState('Branch 1');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAddUserModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      showToast('Validation Error', 'Name and valid email are required.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newUser: SystemUser = {
        id: `USR-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || '+91 9876543210',
        role,
        branch,
        status: 'Active',
        lastLogin: 'Never',
      };

      addNewUser(newUser);
      setIsSubmitting(false);

      // Reset
      setName('');
      setEmail('');
      setPhone('');
    }, 400);
  };

  return (
    <Modal
      isOpen={isAddUserModalOpen}
      onClose={() => setIsAddUserModalOpen(false)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-50 text-brand-600">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Add Team User</h3>
            <p className="text-xs text-slate-500 font-normal">Create staff login credentials and assign role permissions</p>
          </div>
        </div>
      }
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name *"
          placeholder="e.g. Ramesh Kadam"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Email Address *"
            type="email"
            placeholder="e.g. ramesh@electrohub.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Phone Number"
            type="tel"
            placeholder="e.g. +91 9876543210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              System Role *
            </label>
            <Select
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
              options={[
                { value: 'Manager', label: 'Branch Manager' },
                { value: 'Sales Executive', label: 'Sales Executive' },
                { value: 'Technician', label: 'Service Technician' },
                { value: 'Accountant', label: 'Accountant' },
                { value: 'Super Admin', label: 'Super Admin' },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Assigned Branch *
            </label>
            <Select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              options={[
                { value: 'Branch 1', label: 'Branch 1 - Mumbai Main' },
                { value: 'Branch 2', label: 'Branch 2 - Pune East' },
                { value: 'All Branches', label: 'All Branches (Enterprise)' },
              ]}
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsAddUserModalOpen(false)}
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
            Create User
          </Button>
        </div>
      </form>
    </Modal>
  );
};

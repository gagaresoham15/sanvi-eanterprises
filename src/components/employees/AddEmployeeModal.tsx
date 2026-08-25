import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import type { Employee, BranchId } from '../../types';
import { UserPlus, Check } from 'lucide-react';

export const AddEmployeeModal: React.FC = () => {
  const { isAddEmployeeModalOpen, setIsAddEmployeeModalOpen, addNewEmployee, selectedBranch } = useApp();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [role, setRole] = useState<Employee['role']>('Technician');
  const [branch, setBranch] = useState<BranchId>(selectedBranch === 'all' ? 'branch-1' : selectedBranch);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [joiningDate, setJoiningDate] = useState('01 May 2024');
  const [salary, setSalary] = useState<number>(18000);
  const [status] = useState<Employee['status']>('Active');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAddEmployeeModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      showToast('Validation Error', 'Employee Name and Phone number are required.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newEmp: Employee = {
        id: `EMP-${106 + Math.floor(Math.random() * 900)}`,
        name: name.trim(),
        role,
        branch,
        branchName: branch === 'branch-2' ? 'Branch 2 - Pune East' : 'Branch 1 - Mumbai Main',
        phone: phone.trim(),
        email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}@electrohub.com`,
        address: address.trim() || 'Pune / Mumbai, Maharashtra',
        joiningDate,
        attendance: '26/26',
        salary,
        status,
        avatarUrl: `https://images.unsplash.com/photo-${1535713875002 + Math.floor(Math.random() * 1000)}?w=150&auto=format&fit=crop&q=80`,
        assignedWorkCount: 0,
        advances: 0,
        bonuses: 0,
        deductions: 0,
      };

      addNewEmployee(newEmp);
      setIsSubmitting(false);

      // Reset
      setName('');
      setPhone('');
      setEmail('');
      setAddress('');
      setSalary(18000);
    }, 400);
  };

  return (
    <Modal
      isOpen={isAddEmployeeModalOpen}
      onClose={() => setIsAddEmployeeModalOpen(false)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-50 text-brand-600">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Add New Employee</h3>
            <p className="text-xs text-slate-500 font-normal">Register staff member, technician or accountant</p>
          </div>
        </div>
      }
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            label="Employee Full Name *"
            placeholder="e.g. Vikram Joshi"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Role / Designation *
            </label>
            <Select
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
              options={[
                { value: 'Technician', label: 'Technician' },
                { value: 'Senior Technician', label: 'Senior Technician' },
                { value: 'Sales Executive', label: 'Sales Executive' },
                { value: 'Accountant', label: 'Accountant' },
                { value: 'Store Incharge', label: 'Store Incharge' },
                { value: 'Manager', label: 'Manager' },
              ]}
            />
          </div>

          <Input
            label="Mobile Number *"
            type="tel"
            placeholder="e.g. 9876543210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="e.g. vikram@electrohub.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Branch Location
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

          <Input
            label="Monthly Salary (₹)"
            type="number"
            value={salary}
            onChange={(e) => setSalary(Number(e.target.value))}
            required
          />

          <Input
            label="Joining Date"
            value={joiningDate}
            onChange={(e) => setJoiningDate(e.target.value)}
            required
          />
        </div>

        <Input
          label="Residential Address"
          placeholder="e.g. 12, Shivaji Nagar, Pune"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsAddEmployeeModalOpen(false)}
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
            Save Employee
          </Button>
        </div>
      </form>
    </Modal>
  );
};

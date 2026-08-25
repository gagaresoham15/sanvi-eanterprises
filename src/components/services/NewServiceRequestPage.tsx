import React, { useState, useMemo } from 'react';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import type { PriorityLevel, BranchId, ServiceJob } from '../../types';
import {
  ArrowLeft,
  UserPlus,
  User,
  Wrench,
  AlertCircle,
  Plus
} from 'lucide-react';

export const NewServiceRequestPage: React.FC = () => {
  const {
    customers,
    selectedCustomer,
    technicians,
    selectedBranch,
    addNewServiceJob,
    setServicesSubView,
    setIsAddCustomerModalOpen,
  } = useApp();

  const { showToast } = useToast();

  // Customer State
  const [customerId, setCustomerId] = useState<string>(selectedCustomer?.id || customers[0]?.id || '');
  const activeCustomer = useMemo(() => {
    return customers.find((c) => c.id === customerId) || customers[0];
  }, [customerId, customers]);

  // Appliance State
  const [appliance, setAppliance] = useState<'AC' | 'Refrigerator' | 'Washing Machine' | 'LED TV'>('AC');
  const [brand, setBrand] = useState<string>('LG');
  const [model, setModel] = useState<string>('LG-Q18');
  const [purchaseDate, setPurchaseDate] = useState<string>('15 Mar 2021');
  const [applianceAge, setApplianceAge] = useState<string>('3 Years');

  // Problem & Technician State
  const [problemDescription, setProblemDescription] = useState<string>('AC is not cooling properly and making noise.');
  const [serviceDate, setServiceDate] = useState<string>('01 May 2024');
  const [priority, setPriority] = useState<PriorityLevel>('High');
  const [technicianName, setTechnicianName] = useState<string>('Rahul Jadhav');
  const [branch, setBranch] = useState<BranchId>(selectedBranch === 'all' ? 'branch-1' : selectedBranch);
  const [serviceCharge, setServiceCharge] = useState<number>(800);
  const [notes, setNotes] = useState<string>('Please check gas and filter.');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!activeCustomer) {
      showToast('Select Customer', 'Please select or add a customer.', 'warning');
      return;
    }

    if (!problemDescription.trim()) {
      showToast('Problem Description Required', 'Please enter details of the reported appliance issue.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newJobId = `SRV${10036 + Math.floor(Math.random() * 900)}`;
      const nowFormatted = new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date());

      const initialTimeline = [
        { stage: 'New Request' as const, timestamp: `${nowFormatted} 09:30 AM`, completed: true },
        { stage: 'Technician Assigned' as const, timestamp: `${nowFormatted} 10:00 AM`, completed: true, active: true },
        { stage: 'In Progress' as const, completed: false },
        { stage: 'Parts Used' as const, completed: false },
        { stage: 'Completed' as const, completed: false },
        { stage: 'Payment Received' as const, completed: false },
      ];

      const newJob: ServiceJob = {
        id: newJobId,
        date: serviceDate || nowFormatted,
        customerId: activeCustomer.id,
        customerName: activeCustomer.name,
        customerMobile: activeCustomer.mobile,
        customerAddress: activeCustomer.address,
        appliance,
        brand,
        model,
        serialNumber: `${brand.toUpperCase().slice(0, 2)}100AA${Math.floor(1000 + Math.random() * 9000)}`,
        purchaseDate,
        applianceAge,
        problemDescription: problemDescription.trim(),
        technician: technicianName,
        branch,
        branchName: branch === 'branch-2' ? 'Branch 2 - Pune East' : 'Branch 1 - Mumbai Main',
        priority,
        status: 'Assigned',
        paymentStatus: 'Pending',
        serviceCharge,
        spareParts: [],
        partsCost: 0,
        totalAmount: serviceCharge,
        paidAmount: 0,
        pendingAmount: serviceCharge,
        notes,
        timeline: initialTimeline,
      };

      addNewServiceJob(newJob);
      setIsSubmitting(false);
    }, 450);
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setServicesSubView('dashboard')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Services Dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">New Service Request</h2>
            <p className="text-xs text-slate-500">Book appliance repair, dispatch technician & log service job</p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setServicesSubView('dashboard')}
        >
          Cancel
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 1. Customer Details Card (Full Width) */}
        <Card className="p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 mb-4 border-b border-slate-100 gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div>
                <CardTitle className="text-sm sm:text-base">Customer Details</CardTitle>
                <CardDescription className="text-xs">
                  Select customer profile or register a new client
                </CardDescription>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsAddCustomerModalOpen(true)}
              leftIcon={<UserPlus className="w-3.5 h-3.5 text-brand-600" />}
              className="h-8 text-xs border-brand-200 text-brand-700 bg-blue-50/50 hover:bg-blue-50 font-semibold self-start sm:self-auto"
            >
              + Add New Customer
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select Customer *
              </label>
              <Select
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
                options={customers.map((c) => ({
                  value: c.id,
                  label: `${c.name} - ${c.mobile}`,
                }))}
              />
            </div>

            <Input
              label="Customer Name"
              value={activeCustomer?.name || ''}
              readOnly
              className="bg-slate-50 text-slate-700 font-medium"
            />

            <Input
              label="Mobile Number"
              value={activeCustomer?.mobile || ''}
              readOnly
              className="bg-slate-50 text-slate-700 font-medium"
            />

            <Input
              label="Service Address"
              value={activeCustomer?.address || ''}
              readOnly
              className="bg-slate-50 text-slate-700 font-medium"
            />
          </div>
        </Card>

        {/* 2. Appliance Details Card (Full Width) */}
        <Card className="p-4 sm:p-5">
          <div className="flex items-center gap-2.5 pb-3.5 mb-4 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center flex-shrink-0">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-sm sm:text-base">Appliance Details</CardTitle>
              <CardDescription className="text-xs">
                Category, brand, and model specifications
              </CardDescription>
            </div>
          </div>

          <div className="space-y-4">
            {/* Appliance Type Selector Pills */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Appliance Type *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { key: 'AC', label: 'Air Conditioner (AC)' },
                  { key: 'Refrigerator', label: 'Refrigerator' },
                  { key: 'Washing Machine', label: 'Washing Machine' },
                  { key: 'LED TV', label: 'LED Television' },
                ].map((type) => (
                  <button
                    key={type.key}
                    type="button"
                    onClick={() => setAppliance(type.key as any)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all text-center ${
                      appliance === type.key
                        ? 'border-brand-600 bg-blue-50 text-brand-700 shadow-2xs ring-1 ring-brand-500/20'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Brand *
                </label>
                <Select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  options={[
                    { value: 'LG', label: 'LG' },
                    { value: 'Voltas', label: 'Voltas' },
                    { value: 'Daikin', label: 'Daikin' },
                    { value: 'Samsung', label: 'Samsung' },
                    { value: 'Whirlpool', label: 'Whirlpool' },
                    { value: 'Bosch', label: 'Bosch' },
                    { value: 'IFB', label: 'IFB' },
                  ]}
                />
              </div>

              <Input
                label="Model #"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. LG-Q18"
                required
              />

              <Input
                label="Purchase Date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                placeholder="e.g. 15 Mar 2021"
              />

              <Input
                label="Appliance Age"
                value={applianceAge}
                onChange={(e) => setApplianceAge(e.target.value)}
                placeholder="e.g. 3 Years"
              />
            </div>
          </div>
        </Card>

        {/* 3. Problem & Dispatch Card (Full Width) */}
        <Card className="p-4 sm:p-5">
          <div className="flex items-center gap-2.5 pb-3.5 mb-4 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-sm sm:text-base">Problem & Dispatch</CardTitle>
              <CardDescription className="text-xs">
                Issue description, priority level, technician allocation and charges
              </CardDescription>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Problem Description *
              </label>
              <textarea
                rows={2}
                value={problemDescription}
                onChange={(e) => setProblemDescription(e.target.value)}
                placeholder="Describe the defect or symptoms in detail..."
                className="w-full text-xs p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 text-slate-800"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Service Date"
                value={serviceDate}
                onChange={(e) => setServiceDate(e.target.value)}
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Priority Level
                </label>
                <div className="flex gap-1.5 h-10 items-center">
                  {(['Low', 'Medium', 'High'] as PriorityLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setPriority(lvl)}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${
                        priority === lvl
                          ? lvl === 'High'
                            ? 'bg-rose-50 border-rose-500 text-rose-700 shadow-2xs'
                            : lvl === 'Medium'
                            ? 'bg-amber-50 border-amber-500 text-amber-700 shadow-2xs'
                            : 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-2xs'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assign Technician
                </label>
                <Select
                  value={technicianName}
                  onChange={(e) => setTechnicianName(e.target.value)}
                  options={technicians.map((t) => ({ value: t.name, label: t.name }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                label="Est. Service Charge (₹) *"
                type="number"
                value={serviceCharge}
                onChange={(e) => setServiceCharge(Number(e.target.value))}
                required
              />

              <Input
                label="Internal Notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Please check gas and filter."
              />
            </div>
          </div>
        </Card>

        {/* Action Footer Bar */}
        <div className="flex items-center justify-end gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => setServicesSubView('dashboard')}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isSubmitting}
            leftIcon={<Plus className="w-4 h-4" />}
            className="font-semibold shadow-sm px-6"
          >
            Create Service
          </Button>
        </div>
      </form>
    </div>
  );
};

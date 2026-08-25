import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { Wrench, Phone } from 'lucide-react';
import type { ServiceStatus } from '../../types';

export const ServiceModal: React.FC = () => {
  const { selectedService, setSelectedService, updateServiceStatus } = useApp();
  const [status, setStatus] = useState<ServiceStatus>(
    (selectedService?.status as ServiceStatus) || 'In Progress'
  );
  const [technician, setTechnician] = useState<string>(
    selectedService?.technician || 'Rahul Jadhav'
  );
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  React.useEffect(() => {
    if (selectedService) {
      setStatus(selectedService.status);
      setTechnician(selectedService.technician);
    }
  }, [selectedService]);

  if (!selectedService) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      updateServiceStatus(selectedService.id, status, technician);
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <Modal
      isOpen={!!selectedService}
      onClose={() => setSelectedService(null)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-50 text-brand-600">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Service Job #{selectedService.id}
            </h3>
            <p className="text-xs text-slate-500 font-normal">
              {selectedService.appliance} Repair Service
            </p>
          </div>
        </div>
      }
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Customer & Appliance Details */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-3">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs text-slate-400 font-medium">Customer</span>
              <h4 className="text-sm font-bold text-slate-800">{selectedService.customerName}</h4>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                <Phone className="w-3 h-3 text-slate-400" /> {selectedService.customerPhone}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 font-medium block">Priority</span>
              <StatusBadge status={selectedService.priority} />
            </div>
          </div>

          <div className="border-t border-slate-200 pt-2 grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-400 block">Appliance / Model</span>
              <span className="font-semibold text-slate-700">
                {selectedService.modelInfo || selectedService.appliance}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">Logged On</span>
              <span className="font-semibold text-slate-700">{selectedService.requestDate}</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-2.5 border border-slate-200 text-xs">
            <span className="font-semibold text-slate-700 block mb-0.5">Reported Issue:</span>
            <p className="text-slate-600 leading-relaxed">{selectedService.issueDescription}</p>
          </div>
        </div>

        {/* Update Status and Reassign Technician */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Select
            label="Service Status"
            value={status}
            onChange={(e) => setStatus(e.target.value as ServiceStatus)}
            options={[
              { value: 'New', label: 'New' },
              { value: 'Assigned', label: 'Assigned' },
              { value: 'In Progress', label: 'In Progress' },
              { value: 'Completed', label: 'Completed' },
              { value: 'Pending Parts', label: 'Pending Parts' },
            ]}
          />

          <Select
            label="Assigned Technician"
            value={technician}
            onChange={(e) => setTechnician(e.target.value)}
            options={[
              { value: 'Rahul Jadhav', label: 'Rahul Jadhav (AC Specialist)' },
              { value: 'Akash More', label: 'Akash More (Fridge Expert)' },
              { value: 'Sagar Patil', label: 'Sagar Patil (Senior Tech)' },
              { value: 'Vikram Shinde', label: 'Vikram Shinde (Electronics)' },
            ]}
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSelectedService(null)}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            isLoading={isSubmitting}
            leftIcon={<Wrench className="w-4 h-4" />}
          >
            Update Service Job
          </Button>
        </div>
      </form>
    </Modal>
  );
};

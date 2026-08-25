import React, { useState } from 'react';
import { Card, CardTitle, CardDescription } from '../ui/Card';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { ConfirmationDialog } from '../ui/ConfirmationDialog';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/cn';
import {
  ArrowLeft,
  CheckCircle2,
  Wrench,
  Plus,
  Printer,
  Download,
  CreditCard,
  User,
  AlertCircle
} from 'lucide-react';

export const ServiceDetailsPage: React.FC = () => {
  const {
    selectedServiceJob,
    serviceJobs,
    setServicesSubView,
    advanceServiceStage,
    recordServiceJobPayment,
    setIsAddSparePartModalOpen,
  } = useApp();

  const { showToast } = useToast();

  const job = selectedServiceJob || serviceJobs[0];

  // Confirmation Modals State
  const [isCompleteDialogOpen, setIsCompleteDialogOpen] = useState<boolean>(false);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState<boolean>(false);

  if (!job) return null;

  const handleStartService = () => {
    advanceServiceStage(job.id, 'In Progress');
  };

  const handleConfirmComplete = () => {
    advanceServiceStage(job.id, 'Completed');
    setIsCompleteDialogOpen(false);
  };

  const handleConfirmPayment = () => {
    recordServiceJobPayment(job.id, job.pendingAmount, 'UPI');
    setIsPaymentDialogOpen(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadInvoice = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += `ELECTROHUB SERVICE JOB INVOICE - ${job.id}\r\n`;
    csvContent += `Date: ${job.date}\r\n`;
    csvContent += `Customer: ${job.customerName} (${job.customerMobile})\r\n`;
    csvContent += `Appliance: ${job.appliance} - ${job.brand} (${job.model})\r\n`;
    csvContent += `Technician: ${job.technician}\r\n\r\n`;
    csvContent += 'Spare Part,Qty,Unit Price,Total\r\n';
    job.spareParts.forEach((p) => {
      csvContent += `"${p.partName}",${p.quantity},${p.unitPrice},${p.total}\r\n`;
    });
    csvContent += `\r\nLabour Service Charge,,,${job.serviceCharge}\r\n`;
    csvContent += `Total Spare Parts Cost,,,${job.partsCost}\r\n`;
    csvContent += `Grand Total Amount,,,${job.totalAmount}\r\n`;
    csvContent += `Paid Amount,,,${job.paidAmount}\r\n`;
    csvContent += `Pending Balance,,,${job.pendingAmount}\r\n`;

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Service_${job.id}_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Report Downloaded', `Service job ${job.id} receipt exported.`, 'success');
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card print:hidden">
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
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Service Details - {job.id}
              </h2>
              <StatusBadge status={job.status} />
              <StatusBadge status={job.priority} />
            </div>
            <p className="text-xs text-slate-500">Live service workflow, parts billing, and customer job summary</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrint}
            leftIcon={<Printer className="w-3.5 h-3.5" />}
          >
            Print
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadInvoice}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Download
          </Button>
        </div>
      </div>

      {/* 6-Stage Visual Interactive Timeline Workflow */}
      <Card className="p-4 sm:p-5">
        <div className="pb-3 mb-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <CardTitle className="text-sm sm:text-base">Service Lifecycle & Visual Workflow</CardTitle>
            <CardDescription className="text-xs">
              Live tracking from request booking to technician completion and payment collection
            </CardDescription>
          </div>
        </div>

        {/* Horizontal Workflow Stepper */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 sm:gap-4 relative">
          {[
            { stage: 'New Request', label: '1. New Request', date: '01 May 2024' },
            { stage: 'Technician Assigned', label: '2. Assigned', date: '01 May 2024' },
            { stage: 'In Progress', label: '3. In Progress', date: '02 May 2024' },
            { stage: 'Parts Used', label: '4. Parts Used', date: '02 May 2024' },
            { stage: 'Completed', label: '5. Completed', date: job.status === 'Completed' ? '03 May 2024' : 'Pending' },
            { stage: 'Payment Received', label: '6. Payment Received', date: job.paymentStatus === 'Paid' ? '03 May 2024' : 'Pending' },
          ].map((step, idx) => {
            const isCompleted =
              idx === 0 ||
              (idx === 1 && job.status !== 'New') ||
              (idx === 2 && (job.status === 'In Progress' || job.status === 'Parts Used' || job.status === 'Completed')) ||
              (idx === 3 && job.spareParts.length > 0) ||
              (idx === 4 && job.status === 'Completed') ||
              (idx === 5 && job.paymentStatus === 'Paid');

            const isCurrent =
              (idx === 0 && job.status === 'New') ||
              (idx === 1 && job.status === 'Assigned') ||
              (idx === 2 && job.status === 'In Progress') ||
              (idx === 4 && job.status === 'Completed' && job.paymentStatus !== 'Paid') ||
              (idx === 5 && job.paymentStatus === 'Paid');

            return (
              <div
                key={step.stage}
                className={`flex flex-col items-center p-2.5 rounded-xl border text-center transition-all ${
                  isCompleted
                    ? 'bg-emerald-50/70 border-emerald-200/80 text-emerald-800'
                    : isCurrent
                    ? 'bg-blue-50 border-brand-300 text-brand-800 ring-2 ring-brand-500/20'
                    : 'bg-slate-50 border-slate-200/80 text-slate-400'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 shadow-2xs ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : isCurrent
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>
                <span className="text-xs font-bold leading-tight">{step.label}</span>
                <span className="text-[10px] text-slate-500 mt-1">{step.date}</span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* 4 Details Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Customer Details */}
        <Card className="p-4 space-y-2 text-xs">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <User className="w-4 h-4 text-brand-600" />
            <h4 className="font-bold text-slate-800">Customer Details</h4>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Customer Name</span>
            <span className="font-bold text-slate-800 text-xs sm:text-sm">{job.customerName}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Mobile</span>
            <span className="font-semibold text-slate-700">{job.customerMobile}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Address</span>
            <span className="text-slate-600">{job.customerAddress}</span>
          </div>
        </Card>

        {/* Appliance Details */}
        <Card className="p-4 space-y-2 text-xs">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Wrench className="w-4 h-4 text-cyan-600" />
            <h4 className="font-bold text-slate-800">Appliance Details</h4>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Appliance & Brand</span>
            <span className="font-bold text-slate-800">{job.appliance} - {job.brand}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Model & Serial</span>
            <span className="font-semibold text-slate-700 font-mono text-[11px]">{job.model} • {job.serialNumber}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Purchase Date & Age</span>
            <span className="text-slate-600">{job.purchaseDate || '15 Mar 2021'} ({job.applianceAge || '3 Years'})</span>
          </div>
        </Card>

        {/* Technician Details */}
        <Card className="p-4 space-y-2 text-xs">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <h4 className="font-bold text-slate-800">Assigned Technician</h4>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Technician Name</span>
            <span className="font-bold text-slate-800 text-xs sm:text-sm">{job.technician}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Contact</span>
            <span className="font-semibold text-slate-700">{job.technicianPhone || '9876543210'}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Branch Allocation</span>
            <span className="text-slate-600">{job.branchName}</span>
          </div>
        </Card>

        {/* Problem Description */}
        <Card className="p-4 space-y-2 text-xs">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <h4 className="font-bold text-slate-800">Reported Problem</h4>
          </div>
          <p className="text-slate-700 leading-relaxed font-medium bg-slate-50 p-2.5 rounded-lg border border-slate-200/70">
            {job.problemDescription}
          </p>
          {job.notes && (
            <p className="text-[11px] text-slate-500 italic">
              Note: {job.notes}
            </p>
          )}
        </Card>
      </div>

      {/* Spare Parts Used & Financial Charges Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Spare Parts Used Table (2 cols) */}
        <Card className="lg:col-span-2 p-4 sm:p-5">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
            <div>
              <CardTitle className="text-sm sm:text-base">Spare Parts & Materials Used</CardTitle>
              <CardDescription className="text-xs">Replacement components installed during service</CardDescription>
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsAddSparePartModalOpen(true)}
              leftIcon={<Plus className="w-3.5 h-3.5 text-brand-600" />}
              className="h-7 text-xs border-brand-200 text-brand-700 hover:bg-blue-50 font-semibold"
            >
              + Add Spare Part
            </Button>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-3.5 py-2.5">Part Name</th>
                  <th className="px-3.5 py-2.5 text-center">Qty</th>
                  <th className="px-3.5 py-2.5 text-right">Price</th>
                  <th className="px-3.5 py-2.5 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {job.spareParts.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-slate-400 text-xs">
                      No spare parts used yet. Click &ldquo;+ Add Spare Part&rdquo; to attach parts.
                    </td>
                  </tr>
                ) : (
                  job.spareParts.map((part) => (
                    <tr key={part.id} className="hover:bg-slate-50/50">
                      <td className="px-3.5 py-2.5 font-bold text-slate-800">{part.partName}</td>
                      <td className="px-3.5 py-2.5 text-center font-semibold text-slate-700">{part.quantity}</td>
                      <td className="px-3.5 py-2.5 text-right font-medium text-slate-700 tabular-nums">
                        {formatCurrency(part.unitPrice)}
                      </td>
                      <td className="px-3.5 py-2.5 text-right font-bold text-slate-900 tabular-nums">
                        {formatCurrency(part.total)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end pt-3">
            <div className="bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 text-xs">
              <span className="text-slate-500 font-medium">Total Parts Cost: </span>
              <span className="font-bold text-slate-900 tabular-nums">{formatCurrency(job.partsCost)}</span>
            </div>
          </div>
        </Card>

        {/* Financial Charges & Actions Summary (1 col) */}
        <div className="space-y-4">
          <Card className="p-4 sm:p-5 space-y-3">
            <div className="pb-2.5 border-b border-slate-100">
              <CardTitle className="text-sm sm:text-base">Service Charges</CardTitle>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Labour Service Charge:</span>
                <span className="font-semibold text-slate-800 tabular-nums">{formatCurrency(job.serviceCharge)}</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Spare Parts Cost:</span>
                <span className="font-semibold text-slate-800 tabular-nums">{formatCurrency(job.partsCost)}</span>
              </div>

              <div className="border-t border-slate-200 pt-2 flex justify-between text-base font-bold text-slate-900">
                <span>Total Amount:</span>
                <span className="text-brand-600 tabular-nums">{formatCurrency(job.totalAmount)}</span>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Payment Status:</span>
                  <span
                    className={`font-bold px-2 py-0.5 rounded-full text-[10px] border ${
                      job.paymentStatus === 'Paid'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {job.paymentStatus}
                  </span>
                </div>
              </div>

              {job.paymentStatus === 'Paid' && (
                <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-100 text-xs space-y-0.5">
                  <div className="flex justify-between text-emerald-800 font-semibold">
                    <span>Payment Mode:</span>
                    <span>{job.paymentMethod || 'UPI'}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700">
                    <span>Paid Amount:</span>
                    <span className="font-bold tabular-nums">{formatCurrency(job.paidAmount || job.totalAmount)}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Service Action Buttons */}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              {job.status === 'Assigned' && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleStartService}
                  leftIcon={<Wrench className="w-3.5 h-3.5" />}
                  className="w-full"
                >
                  Start Service (In Progress)
                </Button>
              )}

              {job.status !== 'Completed' && (
                <Button
                  variant="success"
                  size="sm"
                  onClick={() => setIsCompleteDialogOpen(true)}
                  leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                  className="w-full"
                >
                  Mark Completed
                </Button>
              )}

              {job.paymentStatus !== 'Paid' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsPaymentDialogOpen(true)}
                  leftIcon={<CreditCard className="w-3.5 h-3.5 text-emerald-600" />}
                  className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-50 font-semibold"
                >
                  Record Payment (₹{job.pendingAmount.toLocaleString('en-IN')})
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Confirmation Dialogs */}
      <ConfirmationDialog
        isOpen={isCompleteDialogOpen}
        onClose={() => setIsCompleteDialogOpen(false)}
        onConfirm={handleConfirmComplete}
        title="Mark Service as Completed"
        message={`Are you sure you want to mark service job #${job.id} for ${job.customerName} as fully completed?`}
        confirmText="Confirm Completion"
        variant="primary"
      />

      <ConfirmationDialog
        isOpen={isPaymentDialogOpen}
        onClose={() => setIsPaymentDialogOpen(false)}
        onConfirm={handleConfirmPayment}
        title="Record Service Payment"
        message={`Confirm collecting full payment of ${formatCurrency(job.pendingAmount)} for service job #${job.id} via UPI / Cash?`}
        confirmText="Collect Payment"
        variant="primary"
      />
    </div>
  );
};

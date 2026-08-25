import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { Download, FileSpreadsheet, Printer } from 'lucide-react';

export const ExportReportModal: React.FC = () => {
  const { isExportModalOpen, setIsExportModalOpen, selectedBranch, dateRange, payments, services, stockItems } = useApp();
  const { showToast } = useToast();
  const [reportType, setReportType] = useState<string>('comprehensive');
  const [exportFormat, setExportFormat] = useState<string>('csv');
  const [isExporting, setIsExporting] = useState<boolean>(false);

  if (!isExportModalOpen) return null;

  const handleExport = () => {
    setIsExporting(true);

    setTimeout(() => {
      if (exportFormat === 'print') {
        window.print();
        setIsExporting(false);
        setIsExportModalOpen(false);
        return;
      }

      // Generate real downloadable CSV file
      let csvContent = 'data:text/csv;charset=utf-8,';
      if (reportType === 'payments' || reportType === 'comprehensive') {
        csvContent += '--- PENDING INVOICES & PAYMENTS ---\r\n';
        csvContent += 'Invoice Number,Customer Name,Total Amount,Paid Amount,Pending Amount,Due Date,Branch\r\n';
        payments.forEach((p) => {
          csvContent += `"${p.invoiceNumber}","${p.customerName}",${p.totalAmount},${p.paidAmount},${p.pendingAmount},"${p.dueDate}","${p.branch}"\r\n`;
        });
      }

      if (reportType === 'services' || reportType === 'comprehensive') {
        csvContent += '\r\n--- PENDING & ACTIVE SERVICES ---\r\n';
        csvContent += 'Service ID,Customer Name,Appliance,Technician,Status,Priority,Branch\r\n';
        services.forEach((s) => {
          csvContent += `"${s.id}","${s.customerName}","${s.appliance}","${s.technician}","${s.status}","${s.priority}","${s.branch}"\r\n`;
        });
      }

      if (reportType === 'stock' || reportType === 'comprehensive') {
        csvContent += '\r\n--- LOW STOCK ITEMS & INVENTORY ---\r\n';
        csvContent += 'Product Name,Branch,Current Stock,Min Stock,Status,Supplier\r\n';
        stockItems.forEach((stk) => {
          csvContent += `"${stk.productName}","${stk.branchName}",${stk.currentStock},${stk.minStock},"${stk.status}","${stk.supplier}"\r\n`;
        });
      }

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `ElectroHub_Dashboard_Export_${selectedBranch}_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setIsExporting(false);
      setIsExportModalOpen(false);
      showToast('Export Completed', 'Report file has been generated and downloaded successfully.', 'success');
    }, 600);
  };

  return (
    <Modal
      isOpen={isExportModalOpen}
      onClose={() => setIsExportModalOpen(false)}
      title={
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-brand-50 text-brand-600">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Export Business Reports</h3>
            <p className="text-xs text-slate-500 font-normal">
              Download CSV data summaries or print for offline auditing
            </p>
          </div>
        </div>
      }
      size="md"
    >
      <div className="space-y-4">
        <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">Active Branch Scope:</span>
            <span className="font-semibold text-slate-800 capitalize">{selectedBranch.replace('-', ' ')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Active Date Filter:</span>
            <span className="font-semibold text-slate-800">{dateRange}</span>
          </div>
        </div>

        <Select
          label="Select Dataset / Report Section"
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
          options={[
            { value: 'comprehensive', label: 'Comprehensive Business Summary (All Sections)' },
            { value: 'payments', label: 'Pending Payments & Invoices Table' },
            { value: 'services', label: 'Active & Pending Appliance Service Jobs' },
            { value: 'stock', label: 'Low Stock Alert & Inventory Table' },
          ]}
        />

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Export Format</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setExportFormat('csv')}
              className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-semibold transition-all ${
                exportFormat === 'csv'
                  ? 'border-brand-600 bg-blue-50/60 text-brand-700 shadow-2xs'
                  : 'border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              <span>CSV / Excel Spreadsheet</span>
            </button>

            <button
              type="button"
              onClick={() => setExportFormat('print')}
              className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-semibold transition-all ${
                exportFormat === 'print'
                  ? 'border-brand-600 bg-blue-50/60 text-brand-700 shadow-2xs'
                  : 'border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <Printer className="w-4 h-4 text-slate-600" />
              <span>Print / PDF Document</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsExportModalOpen(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            isLoading={isExporting}
            onClick={handleExport}
            leftIcon={<Download className="w-4 h-4" />}
          >
            {exportFormat === 'print' ? 'Open Print Dialog' : 'Download Report'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

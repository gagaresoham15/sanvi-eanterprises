import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/cn';
import {
  Printer,
  Download,
  CreditCard,
  ArrowLeft,
  Zap,
} from 'lucide-react';

export const InvoiceDetailsView: React.FC = () => {
  const {
    selectedInvoice,
    setSalesSubView,
    setSelectedPayment,
    payments,
    invoices,
  } = useApp();

  const { showToast } = useToast();

  const invoice = selectedInvoice || invoices[0];

  if (!invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += `ELECTROHUB TAX INVOICE - ${invoice.invoiceNumber}\r\n`;
    csvContent += `Date: ${invoice.date}\r\n`;
    csvContent += `Branch: ${invoice.branchName}\r\n`;
    csvContent += `Customer: ${invoice.customerName} (${invoice.customerMobile})\r\n`;
    csvContent += `Address: ${invoice.customerAddress}\r\n\r\n`;
    csvContent += '#,Product,HSN,Qty,Price,Discount,Total\r\n';
    invoice.items.forEach((it, idx) => {
      csvContent += `${idx + 1},"${it.productName}","${it.hsn}",${it.quantity},${it.unitPrice},${it.discount},${it.total}\r\n`;
    });
    csvContent += `\r\nSubtotal,,,,,${invoice.subtotal}\r\n`;
    csvContent += `Discount,,,,,${invoice.discount}\r\n`;
    csvContent += `Tax (18% GST),,,,,${invoice.tax}\r\n`;
    csvContent += `Grand Total,,,,,${invoice.grandTotal}\r\n`;
    csvContent += `Paid Amount,,,,,${invoice.paidAmount}\r\n`;
    csvContent += `Pending Amount,,,,,${invoice.pendingAmount}\r\n`;

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Invoice_${invoice.invoiceNumber}_Receipt.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Invoice Downloaded', `Invoice ${invoice.invoiceNumber} file exported.`, 'success');
  };

  const handleRecordPayment = () => {
    const existing = payments.find((p) => p.invoiceNumber === invoice.invoiceNumber);
    if (existing) {
      setSelectedPayment(existing);
    } else {
      setSelectedPayment({
        id: `pay-${invoice.id}`,
        customerName: invoice.customerName,
        customerPhone: invoice.customerMobile,
        invoiceNumber: invoice.invoiceNumber,
        totalAmount: invoice.grandTotal,
        paidAmount: invoice.paidAmount,
        pendingAmount: invoice.pendingAmount,
        dueDate: invoice.date,
        status: invoice.paymentStatus === 'Paid' ? 'Partially Paid' : 'Pending',
        branch: invoice.branch,
      });
    }
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Action Header Bar (Hidden on print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/90 shadow-card print:hidden">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSalesSubView('list')}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Back to Sales List"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Invoice / {invoice.invoiceNumber}
              </h2>
              <StatusBadge status={invoice.paymentStatus} />
            </div>
            <p className="text-xs text-slate-500">Official GST Tax Invoice & Customer Ledger</p>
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
            onClick={handleDownload}
            leftIcon={<Download className="w-3.5 h-3.5" />}
          >
            Download
          </Button>

          {invoice.pendingAmount > 0 && (
            <Button
              variant="success"
              size="sm"
              onClick={handleRecordPayment}
              leftIcon={<CreditCard className="w-3.5 h-3.5" />}
            >
              Record Payment
            </Button>
          )}
        </div>
      </div>

      {/* Printable Invoice Sheet */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-8 space-y-6 print:border-none print:shadow-none print:p-0">
        {/* Invoice Top Header */}
        <div className="flex flex-col sm:flex-row justify-between pb-6 border-b border-slate-200 gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md flex-shrink-0">
              <Zap className="w-6 h-6 fill-white text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-tight">ElectroHub</h1>
              <p className="text-xs font-semibold text-brand-600">Electronics Shop & Service</p>
              <p className="text-xs text-slate-500 mt-1">123, Pune Main Hub, Pune - 411001, Maharashtra</p>
              <p className="text-[11px] text-slate-400">Phone: +91 98765 43210 • GSTIN: 27AABCC1234F1ZS</p>
            </div>
          </div>

          <div className="text-left sm:text-right space-y-1">
            <div className="inline-block bg-blue-50/80 px-3 py-1 rounded-lg border border-blue-100 text-xs font-bold text-brand-700">
              TAX INVOICE
            </div>
            <p className="text-xs font-bold text-slate-800 mt-1">
              Invoice No: <span className="text-brand-600 font-mono">{invoice.invoiceNumber}</span>
            </p>
            <p className="text-xs text-slate-500">Date: {invoice.date}</p>
            <p className="text-xs text-slate-500">Branch: {invoice.branchName}</p>
          </div>
        </div>

        {/* Bill To Customer Box */}
        <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Bill To Customer
            </span>
            <h4 className="text-sm font-bold text-slate-800">{invoice.customerName}</h4>
            <p className="text-xs text-slate-600 mt-0.5">{invoice.customerAddress}</p>
            <p className="text-xs text-slate-500 mt-0.5">Mobile: {invoice.customerMobile}</p>
          </div>

          <div className="sm:text-right flex flex-col justify-end">
            <div className="text-xs text-slate-500">
              <span>Payment Mode: </span>
              <span className="font-bold text-slate-800">{invoice.paymentMethod}</span>
            </div>
            <div className="text-xs text-slate-500 mt-1">
              <span>Status: </span>
              <span className={`font-bold ${invoice.pendingAmount === 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                {invoice.paymentStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Products Table */}
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                <th className="px-3.5 py-2.5 w-10 text-center">#</th>
                <th className="px-3.5 py-2.5">Product</th>
                <th className="px-3.5 py-2.5">HSN</th>
                <th className="px-3.5 py-2.5 text-center">Qty</th>
                <th className="px-3.5 py-2.5 text-right">Price</th>
                <th className="px-3.5 py-2.5 text-right">Discount</th>
                <th className="px-3.5 py-2.5 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {invoice.items.map((item, index) => (
                <tr key={item.id} className="hover:bg-slate-50/40">
                  <td className="px-3.5 py-2.5 text-center font-medium text-slate-400">{index + 1}</td>
                  <td className="px-3.5 py-2.5">
                    <span className="font-bold text-slate-800 block">{item.productName}</span>
                    <span className="text-[11px] text-slate-400">{item.brand} • {item.model}</span>
                  </td>
                  <td className="px-3.5 py-2.5 font-mono text-[11px] text-slate-500">{item.hsn}</td>
                  <td className="px-3.5 py-2.5 text-center font-semibold text-slate-800">{item.quantity}</td>
                  <td className="px-3.5 py-2.5 text-right font-medium text-slate-700 tabular-nums">
                    {formatCurrency(item.unitPrice)}
                  </td>
                  <td className="px-3.5 py-2.5 text-right font-medium text-emerald-600 tabular-nums">
                    {item.discount > 0 ? `-${formatCurrency(item.discount)}` : '₹0'}
                  </td>
                  <td className="px-3.5 py-2.5 text-right font-bold text-slate-900 tabular-nums">
                    {formatCurrency(item.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Invoice Footer Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          {/* Notes & Words */}
          <div className="space-y-3">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 text-xs">
              <span className="font-semibold text-slate-700 block mb-0.5">Amount in Words:</span>
              <p className="text-slate-600 italic">
                Rupees Thirty-Four Thousand Eight Hundred Only
              </p>
            </div>
            {invoice.notes && (
              <p className="text-xs text-slate-500 italic">
                Note: {invoice.notes}
              </p>
            )}
            <div className="text-[11px] text-slate-400 space-y-0.5 pt-2">
              <p>• Goods once sold are covered under respective manufacturer brand warranties.</p>
              <p>• For emergency AC & refrigerator repair visits, call 24x7 helpline: +91 98765 43210.</p>
            </div>
          </div>

          {/* Financial Calculation Summary */}
          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal:</span>
              <span className="font-semibold text-slate-800 tabular-nums">{formatCurrency(invoice.subtotal)}</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Discount:</span>
              <span className="font-semibold text-emerald-600 tabular-nums">-{formatCurrency(invoice.discount)}</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Tax (18% GST):</span>
              <span className="font-semibold text-slate-800 tabular-nums">{formatCurrency(invoice.tax)}</span>
            </div>

            <div className="border-t border-slate-200 pt-2 flex justify-between text-sm font-bold text-slate-900">
              <span>Grand Total:</span>
              <span className="text-brand-600 text-base tabular-nums">{formatCurrency(invoice.grandTotal)}</span>
            </div>

            <div className="flex justify-between text-slate-600 pt-1">
              <span>Amount Paid:</span>
              <span className="font-semibold text-emerald-600 tabular-nums">{formatCurrency(invoice.paidAmount)}</span>
            </div>

            <div className="bg-rose-50 p-2 rounded-lg border border-rose-100 flex justify-between font-bold text-rose-700 text-xs sm:text-sm">
              <span>Pending Balance:</span>
              <span className="tabular-nums">{formatCurrency(invoice.pendingAmount)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

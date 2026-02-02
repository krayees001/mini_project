import { useRef } from 'react';
import { Printer } from 'lucide-react';

interface InvoiceItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface InvoicePrintProps {
  invoiceNo: string;
  date: string;
  schoolName: string;
  address: string;
  items: InvoiceItem[];
  onClose: () => void;
}

export function InvoicePrint({ invoiceNo, date, schoolName, address, items, onClose }: InvoicePrintProps) {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="print-modal fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-auto">
      <div className="print-container bg-[rgb(255,255,255)] rounded-lg w-full max-w-4xl max-h-[90vh] overflow-auto">
        {/* Print Buttons */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between no-print">
          <h2 className="text-xl">Invoice Preview</h2>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Close
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
          </div>
        </div>

        {/* Invoice Content */}
        <div ref={printRef} className="invoice-wrapper p-8">
          <div className="invoice-content border-2 border-blue-900 min-h-[11in] p-6 bg-white" style={{ width: '8.5in' }}>
            {/* Header */}
            <div className="border-b-2 border-blue-900 pb-2 mb-4 grid grid-cols-3 gap-4">
              {/* Left - Company Details */}
              <div className="col-span-2">
                <div className="flex items-start gap-2">
                  <div className="flex-shrink-0">
                    <svg width="40" height="40" viewBox="0 0 40 40" className="text-red-600">
                      <path fill="currentColor" d="M20 2 L25 15 L38 15 L27 23 L32 36 L20 28 L8 36 L13 23 L2 15 L15 15 Z" />
                    </svg>
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-[rgb(244,2,2)] font-[Anek_Odia]">STAR SCIENTIFIC SUPPLIERS</h1>
                    <p className="text-xs leading-tight mt-1">
                      #1-93 Ramachandrapuram, Hanuman Junction, Chinatada Road & Vijayau,<br />
                      Andhra Pradesh - 521 105, Mob: +91 9000542542
                    </p>
                  </div>
                </div>
              </div>

              {/* Right - Quotation & Cell */}
              <div className="text-right">
                <div className="border-2 border-blue-900 px-2 py-1 mb-2">
                  <p className="font-bold text-sm">QUOTATION</p>
                </div>
                <div className="border-2 border-blue-900 px-2 py-1">
                  <p className="text-xs">CELL: 8008405807</p>
                </div>
              </div>
            </div>

            {/* To Section and Invoice Details */}
            <div className="border-b-2 border-blue-900 pb-2 mb-2 flex justify-between items-start">
              <div>
                <p className="text-sm">To,</p>
                <p className="text-sm font-semibold">{schoolName || 'The Principal'}</p>
                {address && <p className="text-xs mt-1">{address}</p>}
              </div>
              <div className="text-right">
                <p className="text-sm">
                  <span className="font-semibold">No.</span> {invoiceNo}
                </p>
                <p className="text-sm mt-1">
                  <span className="font-semibold">Date:</span> {new Date(date).toLocaleDateString('en-GB')}
                </p>
              </div>
            </div>

            {/* Items Table */}
            <div className="border-l-2 border-r-2 border-blue-900 min-h-[600px]">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-blue-900">
                    <th className="text-left text-xs px-2 py-1 border-r-2 border-blue-900 w-12">S.No</th>
                    <th className="text-left text-xs px-2 py-1 border-r-2 border-blue-900">Particulars</th>
                    <th className="text-center text-xs px-2 py-1 border-r-2 border-blue-900 w-16">Qty</th>
                    <th className="text-right text-xs px-2 py-1 border-r-2 border-blue-900 w-24">Rate/Pack</th>
                    <th className="text-right text-xs px-2 py-1 w-24">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, index) => (
                    <tr key={item.id}>
                      <td className="text-xs px-2 py-1 border-r-2 border-blue-900 align-top">{index + 1}</td>
                      <td className="text-xs px-2 py-1 border-r-2 border-blue-900 align-top">{item.name}</td>
                      <td className="text-xs px-2 py-1 border-r-2 border-blue-900 text-center align-top">{item.quantity}</td>
                      <td className="text-xs px-2 py-1 border-r-2 border-blue-900 text-right align-top">{item.price.toFixed(2)}</td>
                      <td className="text-xs px-2 py-1 text-right align-top">{item.total.toFixed(2)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={5} className="px-2 py-2">
                      <div className="mt-4">
                        <p className="text-xs font-semibold">Terms :</p>
                        <p className="text-xs mt-1">Packing and forwarding charges extra.</p>
                        <p className="text-xs">GST extra.</p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Footer - Signature */}
            <div className="border-t-2 border-l-2 border-r-2 border-b-2 border-blue-900 py-16 px-4 relative">
              <div className="text-right">
                <p className="text-sm font-semibold text-blue-900">For STAR SCIENTIFIC SUPPLIERS</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          /* Hide everything except invoice content */
          body * {
            visibility: hidden;
          }
          
          .invoice-content,
          .invoice-content * {
            visibility: visible;
          }
          
          .invoice-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          
          .no-print {
            display: none !important;
          }
          
          .print-modal {
            position: static !important;
            background: white !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          
          .print-container {
            max-width: 100% !important;
            max-height: none !important;
            overflow: visible !important;
            border-radius: 0 !important;
          }
          
          .invoice-wrapper {
            padding: 0 !important;
          }
          
          body {
            margin: 0;
            padding: 0;
          }
          
          @page {
            margin: 0.5in;
            size: A4;
          }
        }
      `}</style>
    </div>
  );
}
import { useState, useRef, useEffect } from 'react';
import { Plus, Trash2, Printer, Package, ArrowRight, Search, Check } from 'lucide-react';
import { InvoicePrint } from './InvoicePrint';
import { BillRecord, Item } from './Dashboard';

interface InvoiceItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface Invoice {
  schoolName: string;
  address: string;
  date: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
}

interface BillingModuleProps {
  items: Item[];
  onSaveBill: (bill: BillRecord) => void;
}

export function BillingModule({ items, onSaveBill }: BillingModuleProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const [invoice, setInvoice] = useState<Invoice>({
    schoolName: '',
    address: '',
    date: new Date().toISOString().split('T')[0],
    items: [],
    subtotal: 0,
    tax: 0,
    total: 0,
  });

  const [currentItem, setCurrentItem] = useState({
    name: '',
    quantity: '',
    price: '',
  });

  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState('INV-' + Date.now().toString().slice(-6));
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleItemSelect = (item: Item) => {
    setCurrentItem({
      name: item.name,
      quantity: '1',
      price: item.price.toString(),
    });
    setSearchTerm(item.name);
    setShowDropdown(false);
  };

  const handleAddItem = () => {
    if (currentItem.name && currentItem.quantity && currentItem.price) {
      const quantity = parseInt(currentItem.quantity);
      const price = parseFloat(currentItem.price);
      const itemTotal = quantity * price;

      const newItem: InvoiceItem = {
        id: Date.now().toString(),
        name: currentItem.name,
        quantity,
        price,
        total: itemTotal,
      };

      const updatedItems = [...invoice.items, newItem];
      const subtotal = updatedItems.reduce((sum, item) => sum + item.total, 0);
      const tax = subtotal * 0.18; // 18% GST
      const total = subtotal + tax;

      setInvoice({
        ...invoice,
        items: updatedItems,
        subtotal,
        tax,
        total,
      });

      setCurrentItem({ name: '', quantity: '', price: '' });
      setSearchTerm('');
    }
  };

  const handleRemoveItem = (id: string) => {
    const updatedItems = invoice.items.filter((item) => item.id !== id);
    const subtotal = updatedItems.reduce((sum, item) => sum + item.total, 0);
    const tax = subtotal * 0.18;
    const total = subtotal + tax;

    setInvoice({
      ...invoice,
      items: updatedItems,
      subtotal,
      tax,
      total,
    });
  };

  const handlePrint = () => {
    if (invoice.items.length > 0 && invoice.schoolName) {
      setShowPrintPreview(true);
    }
  };

  const handleReset = () => {
    setInvoice({
      schoolName: '',
      address: '',
      date: new Date().toISOString().split('T')[0],
      items: [],
      subtotal: 0,
      tax: 0,
      total: 0,
    });
    setCurrentItem({ name: '', quantity: '', price: '' });
    setInvoiceNumber('INV-' + Date.now().toString().slice(-6));
    setSearchTerm('');
  };

  const handleSaveBill = () => {
    if (invoice.items.length > 0 && invoice.schoolName) {
      const billRecord: BillRecord = {
        id: Date.now().toString(),
        invoiceNo: invoiceNumber,
        date: invoice.date,
        schoolName: invoice.schoolName,
        address: invoice.address,
        items: invoice.items.length,
        amount: invoice.total,
        status: 'pending',
      };
      onSaveBill(billRecord);
      
      // Show success message
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 3000);
      
      // Reset form after a brief delay
      setTimeout(() => handleReset(), 500);
    }
  };

  return (
    <div>
      {/* Success Message */}
      {showSuccessMessage && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in">
          <div className="bg-white rounded-full p-1">
            <Check className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="font-semibold">Bill Saved Successfully!</p>
            <p className="text-sm text-green-100">Invoice {invoiceNumber} has been added to Reports</p>
          </div>
        </div>
      )}
      
      <div className="mb-6">
        <h1 className="text-3xl mb-2">Billing Module</h1>
        <p className="text-gray-600">Generate invoices with item details, quantity, and price</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Invoice Form */}
        <div className="space-y-6">
          {/* School Details */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl mb-4">School Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2 text-gray-700">School Name *</label>
                <input
                  type="text"
                  value={invoice.schoolName}
                  onChange={(e) => setInvoice({ ...invoice, schoolName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter school name"
                />
              </div>
              <div>
                <label className="block text-sm mb-2 text-gray-700">Address</label>
                <textarea
                  value={invoice.address}
                  onChange={(e) => setInvoice({ ...invoice, address: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  rows={3}
                  placeholder="Enter school address"
                />
              </div>
              <div>
                <label className="block text-sm mb-2 text-gray-700">Date</label>
                <input
                  type="date"
                  value={invoice.date}
                  onChange={(e) => setInvoice({ ...invoice, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Add Items */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl mb-4">Add Items</h2>
            
            {items.length === 0 ? (
              <div className="text-center py-8 px-4 border-2 border-dashed border-gray-300 rounded-lg">
                <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600 mb-2">No items in inventory</p>
                <p className="text-sm text-gray-500 mb-4">
                  Add items in Item Management first to create invoices
                </p>
                <div className="flex items-center justify-center gap-2 text-indigo-600">
                  <span className="text-sm">Go to Item Management</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative" ref={dropdownRef}>
                  <label className="block text-sm mb-2 text-gray-700">Item Name</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setShowDropdown(true);
                      }}
                      onFocus={() => setShowDropdown(true)}
                      placeholder="Search items by name or category..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  
                  {/* Dropdown List */}
                  {showDropdown && filteredItems.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
                      {filteredItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleItemSelect(item)}
                          className="w-full text-left px-4 py-3 hover:bg-indigo-50 border-b border-gray-100 last:border-b-0 transition-colors"
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="font-medium">{item.name}</p>
                              <p className="text-sm text-gray-500">{item.category}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-indigo-600">₹{item.price}</p>
                              <p className="text-xs text-gray-500">Stock: {item.stock}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                  
                  {/* No Results */}
                  {showDropdown && searchTerm && filteredItems.length === 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg p-4 text-center text-gray-500">
                      <Package className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                      <p>No items found matching "{searchTerm}"</p>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">Quantity</label>
                    <input
                      type="number"
                      value={currentItem.quantity}
                      onChange={(e) => setCurrentItem({ ...currentItem, quantity: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">Price (₹)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={currentItem.price}
                      onChange={(e) => setCurrentItem({ ...currentItem, price: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="0.00"
                    />
                  </div>
                </div>
                <button
                  onClick={handleAddItem}
                  className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add to Invoice
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Invoice Preview */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl">Invoice Preview</h2>
            <div className="flex gap-2">
              <button
                onClick={handleReset}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Reset
              </button>
              <button
                onClick={handlePrint}
                disabled={invoice.items.length === 0}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                Print
              </button>
              <button
                onClick={handleSaveBill}
                disabled={invoice.items.length === 0}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Save Bill
              </button>
            </div>
          </div>

          <div className="border border-gray-300 rounded-lg p-6 min-h-96">
            {/* Header */}
            <div className="text-center mb-6 pb-4 border-b border-gray-200">
              <h3 className="text-2xl mb-2">INVOICE</h3>
              <p className="text-sm text-gray-600">Billing Application</p>
              <p className="text-sm text-gray-600">School Materials & Chemicals</p>
            </div>

            {/* School Info */}
            {invoice.schoolName && (
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-1">Bill To:</p>
                <p className="mb-1">{invoice.schoolName}</p>
                {invoice.address && (
                  <p className="text-sm text-gray-600">{invoice.address}</p>
                )}
                <p className="text-sm text-gray-600 mt-2">Date: {invoice.date}</p>
              </div>
            )}

            {/* Items Table */}
            {invoice.items.length > 0 ? (
              <div>
                <table className="w-full mb-6">
                  <thead className="border-b border-gray-300">
                    <tr>
                      <th className="text-left py-2 text-sm text-gray-600">Item</th>
                      <th className="text-right py-2 text-sm text-gray-600">Qty</th>
                      <th className="text-right py-2 text-sm text-gray-600">Price</th>
                      <th className="text-right py-2 text-sm text-gray-600">Total</th>
                      <th className="w-10"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoice.items.map((item) => (
                      <tr key={item.id} className="border-b border-gray-200">
                        <td className="py-3">{item.name}</td>
                        <td className="text-right py-3">{item.quantity}</td>
                        <td className="text-right py-3">₹{item.price.toFixed(2)}</td>
                        <td className="text-right py-3">₹{item.total.toFixed(2)}</td>
                        <td className="text-right py-3">
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal:</span>
                    <span>₹{invoice.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax (18% GST):</span>
                    <span>₹{invoice.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-300">
                    <span>Total:</span>
                    <span>₹{invoice.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-400 py-12">
                <p>No items added yet</p>
                <p className="text-sm mt-2">Add items to generate invoice</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Print Preview Modal */}
      {showPrintPreview && (
        <InvoicePrint
          invoiceNo={invoiceNumber}
          date={invoice.date}
          schoolName={invoice.schoolName}
          address={invoice.address}
          items={invoice.items}
          onClose={() => setShowPrintPreview(false)}
        />
      )}
    </div>
  );
}
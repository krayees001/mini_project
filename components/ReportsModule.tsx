import { useState } from 'react';
import { Search, Calendar, FileText, Download, Eye } from 'lucide-react';

interface BillRecord {
  id: string;
  invoiceNo: string;
  schoolName: string;
  date: string;
  amount: number;
  items: number;
  status: 'paid' | 'pending' | 'overdue';
}

interface ReportsModuleProps {
  bills: BillRecord[];
  onUpdateBillStatus: (billId: string, newStatus: 'paid' | 'pending' | 'overdue') => void;
}

export function ReportsModule({ bills, onUpdateBillStatus }: ReportsModuleProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedBill, setSelectedBill] = useState<BillRecord | null>(null);

  const handleStatusChange = (billId: string, newStatus: 'paid' | 'pending' | 'overdue') => {
    onUpdateBillStatus(billId, newStatus);
  };

  const filteredBills = bills.filter((bill) => {
    const matchesSearch =
      bill.schoolName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || bill.status === filterStatus;
    const matchesDateFrom = !dateFrom || bill.date >= dateFrom;
    const matchesDateTo = !dateTo || bill.date <= dateTo;

    return matchesSearch && matchesStatus && matchesDateFrom && matchesDateTo;
  });

  const totalRevenue = filteredBills.reduce((sum, bill) => sum + bill.amount, 0);
  const paidBills = filteredBills.filter((b) => b.status === 'paid').length;
  const pendingBills = filteredBills.filter((b) => b.status === 'pending').length;
  const overdueBills = filteredBills.filter((b) => b.status === 'overdue').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl mb-2">Reports & History</h1>
        <p className="text-gray-600">View previous bills and track supply history</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
          <p className="text-2xl">₹{totalRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600 mb-1">Paid Bills</p>
          <p className="text-2xl text-green-600">{paidBills}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600 mb-1">Pending Bills</p>
          <p className="text-2xl text-yellow-600">{pendingBills}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600 mb-1">Overdue Bills</p>
          <p className="text-2xl text-red-600">{overdueBills}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-xl mb-4">Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm mb-2 text-gray-700">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by school or invoice..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-700">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-700">Date From</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-700">Date To</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bills Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl">Bill Records</h2>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
        {filteredBills.length > 0 ? (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm text-gray-600">Invoice No.</th>
                <th className="px-6 py-3 text-left text-sm text-gray-600">School Name</th>
                <th className="px-6 py-3 text-left text-sm text-gray-600">Date</th>
                <th className="px-6 py-3 text-left text-sm text-gray-600">Items</th>
                <th className="px-6 py-3 text-left text-sm text-gray-600">Amount</th>
                <th className="px-6 py-3 text-left text-sm text-gray-600">Status</th>
                <th className="px-6 py-3 text-left text-sm text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredBills.map((bill) => (
                <tr key={bill.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      {bill.invoiceNo}
                    </div>
                  </td>
                  <td className="px-6 py-4">{bill.schoolName}</td>
                  <td className="px-6 py-4">{new Date(bill.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4">{bill.items}</td>
                  <td className="px-6 py-4">₹{bill.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <select
                      value={bill.status}
                      onChange={(e) => handleStatusChange(bill.id, e.target.value as 'paid' | 'pending' | 'overdue')}
                      className={`px-3 py-1 rounded text-sm border-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 ${getStatusColor(bill.status)}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="overdue">Overdue</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelectedBill(bill)}
                      className="p-2 text-indigo-600 hover:bg-indigo-50 rounded"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-16 px-4">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl mb-2 text-gray-600">No Bills Found</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm || filterStatus !== 'all' || dateFrom || dateTo
                ? 'No bills match your filters. Try adjusting your search criteria.'
                : 'Bills will appear here once you create invoices from the Billing module.'}
            </p>
          </div>
        )}
      </div>

      {/* View Bill Modal */}
      {selectedBill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
            <h2 className="text-2xl mb-6">Bill Details</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Invoice Number</p>
                  <p className="text-lg">{selectedBill.invoiceNo}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="text-lg">{new Date(selectedBill.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">School Name</p>
                  <p className="text-lg">{selectedBill.schoolName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <span className={`inline-block px-3 py-1 rounded text-sm ${getStatusColor(selectedBill.status)}`}>
                    {selectedBill.status.charAt(0).toUpperCase() + selectedBill.status.slice(1)}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Number of Items</p>
                  <p className="text-lg">{selectedBill.items}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="text-lg">₹{selectedBill.amount.toLocaleString()}</p>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setSelectedBill(null)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Close
              </button>
              <button className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
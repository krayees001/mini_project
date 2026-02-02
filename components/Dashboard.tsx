import { useState, useEffect } from 'react';
import { Package, FileText, BarChart3, LogOut, Menu, X } from 'lucide-react';
import { ItemManagement } from './ItemManagement';
import { BillingModule } from './BillingModule';
import { ReportsModule } from './ReportsModule';
import { DashboardHome } from './DashboardHome';
import { AIAssistant } from './AIAssistant';
import { getData, setData } from '../utils/dataService';

interface DashboardProps {
  onLogout: () => void;
}

type ActiveTab = 'home' | 'items' | 'billing' | 'reports';

export interface BillRecord {
  id: string;
  invoiceNo: string;
  schoolName: string;
  address: string;
  date: string;
  amount: number;
  items: number;
  status: 'paid' | 'pending' | 'overdue';
}

export interface Item {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  unit: string;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [bills, setBills] = useState<BillRecord[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from Supabase on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      
      // Load items
      const itemsData = await getData<Item[]>('items');
      if (itemsData) {
        setItems(itemsData);
      }

      // Load bills
      const billsData = await getData<BillRecord[]>('bills');
      if (billsData) {
        setBills(billsData);
      }
    } catch (error) {
      console.error('Error loading data from Supabase:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const menuItems = [
    { id: 'home' as ActiveTab, label: 'Dashboard', icon: BarChart3 },
    { id: 'items' as ActiveTab, label: 'Item Management', icon: Package },
    { id: 'billing' as ActiveTab, label: 'Billing', icon: FileText },
    { id: 'reports' as ActiveTab, label: 'Reports', icon: BarChart3 },
  ];

  // Get context for AI assistant based on active tab
  const getAIContext = () => {
    switch (activeTab) {
      case 'items':
        return 'User is on Item Management page - managing school materials and chemicals inventory';
      case 'billing':
        return 'User is on Billing page - creating invoices for schools';
      case 'reports':
        return 'User is on Reports page - viewing bill history and analytics';
      default:
        return 'User is on Dashboard home page';
    }
  };

  const handleAddBill = async (bill: BillRecord) => {
    const updatedBills = [bill, ...bills];
    setBills(updatedBills);
    
    // Save to Supabase
    try {
      await setData('bills', updatedBills);
    } catch (error) {
      console.error('Error saving bill to Supabase:', error);
    }
  };

  const handleUpdateItems = async (updatedItems: Item[]) => {
    setItems(updatedItems);
    
    // Save to Supabase
    try {
      await setData('items', updatedItems);
    } catch (error) {
      console.error('Error saving items to Supabase:', error);
    }
  };

  const handleUpdateBillStatus = async (billId: string, newStatus: 'paid' | 'pending' | 'overdue') => {
    const updatedBills = bills.map(bill =>
      bill.id === billId ? { ...bill, status: newStatus } : bill
    );
    setBills(updatedBills);
    
    // Save to Supabase
    try {
      await setData('bills', updatedBills);
    } catch (error) {
      console.error('Error updating bill status in Supabase:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`bg-indigo-900 text-white transition-all duration-300 ${
          isSidebarOpen ? 'w-64' : 'w-0 md:w-20'
        }`}
      >
        <div className="p-4">
          <div className="flex items-center justify-between mb-8">
            {isSidebarOpen && <h2 className="text-xl font-bold">STAR SCIENTIFIC SUPPLIERS</h2>}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-indigo-800 rounded-lg"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? 'bg-indigo-700'
                      : 'hover:bg-indigo-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {isSidebarOpen && <span>{item.label}</span>}
                </button>
              );
            })}
          </nav>

          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-800 transition-colors mt-8"
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {isLoading ? (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading your data...</p>
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'home' && <DashboardHome billsCount={bills.length} />}
              {activeTab === 'items' && <ItemManagement items={items} onUpdateItems={handleUpdateItems} />}
              {activeTab === 'billing' && <BillingModule items={items} onSaveBill={handleAddBill} />}
              {activeTab === 'reports' && <ReportsModule bills={bills} onUpdateBillStatus={handleUpdateBillStatus} />}
            </>
          )}
        </div>
      </main>

      {/* AI Assistant */}
      <AIAssistant context={getAIContext()} />
    </div>
  );
}
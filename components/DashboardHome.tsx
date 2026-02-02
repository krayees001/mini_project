import { Package, FileText, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';

interface DashboardHomeProps {
  billsCount: number;
}

export function DashboardHome({ billsCount }: DashboardHomeProps) {
  const stats = [
    {
      label: 'Total Items',
      value: '0',
      icon: Package,
      color: 'bg-blue-500',
      change: 'Add your first item',
    },
    {
      label: 'Bills Generated',
      value: billsCount.toString(),
      icon: FileText,
      color: 'bg-green-500',
      change: billsCount > 0 ? `${billsCount} invoice${billsCount > 1 ? 's' : ''} created` : 'Create your first invoice',
    },
    {
      label: 'Revenue',
      value: '₹0',
      icon: DollarSign,
      color: 'bg-purple-500',
      change: 'Revenue will appear here',
    },
    {
      label: 'Active Schools',
      value: '0',
      icon: TrendingUp,
      color: 'bg-orange-500',
      change: 'Schools will be tracked',
    },
  ];

  const recentActivity: Array<{ id: number; action: string; school: string; amount: string; time: string }> = [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome to the Billing Application</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-2xl mb-1">{stat.value}</h3>
              <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
              <p className="text-green-600 text-xs">{stat.change}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl">Recent Activity</h2>
        </div>
        {recentActivity.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="mb-1">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.school}</p>
                  </div>
                  <div className="text-right">
                    {activity.amount !== '-' && (
                      <p className="mb-1">{activity.amount}</p>
                    )}
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4">
            <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl mb-2 text-gray-600">No Activity Yet</h3>
            <p className="text-gray-500 mb-6">
              Start using the application to see your recent activity here.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="#"
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Add Items
              </a>
              <a
                href="#"
                className="px-6 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
              >
                Create Invoice
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
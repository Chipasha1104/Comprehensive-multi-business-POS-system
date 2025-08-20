import React from 'react';
import { TrendingUp, Package, ShoppingCart, Users, AlertTriangle, Clock } from 'lucide-react';
import Header from './Header';
import { useAuth } from '../contexts/AuthContext';
import { useBusiness } from '../contexts/BusinessContext';
import { useSales } from '../contexts/SalesContext';
import { useInventory } from '../contexts/InventoryContext';

const ManagerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { getBusinessById } = useBusiness();
  const { getSalesByBusiness, getTodaysSales, getSalesTotal } = useSales();
  const { getProductsByBusiness, getLowStockProducts } = useInventory();
  
  const business = getBusinessById(user?.businessId || '');
  const todaysSales = getTodaysSales(user?.businessId || '');
  const products = getProductsByBusiness(user?.businessId || '');
  const lowStockProducts = getLowStockProducts(user?.businessId || '');
  
  const todaysRevenue = todaysSales.reduce((sum, sale) => sum + sale.total, 0);
  const weeklyRevenue = getSalesTotal(user?.businessId || '', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString());

  const stats = [
    {
      title: "Today's Sales",
      value: `${business?.currency} ${todaysRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-green-500'
    },
    {
      title: 'Transactions Today',
      value: todaysSales.length,
      icon: ShoppingCart,
      color: 'bg-blue-500'
    },
    {
      title: 'Products in Stock',
      value: products.length,
      icon: Package,
      color: 'bg-purple-500'
    },
    {
      title: 'Low Stock Items',
      value: lowStockProducts.length,
      icon: AlertTriangle,
      color: 'bg-red-500'
    }
  ];

  const recentSales = todaysSales.slice(0, 8);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        title="Manager Dashboard" 
        subtitle={`${business?.name} - Real-time monitoring`} 
      />
      
      <div className="p-4 md:p-6">
        {/* Mobile-optimized Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <div className="flex flex-col items-center text-center">
                <div className={`p-3 rounded-lg ${stat.color} mb-3`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <p className="text-xs font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className="text-lg font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Real-time Sales Feed */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Live Sales Feed</h3>
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-500">Live</span>
              </div>
            </div>
            
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {recentSales.map((sale, index) => (
                <div key={sale.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <ShoppingCart className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">#{sale.receiptNumber}</p>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(sale.createdAt).toLocaleTimeString()}</span>
                        <span>•</span>
                        <span>{sale.items.length} items</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-semibold text-gray-900">
                      {business?.currency} {sale.total.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">{sale.paymentMethod}</p>
                  </div>
                </div>
              ))}
              {recentSales.length === 0 && (
                <div className="text-center py-8">
                  <ShoppingCart className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No sales yet today</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Overview */}
          <div className="space-y-6">
            {/* Low Stock Alerts */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                Stock Alerts
              </h3>
              <div className="space-y-3">
                {lowStockProducts.slice(0, 4).map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-2 bg-red-50 rounded border border-red-200">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                      <p className="text-xs text-gray-500">{product.sku}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="text-xs font-medium text-red-800 bg-red-100 px-2 py-1 rounded">
                        {product.stock} left
                      </span>
                    </div>
                  </div>
                ))}
                {lowStockProducts.length === 0 && (
                  <p className="text-green-600 text-sm text-center py-2">All items well stocked</p>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">This Week</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {business?.currency} {weeklyRevenue.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Avg. Transaction</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {business?.currency} {todaysSales.length > 0 ? (todaysRevenue / todaysSales.length).toLocaleString() : '0'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Active Products</span>
                  <span className="text-sm font-semibold text-gray-900">{products.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile-optimized Action Buttons */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-center">
            <TrendingUp className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900 block">Reports</span>
          </button>
          <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-center">
            <Package className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900 block">Inventory</span>
          </button>
          <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-center">
            <Users className="h-6 w-6 text-purple-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900 block">Staff</span>
          </button>
          <button className="p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors text-center">
            <ShoppingCart className="h-6 w-6 text-orange-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900 block">POS</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
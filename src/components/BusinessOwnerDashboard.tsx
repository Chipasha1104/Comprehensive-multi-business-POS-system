import React, { useState } from 'react';
import { TrendingUp, Users, Package, ShoppingCart, Calendar, DollarSign } from 'lucide-react';
import Header from './Header';
import { useAuth } from '../contexts/AuthContext';
import { useBusiness } from '../contexts/BusinessContext';
import { useSales } from '../contexts/SalesContext';
import { useInventory } from '../contexts/InventoryContext';

const BusinessOwnerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { getBusinessById } = useBusiness();
  const { getSalesByBusiness, getTodaysSales, getSalesTotal } = useSales();
  const { getProductsByBusiness, getLowStockProducts } = useInventory();
  
  const business = getBusinessById(user?.businessId || '');
  const todaysSales = getTodaysSales(user?.businessId || '');
  const allSales = getSalesByBusiness(user?.businessId || '');
  const products = getProductsByBusiness(user?.businessId || '');
  const lowStockProducts = getLowStockProducts(user?.businessId || '');
  
  const todaysRevenue = todaysSales.reduce((sum, sale) => sum + sale.total, 0);
  const thisMonthRevenue = getSalesTotal(user?.businessId || '', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString());

  const stats = [
    {
      title: "Today's Revenue",
      value: `${business?.currency} ${todaysRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-green-500',
      change: '+12%'
    },
    {
      title: "Today's Transactions",
      value: todaysSales.length,
      icon: ShoppingCart,
      color: 'bg-blue-500',
      change: '+8%'
    },
    {
      title: 'Products in Stock',
      value: products.length,
      icon: Package,
      color: 'bg-purple-500',
      change: `${lowStockProducts.length} low stock`
    },
    {
      title: 'This Month',
      value: `${business?.currency} ${thisMonthRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-orange-500',
      change: '+15%'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        title={`${business?.name} Dashboard`} 
        subtitle="Business overview and management" 
      />
      
      <div className="p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className="text-xs text-green-600 mt-2">{stat.change}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Transactions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
            <div className="space-y-3">
              {todaysSales.slice(0, 5).map((sale) => (
                <div key={sale.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <ShoppingCart className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">#{sale.receiptNumber}</p>
                      <p className="text-xs text-gray-500">{new Date(sale.createdAt).toLocaleTimeString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">
                      {business?.currency} {sale.total.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">{sale.items.length} items</p>
                  </div>
                </div>
              ))}
              {todaysSales.length === 0 && (
                <p className="text-gray-500 text-center py-4">No transactions today</p>
              )}
            </div>
          </div>

          {/* Low Stock Alerts */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Low Stock Alerts</h3>
            <div className="space-y-3">
              {lowStockProducts.slice(0, 5).map((product) => (
                <div key={product.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Package className="h-5 w-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{product.name}</p>
                      <p className="text-xs text-gray-500">SKU: {product.sku}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-yellow-800">
                      {product.stock} left
                    </p>
                    <p className="text-xs text-gray-500">Min: {product.minStock}</p>
                  </div>
                </div>
              ))}
              {lowStockProducts.length === 0 && (
                <p className="text-green-600 text-center py-4">All products are well stocked!</p>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 text-center bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900">Sales Report</span>
            </button>
            <button className="p-4 text-center bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <Package className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900">Manage Inventory</span>
            </button>
            <button className="p-4 text-center bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900">Manage Staff</span>
            </button>
            <button className="p-4 text-center bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
              <Calendar className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900">Schedule</span>
            </button>
          </div>
        </div>

        {/* Business Info */}
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600">Business Name</p>
              <p className="font-medium text-gray-900">{business?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Contact Email</p>
              <p className="font-medium text-gray-900">{business?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Phone Number</p>
              <p className="font-medium text-gray-900">{business?.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Currency</p>
              <p className="font-medium text-gray-900">{business?.currency}</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-sm text-gray-600">Address</p>
              <p className="font-medium text-gray-900">{business?.address}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessOwnerDashboard;
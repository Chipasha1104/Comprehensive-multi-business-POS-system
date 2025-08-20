export interface User {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'business_owner' | 'manager' | 'inventory_staff' | 'cashier';
  businessId?: string;
  permissions: string[];
  isActive: boolean;
  createdAt: string;
}

export interface Business {
  id: string;
  name: string;
  logo?: string;
  currency: string;
  address: string;
  phone: string;
  email: string;
  taxId?: string;
  isActive: boolean;
  ownerId: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  costPrice: number;
  stock: number;
  minStock: number;
  description?: string;
  barcode?: string;
  businessId: string;
  isActive: boolean;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  businessId: string;
  totalPurchases: number;
  lastPurchase?: string;
  createdAt: string;
}

export interface SaleItem {
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

export interface Sale {
  id: string;
  businessId: string;
  cashierId: string;
  customerId?: string;
  items: SaleItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'mobile_money';
  paymentStatus: 'completed' | 'pending' | 'failed';
  receiptNumber: string;
  notes?: string;
  createdAt: string;
}

export interface Report {
  id: string;
  businessId: string;
  type: 'daily' | 'weekly' | 'monthly' | 'custom';
  startDate: string;
  endDate: string;
  totalSales: number;
  totalTransactions: number;
  topProducts: Array<{
    productId: string;
    productName: string;
    quantitySold: number;
    revenue: number;
  }>;
  cashierPerformance: Array<{
    cashierId: string;
    cashierName: string;
    totalSales: number;
    transactionCount: number;
  }>;
  generatedAt: string;
}
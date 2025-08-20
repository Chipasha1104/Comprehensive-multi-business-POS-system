import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Sale, Customer } from '../types';

interface SalesContextType {
  sales: Sale[];
  customers: Customer[];
  addSale: (sale: Omit<Sale, 'id' | 'receiptNumber' | 'createdAt'>) => void;
  addCustomer: (customer: Omit<Customer, 'id' | 'totalPurchases' | 'createdAt'>) => void;
  getSalesByBusiness: (businessId: string) => Sale[];
  getCustomersByBusiness: (businessId: string) => Customer[];
  getTodaysSales: (businessId: string) => Sale[];
  getSalesTotal: (businessId: string, startDate?: string, endDate?: string) => number;
}

const SalesContext = createContext<SalesContextType | undefined>(undefined);

// Mock data for demonstration
const mockSales: Sale[] = [];
const mockCustomers: Customer[] = [];

export function SalesProvider({ children }: { children: ReactNode }) {
  const [sales, setSales] = useState<Sale[]>(mockSales);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);

  const addSale = (saleData: Omit<Sale, 'id' | 'receiptNumber' | 'createdAt'>) => {
    const newSale: Sale = {
      ...saleData,
      id: Date.now().toString(),
      receiptNumber: `RCP-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setSales(prev => [...prev, newSale]);

    // Update customer total purchases if customer exists
    if (saleData.customerId) {
      setCustomers(prev => prev.map(customer =>
        customer.id === saleData.customerId
          ? {
              ...customer,
              totalPurchases: customer.totalPurchases + saleData.total,
              lastPurchase: new Date().toISOString()
            }
          : customer
      ));
    }
  };

  const addCustomer = (customerData: Omit<Customer, 'id' | 'totalPurchases' | 'createdAt'>) => {
    const newCustomer: Customer = {
      ...customerData,
      id: Date.now().toString(),
      totalPurchases: 0,
      createdAt: new Date().toISOString()
    };
    setCustomers(prev => [...prev, newCustomer]);
  };

  const getSalesByBusiness = (businessId: string) => {
    return sales.filter(sale => sale.businessId === businessId);
  };

  const getCustomersByBusiness = (businessId: string) => {
    return customers.filter(customer => customer.businessId === businessId);
  };

  const getTodaysSales = (businessId: string) => {
    const today = new Date().toISOString().split('T')[0];
    return sales.filter(sale => 
      sale.businessId === businessId && 
      sale.createdAt.startsWith(today)
    );
  };

  const getSalesTotal = (businessId: string, startDate?: string, endDate?: string) => {
    let businessSales = sales.filter(sale => sale.businessId === businessId);
    
    if (startDate) {
      businessSales = businessSales.filter(sale => sale.createdAt >= startDate);
    }
    
    if (endDate) {
      businessSales = businessSales.filter(sale => sale.createdAt <= endDate);
    }
    
    return businessSales.reduce((total, sale) => total + sale.total, 0);
  };

  return (
    <SalesContext.Provider value={{
      sales,
      customers,
      addSale,
      addCustomer,
      getSalesByBusiness,
      getCustomersByBusiness,
      getTodaysSales,
      getSalesTotal
    }}>
      {children}
    </SalesContext.Provider>
  );
}

export function useSales() {
  const context = useContext(SalesContext);
  if (context === undefined) {
    throw new Error('useSales must be used within a SalesProvider');
  }
  return context;
}
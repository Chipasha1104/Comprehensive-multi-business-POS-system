import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Business } from '../types';

interface BusinessContextType {
  businesses: Business[];
  createBusiness: (businessData: Omit<Business, 'id' | 'createdAt'>) => void;
  updateBusiness: (id: string, businessData: Partial<Business>) => void;
  deleteBusiness: (id: string) => void;
  getBusinessById: (id: string) => Business | undefined;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

// Mock businesses for demonstration
const mockBusinesses: Business[] = [
  {
    id: 'business1',
    name: 'Downtown Electronics',
    currency: 'ZMW',
    address: '123 Main Street, Lusaka, Zambia',
    phone: '+260 97 123 4567',
    email: 'info@downtownelectronics.com',
    taxId: 'ZM123456789',
    isActive: true,
    ownerId: '2',
    createdAt: new Date().toISOString()
  }
];

export function BusinessProvider({ children }: { children: ReactNode }) {
  const [businesses, setBusinesses] = useState<Business[]>(mockBusinesses);

  const createBusiness = (businessData: Omit<Business, 'id' | 'createdAt'>) => {
    const newBusiness: Business = {
      ...businessData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setBusinesses(prev => [...prev, newBusiness]);
  };

  const updateBusiness = (id: string, businessData: Partial<Business>) => {
    setBusinesses(prev => prev.map(business =>
      business.id === id ? { ...business, ...businessData } : business
    ));
  };

  const deleteBusiness = (id: string) => {
    setBusinesses(prev => prev.filter(business => business.id !== id));
  };

  const getBusinessById = (id: string) => {
    return businesses.find(business => business.id === id);
  };

  return (
    <BusinessContext.Provider value={{
      businesses,
      createBusiness,
      updateBusiness,
      deleteBusiness,
      getBusinessById
    }}>
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  const context = useContext(BusinessContext);
  if (context === undefined) {
    throw new Error('useBusiness must be used within a BusinessProvider');
  }
  return context;
}
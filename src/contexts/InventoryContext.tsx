import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '../types';

interface InventoryContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProductsByBusiness: (businessId: string) => Product[];
  getLowStockProducts: (businessId: string) => Product[];
  updateStock: (productId: string, newStock: number) => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

// Mock products for demonstration
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 14',
    sku: 'IPH14-128',
    category: 'Smartphones',
    price: 8500,
    costPrice: 7000,
    stock: 15,
    minStock: 5,
    description: 'Latest iPhone with 128GB storage',
    businessId: 'business1',
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Samsung Galaxy S23',
    sku: 'SAM-S23-256',
    category: 'Smartphones',
    price: 7500,
    costPrice: 6200,
    stock: 3,
    minStock: 5,
    description: 'Samsung Galaxy S23 with 256GB storage',
    businessId: 'business1',
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'MacBook Air M2',
    sku: 'MBA-M2-256',
    category: 'Laptops',
    price: 18500,
    costPrice: 15000,
    stock: 8,
    minStock: 3,
    description: 'MacBook Air with M2 chip and 256GB SSD',
    businessId: 'business1',
    isActive: true,
    createdAt: new Date().toISOString()
  }
];

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(mockProducts);

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (id: string, productData: Partial<Product>) => {
    setProducts(prev => prev.map(product =>
      product.id === id ? { ...product, ...productData } : product
    ));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  const getProductsByBusiness = (businessId: string) => {
    return products.filter(product => product.businessId === businessId && product.isActive);
  };

  const getLowStockProducts = (businessId: string) => {
    return products.filter(product => 
      product.businessId === businessId && 
      product.isActive && 
      product.stock <= product.minStock
    );
  };

  const updateStock = (productId: string, newStock: number) => {
    setProducts(prev => prev.map(product =>
      product.id === productId ? { ...product, stock: newStock } : product
    ));
  };

  return (
    <InventoryContext.Provider value={{
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      getProductsByBusiness,
      getLowStockProducts,
      updateStock
    }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (context === undefined) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
}
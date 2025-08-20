import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  users: User[];
  createUser: (userData: Omit<User, 'id' | 'createdAt'>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Super Admin',
    email: 'admin@pos.com',
    role: 'superadmin',
    permissions: ['all'],
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'john@business1.com',
    role: 'business_owner',
    businessId: 'business1',
    permissions: ['manage_business', 'view_reports', 'manage_employees'],
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Jane Smith',
    email: 'jane@business1.com',
    role: 'manager',
    businessId: 'business1',
    permissions: ['view_reports', 'manage_inventory', 'process_sales'],
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    name: 'Mike Johnson',
    email: 'mike@business1.com',
    role: 'cashier',
    businessId: 'business1',
    permissions: ['process_sales', 'manage_customers'],
    isActive: true,
    createdAt: new Date().toISOString()
  }
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('pos_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication - in real app, this would call an API
    const foundUser = users.find(u => u.email === email && u.isActive);
    
    if (foundUser && password === 'password') { // Mock password check
      setUser(foundUser);
      setIsAuthenticated(true);
      localStorage.setItem('pos_user', JSON.stringify(foundUser));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('pos_user');
  };

  const createUser = (userData: Omit<User, 'id' | 'createdAt'>) => {
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [...prev, newUser]);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      login,
      logout,
      users,
      createUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
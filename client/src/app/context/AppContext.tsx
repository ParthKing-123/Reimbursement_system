import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

export type UserRole = 'employee' | 'manager' | 'admin';

export type ExpenseStatus = 'pending' | 'approved' | 'rejected' | 'draft';

export interface User {
  _id: string; // Changed from id
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Expense {
  _id: string; // Changed from id
  employeeId: string;
  employeeName: string;
  amount: number;
  category: string;
  date: string;
  description: string;
  status: ExpenseStatus;
  receipt?: string;
  submittedDate: string;
  approvedBy?: string;
  approvedDate?: string;
  rejectionReason?: string;
  comments?: string;
}

interface AppContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  expenses: Expense[];
  fetchExpenses: () => Promise<void>;
  addExpense: (expense: FormData | any) => Promise<void>;
  updateExpenseStatus: (id: string, status: ExpenseStatus, comments?: string, rejectionReason?: string) => Promise<void>;
  darkMode: boolean;
  toggleDarkMode: () => void;
  users: User[];
  fetchUsers: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for user info in local storage on load
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const login = async (email: string, password: string) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('userInfo', JSON.stringify(data));
    setUser(data);
  };

  const register = async (userData: any) => {
    const { data } = await api.post('/auth/register', userData);
    localStorage.setItem('userInfo', JSON.stringify(data));
    setUser(data);
  };

  const logout = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
  };

  const fetchExpenses = useCallback(async () => {
    if (!user) return;
    try {
      const endpoint = user.role === 'employee' ? '/expenses/my' : '/expenses';
      const { data } = await api.get(endpoint);
      setExpenses(data);
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  const addExpense = async (expenseData: FormData | any) => {
    if (!user) return;
    try {
      if (expenseData instanceof FormData) {
        await api.post('/expenses', expenseData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        await api.post('/expenses', expenseData);
      }
      await fetchExpenses();
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const updateExpenseStatus = async (id: string, status: ExpenseStatus, comments?: string, rejectionReason?: string) => {
    if (!user) return;
    try {
      await api.put(`/expenses/${id}/status`, { status, comments, rejectionReason });
      await fetchExpenses();
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const fetchUsers = useCallback(async () => {
    if (!user || user.role !== 'admin') return;
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    
    // Initial fetch when user state is initialized
    fetchExpenses();
    if (user.role === 'admin') {
      fetchUsers();
    }

    socket.on('expenseDataChanged', fetchExpenses);

    return () => {
      socket.off('expenseDataChanged', fetchExpenses);
    };
  }, [user, fetchExpenses, fetchUsers]);

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        expenses,
        fetchExpenses,
        addExpense,
        updateExpenseStatus,
        darkMode,
        toggleDarkMode,
        users,
        fetchUsers,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

'use client';

import { useEffect, useState } from 'react';

type User = {
  id: string;
  name: string;
  role: 'user' | 'admin';
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  district?: string;
  ward?: string;
  lastOrderCode?: string;
  lastOrderDate?: string;
  lastOrderTotal?: string;
  lastOrderStatus?: string;
  deliveryStatus?: string;
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if token exists in localStorage
    const token = localStorage.getItem('demo_token');
    const storedUser = localStorage.getItem('demo_user');

    if (token && storedUser) {
      try {
        const userData = JSON.parse(storedUser) as User;
        setUser(userData);
        setIsAuthenticated(true);
      } catch {
        // Invalid stored data
        localStorage.removeItem('demo_token');
        localStorage.removeItem('demo_user');
      }
    }

    setIsLoading(false);
  }, []);

  return {
    user,
    isAuthenticated,
    isLoading,
  };
}
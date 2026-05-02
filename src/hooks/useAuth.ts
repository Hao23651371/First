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
    const controller = new AbortController();

    const loadCurrentUser = async () => {
      try {
        const response = await fetch('/api/auth/me', {
          cache: 'no-store',
          credentials: 'include',
          signal: controller.signal,
        });

        if (!response.ok) {
          setUser(null);
          setIsAuthenticated(false);
          return;
        }

        const payload = (await response.json()) as { user?: User };
        setUser(payload.user ?? null);
        setIsAuthenticated(Boolean(payload.user));
      } catch {
        if (!controller.signal.aborted) {
          setUser(null);
          setIsAuthenticated(false);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadCurrentUser();

    return () => controller.abort();
  }, []);

  return {
    user,
    isAuthenticated,
    isLoading,
  };
}
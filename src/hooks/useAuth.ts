'use client';

import { useQuery } from '@tanstack/react-query';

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
  avatar?: string | null;
  lastOrderCode?: string;
  lastOrderDate?: string;
  lastOrderTotal?: string;
  lastOrderStatus?: string;
  deliveryStatus?: string;
};

export function useAuth() {
  const query = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const response = await fetch('/api/auth/me', {
        cache: 'no-store',
        credentials: 'include',
      });

      if (!response.ok) {
        return null;
      }

      const payload = (await response.json()) as { user?: User };
      return payload.user ?? null;
    },
    retry: false,
  });

  return {
    user: query.data ?? null,
    isAuthenticated: Boolean(query.data),
    isLoading: query.isLoading,
    refetchAuth: query.refetch,
  };
}

'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HydrateStore } from '@/components/app/HydrateStore';
import { ToastProvider } from '@/components/ui/Toast';
import { FloatingChatButton } from '@/components/ui/FloatingChatButton';

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <HydrateStore />
        {children}
        <FloatingChatButton />
      </ToastProvider>
    </QueryClientProvider>
  );
}

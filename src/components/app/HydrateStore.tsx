'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/store/store';

export function HydrateStore() {
  useEffect(() => {
    useAppStore.getState().hydrate();
  }, []);

  return null;
}

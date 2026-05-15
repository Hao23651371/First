import { renderHook, act } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { useDebounce } from '@/hooks/useDebounce';

describe('useDebounce — Search Flow', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('táo', 300));
    expect(result.current).toBe('táo');
  });

  it('does not update value before delay elapses', () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(
      ({ value }: { value: string }) => useDebounce(value, 300),
      { initialProps: { value: '' } }
    );

    rerender({ value: 'xoài' });
    expect(result.current).toBe('');

    act(() => { vi.advanceTimersByTime(200); });
    expect(result.current).toBe('');
  });

  it('updates value after delay elapses', () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(
      ({ value }: { value: string }) => useDebounce(value, 300),
      { initialProps: { value: '' } }
    );

    rerender({ value: 'xoài' });
    act(() => { vi.advanceTimersByTime(300); });
    expect(result.current).toBe('xoài');
  });

  it('resets timer when value changes rapidly (simulates fast typing)', () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(
      ({ value }: { value: string }) => useDebounce(value, 300),
      { initialProps: { value: '' } }
    );

    rerender({ value: 't' });
    act(() => { vi.advanceTimersByTime(100); });
    rerender({ value: 'tá' });
    act(() => { vi.advanceTimersByTime(100); });
    rerender({ value: 'táo' });
    act(() => { vi.advanceTimersByTime(100); });

    expect(result.current).toBe('');

    act(() => { vi.advanceTimersByTime(300); });
    expect(result.current).toBe('táo');
  });

  it('uses default delay of 300ms when no delay provided', () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(
      ({ value }: { value: string }) => useDebounce(value),
      { initialProps: { value: '' } }
    );

    rerender({ value: 'cam' });
    act(() => { vi.advanceTimersByTime(299); });
    expect(result.current).toBe('');

    act(() => { vi.advanceTimersByTime(1); });
    expect(result.current).toBe('cam');
  });
});

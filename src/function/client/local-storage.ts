import { createClientOnlyFn } from "@tanstack/react-start";

export const setLocalStorage = createClientOnlyFn((key: string, value: string) => {
  if (typeof window === 'undefined') return;

  localStorage.setItem(key, value);
});

export const getLocalStorageWithDefault = createClientOnlyFn((key: string, defaultValue: string): string | null => {
  if (typeof window === 'undefined') return defaultValue;

  return localStorage.getItem(key) ?? defaultValue;
});
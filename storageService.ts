import { Transaction } from '../types';

const STORAGE_KEY = 'othereyes_transactions_v1';

export const saveTransactions = (transactions: Transaction[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error("Failed to save transactions", error);
  }
};

export const loadTransactions = (): Transaction[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as Transaction[];
  } catch (error) {
    console.error("Failed to load transactions", error);
    return [];
  }
};

export const clearTransactions = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
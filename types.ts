export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string; // ISO String
}

export enum Tab {
  HOME = 'home',
  HISTORY = 'history',
  ANALYTICS = 'analytics',
  SETTINGS = 'settings'
}

export const CATEGORIES = [
  "Alimentação",
  "Transporte",
  "Lazer",
  "Habitação",
  "Saúde",
  "Investimentos",
  "Compras",
  "Outros"
] as const;
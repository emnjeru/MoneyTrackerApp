/**
 * Core type definitions for PesaCustodi Finance Tracker
 * Following strict TypeScript conventions per Airbnb style guide
 */

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
  TRANSFER = 'transfer',
}

export enum WalletType {
  CASH = 'cash',
  BANK = 'bank',
  MOBILE_MONEY = 'mobile_money',
  CRYPTO = 'crypto',
  SAVINGS = 'savings',
}

export enum ProfileType {
  PERSONAL = 'personal',
  BUSINESS = 'business',
  ORGANIZATION = 'organization',
}

export enum SubscriptionTier {
  FREEMIUM = 1,
  STANDARD = 2,
  ADVANCED = 3,
  SMALL_BUSINESS = 4,
  GROUPS = 5,
  ENTERPRISE = 6,
}

export interface Transaction {
  id: string;
  walletId: string;
  profileId: string;
  date: Date;
  amount: number;
  currencyCode: string;
  type: TransactionType;
  categoryId?: string;
  category?: Category;
  merchant?: string;
  description?: string;
  receiptId?: string;
  isTransfer: boolean;
  transferWalletId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Wallet {
  id: string;
  profileId: string;
  name: string;
  currencyCode: string;
  currentBalance: number;
  type: WalletType;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  profileId: string;
  name: string;
  type: 'income' | 'expense';
  icon?: string;
  color?: string;
  createdAt: Date;
}

export interface Budget {
  id: string;
  profileId: string;
  categoryId: string;
  category?: Category;
  amount: number;
  period: 'weekly' | 'monthly' | 'custom';
  startDate?: Date;
  endDate?: Date;
  currentSpent: number;
  createdAt: Date;
}

export interface Goal {
  id: string;
  profileId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate?: Date;
  achieved: boolean;
  createdAt: Date;
}

export interface Debt {
  id: string;
  profileId: string;
  contactId: string;
  contactName: string;
  principal: number;
  outstanding: number;
  interestRate: number;
  startDate?: Date;
  dueDate?: Date;
  status: 'active' | 'paid' | 'overdue';
  createdAt: Date;
}

export interface Profile {
  id: string;
  userId: string;
  profileType: ProfileType;
  name: string;
  currencyCode: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSubscription {
  tier: SubscriptionTier;
  status: 'active' | 'trial' | 'expired' | 'cancelled';
  startDate: Date;
  endDate?: Date;
  trialEndDate?: Date;
}

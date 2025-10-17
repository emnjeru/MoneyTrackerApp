/**
 * PesaCustodi Theme Configuration
 * Brand colors and design system tokens
 */

export const Colors = {
  light: {
    primary: '#10b981',       // Green - Financial growth
    primaryDark: '#059669',
    primaryLight: '#6ee7b7',
    
    secondary: '#3b82f6',     // Blue - Trust
    secondaryDark: '#2563eb',
    secondaryLight: '#93c5fd',
    
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
    
    background: '#ffffff',
    backgroundSecondary: '#f9fafb',
    surface: '#ffffff',
    surfaceSecondary: '#f3f4f6',
    
    text: '#111827',
    textSecondary: '#6b7280',
    textTertiary: '#9ca3af',
    
    border: '#e5e7eb',
    borderLight: '#f3f4f6',
    
    income: '#10b981',
    expense: '#ef4444',
    transfer: '#3b82f6',
  },
  dark: {
    primary: '#10b981',
    primaryDark: '#059669',
    primaryLight: '#34d399',
    
    secondary: '#3b82f6',
    secondaryDark: '#2563eb',
    secondaryLight: '#60a5fa',
    
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
    
    background: '#111827',
    backgroundSecondary: '#1f2937',
    surface: '#1f2937',
    surfaceSecondary: '#374151',
    
    text: '#f9fafb',
    textSecondary: '#d1d5db',
    textTertiary: '#9ca3af',
    
    border: '#374151',
    borderLight: '#4b5563',
    
    income: '#10b981',
    expense: '#ef4444',
    transfer: '#3b82f6',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const FontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const FontWeights = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

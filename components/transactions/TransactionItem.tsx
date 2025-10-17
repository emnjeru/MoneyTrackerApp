import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useColorScheme } from 'react-native';
import { Transaction, TransactionType } from '../../types';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '../../constants/Theme';

interface TransactionItemProps {
  transaction: Transaction;
  onPress?: () => void;
}

export default function TransactionItem({ transaction, onPress }: TransactionItemProps) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const formatCurrency = (amount: number, currency: string) => {
    const absAmount = Math.abs(amount);
    const sign = amount >= 0 ? '+' : '-';
    return `${sign}${currency} ${absAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getAmountColor = () => {
    if (transaction.type === TransactionType.INCOME) return colors.income;
    if (transaction.type === TransactionType.EXPENSE) return colors.expense;
    return colors.transfer;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <View style={[styles.iconContainer, { backgroundColor: transaction.category?.color || colors.primary }]}>
        <Text style={styles.icon}>{transaction.category?.icon || '💰'}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.mainInfo}>
          <Text style={[styles.merchant, { color: colors.text }]} numberOfLines={1}>
            {transaction.merchant || transaction.category?.name || 'Transaction'}
          </Text>
          <Text style={[styles.amount, { color: getAmountColor() }]}>
            {formatCurrency(transaction.amount, transaction.currencyCode)}
          </Text>
        </View>

        <View style={styles.secondaryInfo}>
          <Text style={[styles.category, { color: colors.textSecondary }]} numberOfLines={1}>
            {transaction.category?.name || 'Uncategorized'}
          </Text>
          <Text style={[styles.date, { color: colors.textSecondary }]}>{formatDate(transaction.date)}</Text>
        </View>

        {transaction.description && (
          <Text style={[styles.description, { color: colors.textTertiary }]} numberOfLines={1}>
            {transaction.description}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: Spacing.md,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  icon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  mainInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  merchant: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    flex: 1,
    marginRight: Spacing.sm,
  },
  amount: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.bold,
  },
  secondaryInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: FontSizes.sm,
    flex: 1,
    marginRight: Spacing.sm,
  },
  date: {
    fontSize: FontSizes.sm,
  },
  description: {
    fontSize: FontSizes.sm,
    marginTop: 4,
  },
});

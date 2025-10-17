import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useColorScheme } from 'react-native';
import { Wallet } from '../../types';
import { Colors, Spacing, FontSizes, FontWeights } from '../../constants/Theme';
import Card from '../common/Card';

interface WalletCardProps {
  wallet: Wallet;
  onPress?: () => void;
}

export default function WalletCard({ wallet, onPress }: WalletCardProps) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const getWalletIcon = (type: string) => {
    switch (type) {
      case 'cash':
        return '💵';
      case 'bank':
        return '🏦';
      case 'mobile_money':
        return '📱';
      case 'crypto':
        return '₿';
      case 'savings':
        return '🏦';
      default:
        return '💰';
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return `${currency} ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.container}>
      <Card style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.icon}>{getWalletIcon(wallet.type)}</Text>
          <View style={styles.headerText}>
            <Text style={[styles.name, { color: colors.text }]}>{wallet.name}</Text>
            <Text style={[styles.type, { color: colors.textSecondary }]}>
              {wallet.type.replace('_', ' ').charAt(0).toUpperCase() + wallet.type.replace('_', ' ').slice(1)}
            </Text>
          </View>
        </View>
        <Text style={[styles.balance, { color: colors.text }]}>
          {formatCurrency(wallet.currentBalance, wallet.currencyCode)}
        </Text>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  card: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  icon: {
    fontSize: 32,
    marginRight: Spacing.sm,
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
  },
  type: {
    fontSize: FontSizes.sm,
    marginTop: 2,
  },
  balance: {
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
    marginTop: Spacing.sm,
  },
});

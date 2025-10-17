import React from 'react';
import { View, Text, StyleSheet, ScrollView, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, FontSizes, FontWeights } from '../../constants/Theme';
import { mockWallets, mockTransactions } from '../../data/mockData';
import WalletCard from '../../components/dashboard/WalletCard';
import TransactionItem from '../../components/transactions/TransactionItem';
import Card from '../../components/common/Card';

export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const totalBalance = mockWallets.reduce((sum, wallet) => sum + wallet.currentBalance, 0);
  
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const monthlyTransactions = mockTransactions.filter(
    tx => {
      const txDate = new Date(tx.date);
      return txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear;
    }
  );
  
  const monthlyIncome = monthlyTransactions
    .filter(tx => tx.amount > 0)
    .reduce((sum, tx) => sum + tx.amount, 0);
  
  const monthlyExpenses = Math.abs(
    monthlyTransactions
      .filter(tx => tx.amount < 0)
      .reduce((sum, tx) => sum + tx.amount, 0)
  );

  const recentTransactions = mockTransactions.slice(0, 5);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>Welcome back</Text>
            <Text style={[styles.title, { color: colors.text }]}>PesaCustodi</Text>
          </View>
        </View>

        <Card style={styles.balanceCard}>
          <Text style={[styles.balanceLabel, { color: colors.textSecondary }]}>Total Balance</Text>
          <Text style={[styles.balanceAmount, { color: colors.text }]}>
            KES {totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
          <View style={styles.balanceRow}>
            <View style={styles.balanceItem}>
              <Text style={[styles.balanceItemLabel, { color: colors.textSecondary }]}>Income</Text>
              <Text style={[styles.balanceItemAmount, { color: colors.income }]}>
                +KES {monthlyIncome.toLocaleString('en-US', { minimumFractionDigits: 0 })}
              </Text>
            </View>
            <View style={styles.balanceItem}>
              <Text style={[styles.balanceItemLabel, { color: colors.textSecondary }]}>Expenses</Text>
              <Text style={[styles.balanceItemAmount, { color: colors.expense }]}>
                -KES {monthlyExpenses.toLocaleString('en-US', { minimumFractionDigits: 0 })}
              </Text>
            </View>
          </View>
        </Card>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Wallets</Text>
          {mockWallets.map(wallet => (
            <WalletCard key={wallet.id} wallet={wallet} />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Transactions</Text>
          <Card style={styles.transactionsCard}>
            {recentTransactions.map((transaction, index) => (
              <TransactionItem
                key={transaction.id}
                transaction={transaction}
              />
            ))}
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: FontSizes.sm,
  },
  title: {
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
    marginTop: 4,
  },
  balanceCard: {
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
  },
  balanceLabel: {
    fontSize: FontSizes.sm,
  },
  balanceAmount: {
    fontSize: FontSizes.xxxl,
    fontWeight: FontWeights.bold,
    marginTop: Spacing.xs,
    marginBottom: Spacing.md,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  balanceItem: {
    alignItems: 'center',
  },
  balanceItemLabel: {
    fontSize: FontSizes.sm,
  },
  balanceItemAmount: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    marginTop: 4,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    marginBottom: Spacing.md,
  },
  transactionsCard: {
    padding: 0,
    overflow: 'hidden',
  },
});

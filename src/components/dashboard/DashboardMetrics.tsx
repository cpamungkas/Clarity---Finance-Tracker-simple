import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTransactionStore } from '@/stores/transactionStore';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUp, Banknote } from 'lucide-react';
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};
export function DashboardMetrics() {
  const transactions = useTransactionStore(state => state.transactions);
  const { totalIncome, totalExpenses, balance } = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      totalIncome: income,
      totalExpenses: expenses,
      balance: income - expenses,
    };
  }, [transactions]);
  const metrics = [
    { title: "Current Balance", value: formatCurrency(balance), icon: Banknote, color: "text-blue-500" },
    { title: "Total Income", value: formatCurrency(totalIncome), icon: ArrowUp, color: "text-green-500" },
    { title: "Total Expenses", value: formatCurrency(totalExpenses), icon: ArrowDown, color: "text-red-500" },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {metrics.map((metric, index) => (
        <motion.div
          key={metric.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-300 bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
              <metric.icon className={`h-5 w-5 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
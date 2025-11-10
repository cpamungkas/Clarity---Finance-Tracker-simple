import React from 'react';
import { motion } from 'framer-motion';
import { DashboardMetrics } from '@/components/dashboard/DashboardMetrics';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { CategoryChart } from '@/components/dashboard/CategoryChart';
import { AddTransactionSheet } from '@/components/dashboard/AddTransactionSheet';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Wallet } from 'lucide-react';
export function HomePage() {
  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-gray-900 text-foreground relative overflow-hidden">
      <div className="absolute inset-0 -z-0 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-0 m-auto h-[310px] w-[310px] rounded-full bg-blue-400 opacity-20 blur-[100px]"></div>
      <ThemeToggle className="absolute top-6 right-6" />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="py-8 md:py-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8"
          >
            <div className="flex items-center gap-3 mb-4 sm:mb-0">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                <Wallet className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold font-display text-gray-900 dark:text-gray-50">Clarity</h1>
                <p className="text-muted-foreground">Your minimalist finance tracker.</p>
              </div>
            </div>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8 space-y-8 lg:space-y-0">
            {/* Main Content: Metrics and Transaction List */}
            <div className="lg:col-span-2 space-y-8">
              <DashboardMetrics />
              <TransactionList />
            </div>
            {/* Sidebar: Chart and Add Transaction Button */}
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
                <AddTransactionSheet />
              </motion.div>
              <CategoryChart />
            </div>
          </div>
        </div>
      </main>
      <footer className="text-center py-6 text-sm text-muted-foreground">
        Built with ❤️ at Cloudflare
      </footer>
    </div>
  );
}
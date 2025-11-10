import { z } from 'zod';
export const transactionSchema = z.object({
  id: z.string().uuid(),
  description: z.string().min(1, "Description is required."),
  amount: z.coerce.number().positive("Amount must be a positive number."),
  type: z.enum(['income', 'expense']),
  category: z.string().min(1, "Category is required."),
  date: z.date(),
});
export type Transaction = z.infer<typeof transactionSchema>;
export const categories = [
  // Expenses
  "Food", "Housing", "Transportation", "Utilities", "Entertainment", "Health", "Shopping", "Education", "Other",
  // Income
  "Salary", "Freelance", "Investment", "Gift", "Bonus"
] as const;
export type Category = typeof categories[number];
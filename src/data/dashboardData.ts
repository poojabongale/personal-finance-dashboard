export interface MonthlyData {
  date: string; // YYYY-MM-DD
  month: string; // Display name
  income: number;
  expenses: number;
  savings: number;
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
}

export const monthlyFinanceData: MonthlyData[] = [
  { date: "2025-07-15", month: "Jul 25", income: 5000, expenses: 3200, savings: 1800 },
  { date: "2025-08-15", month: "Aug 25", income: 5100, expenses: 3400, savings: 1700 },
  { date: "2025-09-15", month: "Sep 25", income: 5000, expenses: 3100, savings: 1900 },
  { date: "2025-10-15", month: "Oct 25", income: 5500, expenses: 3800, savings: 1700 },
  { date: "2025-11-15", month: "Nov 25", income: 5200, expenses: 3300, savings: 1900 },
  { date: "2025-12-15", month: "Dec 25", income: 6500, expenses: 4500, savings: 2000 },
  { date: "2026-01-15", month: "Jan 26", income: 5800, expenses: 3200, savings: 2600 },
  { date: "2026-02-15", month: "Feb 26", income: 5800, expenses: 3100, savings: 2700 },
  { date: "2026-03-15", month: "Mar 26", income: 6000, expenses: 3500, savings: 2500 },
  { date: "2026-04-15", month: "Apr 26", income: 6000, expenses: 3300, savings: 2700 },
  { date: "2026-05-15", month: "May 26", income: 6200, expenses: 3400, savings: 2800 },
  { date: "2026-06-15", month: "Jun 26", income: 6400, expenses: 3200, savings: 3200 },
];

export const expenseCategories: CategoryData[] = [
  { name: "Housing & Rent", value: 1200, color: "#3B82F6" },
  { name: "Groceries & Food", value: 600, color: "#10B981" },
  { name: "Utilities & Bills", value: 350, color: "#F59E0B" },
  { name: "Entertainment", value: 400, color: "#EF4444" },
  { name: "Transportation", value: 300, color: "#8B5CF6" },
  { name: "Insurance & Misc", value: 350, color: "#EC4899" },
];
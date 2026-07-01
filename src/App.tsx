import { useState, useMemo } from 'react';
import { monthlyFinanceData, expenseCategories } from './data/dashboardData';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function App() {
  const [timeRange, setTimeRange] = useState<string>('12');

  // Filter data dynamically based on selection
  const filteredData = useMemo(() => {
    const monthsToKeep = parseInt(timeRange, 10);
    return monthlyFinanceData.slice(-monthsToKeep);
  }, [timeRange]);

  // Compute live aggregates for KPI Cards based on filtered time selection
  const totals = useMemo(() => {
    return filteredData.reduce(
      (acc, curr) => {
        acc.income += curr.income;
        acc.expenses += curr.expenses;
        acc.savings += curr.savings;
        return acc;
      },
      { income: 0, expenses: 0, savings: 0 }
    );
  }, [filteredData]);

  const savingsRate = useMemo(() => {
    if (totals.income === 0) return 0;
    return Math.round((totals.savings / totals.income) * 100);
  }, [totals]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-4 md:p-8">
      {/* Header section with time filter selector */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Personal Finance Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Track your financial health, monthly savings, and spending habits.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200">
          <label htmlFor="range" className="text-xs font-semibold uppercase tracking-wider text-gray-400">Timeframe:</label>
          <select 
            id="range"
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="text-sm bg-transparent font-medium text-gray-700 outline-none cursor-pointer"
          >
            <option value="3">Last 3 Months</option>
            <option value="6">Last 6 Months</option>
            <option value="12">Last 12 Months</option>
          </select>
        </div>
      </header>

      {/* KPI Section Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-sm font-medium text-gray-500">Total Income</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">${totals.income.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-sm font-medium text-gray-500">Total Expenses</p>
          <p className="text-2xl font-bold text-red-600 mt-2">${totals.expenses.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-sm font-medium text-gray-500">Net Savings</p>
          <p className="text-2xl font-bold text-emerald-600 mt-2">${totals.savings.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-sm font-medium text-gray-500">Savings Rate</p>
          <p className="text-2xl font-bold text-blue-600 mt-2">{savingsRate}%</p>
        </div>
      </section>

      {/* Main Income vs Expenses Area Trend Chart */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Cash Flow Trend</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={filteredData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" stroke="#9CA3AF" fontSize={12} tickLine={false} />
              <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip formatter={(value) => `$${value}`} />
              <Legend verticalAlign="top" height={36}/>
              <Area type="monotone" dataKey="income" name="Income" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorExpenses)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Bottom Visualization Grid Split */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Savings Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 lg:col-span-3">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Savings Trajectory</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filteredData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" stroke="#9CA3AF" fontSize={12} tickLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip formatter={(value) => `$${value}`} />
                <Bar dataKey="savings" name="Net Savings" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expense Category Distribution Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Spending Distribution</h3>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {expenseCategories.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => [`$${value}`]} />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
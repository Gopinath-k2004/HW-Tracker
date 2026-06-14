import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line, Legend
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useFood } from '../context/FoodContext';

const Analytics = () => {
  const { userProfile } = useAuth();
  const { foodHistory } = useFood();
  
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);

  useEffect(() => {
    const userId = userProfile?.userId || userProfile?.id;
    if (userId) {
      fetch(`http://localhost:8080/api/expenses/${userId}`)
        .then(res => res.json())
        .then(data => setExpenses(Array.isArray(data) ? data : []))
        .catch(console.error);
        
      fetch(`http://localhost:8080/api/income/${userId}`)
        .then(res => res.json())
        .then(data => setIncomes(Array.isArray(data) ? data : []))
        .catch(console.error);
    }
  }, [userProfile]);

  // Transform Food Data for Chart
  const caloriesData = React.useMemo(() => {
    const map = {};
    const safeFood = Array.isArray(foodHistory) ? foodHistory : [];
    safeFood.forEach(food => {
      const date = new Date(food.timestamp).toLocaleDateString();
      map[date] = (map[date] || 0) + (food.calories || 0);
    });
    return Object.keys(map).slice(0, 7).map(date => ({ date, calories: map[date] })).reverse();
  }, [foodHistory]);

  // Transform Expense Data
  const expenseData = React.useMemo(() => {
    const map = {};
    const safeExpenses = Array.isArray(expenses) ? expenses : [];
    safeExpenses.forEach(exp => {
      const date = new Date(exp.date).toLocaleDateString();
      map[date] = (map[date] || 0) + (exp.amount || 0);
    });
    return Object.keys(map).slice(0, 7).map(date => ({ date, amount: map[date] })).reverse();
  }, [expenses]);

  // Transform Income Data
  const incomeData = React.useMemo(() => {
    const map = {};
    const safeIncomes = Array.isArray(incomes) ? incomes : [];
    safeIncomes.forEach(inc => {
      const date = new Date(inc.date).toLocaleDateString();
      map[date] = (map[date] || 0) + (inc.amount || 0);
    });
    return Object.keys(map).slice(0, 7).map(date => ({ date, amount: map[date] })).reverse();
  }, [incomes]);

  // Transform Savings Growth Data (Mock generation based on income and expenses)
  const savingsData = React.useMemo(() => {
    let currentSavings = userProfile?.existingSavings || 10000;
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthStr = date.toLocaleString('default', { month: 'short' });
      // add a steady growth of 5% per month for demonstration
      currentSavings += (currentSavings * 0.05); 
      data.push({ month: monthStr, savings: Math.round(currentSavings) });
    }
    return data;
  }, [userProfile]);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Deep Analytics</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Visualize your health and wealth trends over time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Calories Trend Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
          <h3 className="text-xl font-bold mb-6 text-health-600 dark:text-health-400">Calories Trend (Last 7 Days)</h3>
          <div className="h-[300px]">
            {caloriesData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={caloriesData}>
                  <defs>
                    <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                  <Area type="monotone" dataKey="calories" stroke="#10b981" fillOpacity={1} fill="url(#colorCal)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500">No calorie data available.</div>
            )}
          </div>
        </motion.div>

        {/* Expense Trend Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
          <h3 className="text-xl font-bold mb-6 text-red-500">Expense Trend</h3>
          <div className="h-[300px]">
            {expenseData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={expenseData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} cursor={{fill: 'transparent'}} />
                  <Bar dataKey="amount" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500">No expense data available.</div>
            )}
          </div>
        </motion.div>

        {/* Income Trend Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
          <h3 className="text-xl font-bold mb-6 text-green-500">Income Trend</h3>
          <div className="h-[300px]">
            {incomeData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={incomeData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                  <Line type="monotone" dataKey="amount" stroke="#22c55e" strokeWidth={3} dot={{r: 4}} activeDot={{r: 8}} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500">No income data available.</div>
            )}
          </div>
        </motion.div>

        {/* Savings Growth Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-gradient-to-br from-blue-500/5 to-transparent">
          <h3 className="text-xl font-bold mb-6 text-blue-500">Savings Growth (6 Months)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={savingsData}>
                <defs>
                  <linearGradient id="colorSav" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                <Area type="monotone" dataKey="savings" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSav)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Analytics;

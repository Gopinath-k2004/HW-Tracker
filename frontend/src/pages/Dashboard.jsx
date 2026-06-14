import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, RadialBarChart, RadialBar
} from 'recharts';
import { 
  FiTrendingUp, FiActivity, FiTarget, FiDollarSign, 
  FiHeart, FiPieChart, FiTrendingDown, FiAward, FiCalendar,
  FiDroplet, FiMoon, FiCheckCircle, FiClock, FiAlertCircle, FiCoffee
} from 'react-icons/fi';
import { useFood } from '../context/FoodContext';

// --- REMOVED MOCK DATA ---

const Dashboard = () => {
  const { mode } = useTheme();
  const { userProfile, user } = useAuth();
  const { foodHistory } = useFood();
  
  const [expensesList, setExpensesList] = React.useState([]);
  const [incomesList, setIncomesList] = React.useState([]);

  React.useEffect(() => {
    const userId = userProfile?.userId || userProfile?.id || user?.id;
    if (userId) {
      fetch(`http://localhost:8080/api/expenses/${userId}`)
        .then(res => res.json())
        .then(data => setExpensesList(Array.isArray(data) ? data : []))
        .catch(err => console.error(err));
        
      fetch(`http://localhost:8080/api/income/${userId}`)
        .then(res => res.json())
        .then(data => setIncomesList(Array.isArray(data) ? data : []))
        .catch(err => console.error(err));
    }
  }, [userProfile, user]);

  // Calculations based on real data
  const safeExpenses = Array.isArray(expensesList) ? expensesList : [];
  const safeIncomes = Array.isArray(incomesList) ? incomesList : [];
  const safeFood = Array.isArray(foodHistory) ? foodHistory : [];

  const totalExpensesAmount = safeExpenses.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  const totalIncomeAmount = safeIncomes.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  
  const weight = userProfile?.weight || 70;
  const height = userProfile?.height || 175;
  const bmi = (weight / Math.pow(height / 100, 2)).toFixed(1);
  const salary = parseFloat(userProfile?.monthlySalary) || 50000;
  const income = totalIncomeAmount > 0 ? totalIncomeAmount : salary;
  const expenses = totalExpensesAmount;
  const savings = parseFloat(userProfile?.existingSavings) || 10000;
  const investments = parseFloat(userProfile?.existingInvestments) || 5000;
  const netWorth = savings + investments + (income - expenses);
  const savingsRate = income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : 0;

  // Scores (Mock logic)
  const healthScore = 85;
  const wealthScore = 78;
  const lifeScore = Math.round((healthScore + wealthScore) / 2);

  // Chart Data Generation
  const generateDateStr = (dateObj) => `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;
  
  const last7Days = Array.from({length: 7}, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d;
  });

  const healthChartData = last7Days.map(d => {
    const dateStr = generateDateStr(d);
    const dayFoods = safeFood.filter(f => (f.date || '').startsWith(dateStr));
    const cals = dayFoods.reduce((sum, f) => sum + (f.calories || 0), 0);
    return { name: d.toLocaleDateString('en-US', {weekday: 'short'}), calories: cals };
  });

  const wealthChartData = last7Days.map(d => {
     const dateStr = generateDateStr(d);
     const dayExpenses = safeExpenses.filter(e => (e.date || '').startsWith(dateStr));
     const expensesAmt = dayExpenses.reduce((sum, e) => sum + (e.amount || 0), 0);
     return { name: d.toLocaleDateString('en-US', {weekday: 'short'}), expenses: expensesAmt };
  });

  const StatCard = ({ title, value, subtitle, icon, trend, type = 'health', index }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}
      className="glass rounded-2xl p-5 hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between h-full border border-white/20 shadow-sm"
    >
      <div className="flex justify-between items-start mb-2">
        <div className={`p-2.5 rounded-xl ${type === 'health' ? 'bg-health-100 text-health-600 dark:bg-health-900/40 dark:text-health-400' : type === 'wealth' ? 'bg-wealth-100 text-wealth-600 dark:bg-wealth-900/40 dark:text-wealth-400' : 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400'}`}>
          {icon}
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend >= 0 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <div>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-2">{value}</h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
        {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-10 pb-12">
      {/* 1. DASHBOARD OVERVIEW */}
      <section>
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Life Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400">Welcome back, {userProfile?.fullName || 'User'}! Here's your comprehensive snapshot.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Health Score */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-6 flex flex-col items-center justify-center text-center relative overflow-hidden bg-gradient-to-br from-health-500 to-health-700 text-white border-0 shadow-lg">
            <div className="absolute top-0 right-0 p-6 opacity-10"><FiHeart size={100} /></div>
            <h3 className="text-lg font-bold opacity-90 mb-2">Health Score</h3>
            <div className="relative w-32 h-32 flex items-center justify-center my-2">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path className="text-white/20" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className="text-white" strokeDasharray={`${healthScore}, 100`} strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <div className="absolute text-4xl font-extrabold">{healthScore}</div>
            </div>
            <p className="text-sm opacity-90 font-medium mt-2">Excellent vitality!</p>
          </motion.div>

          {/* Wealth Score */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.05 }} className="glass-card p-6 flex flex-col items-center justify-center text-center relative overflow-hidden bg-gradient-to-br from-wealth-500 to-wealth-700 text-white border-0 shadow-lg">
            <div className="absolute top-0 right-0 p-6 opacity-10"><FiPieChart size={100} /></div>
            <h3 className="text-lg font-bold opacity-90 mb-2">Wealth Score</h3>
            <div className="relative w-32 h-32 flex items-center justify-center my-2">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path className="text-white/20" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className="text-white" strokeDasharray={`${wealthScore}, 100`} strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <div className="absolute text-4xl font-extrabold">{wealthScore}</div>
            </div>
            <p className="text-sm opacity-90 font-medium mt-2">Finances look stable.</p>
          </motion.div>

          {/* AI Insights & Recommendations */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass rounded-3xl p-6 lg:col-span-2 shadow-sm border border-slate-200/50 dark:border-slate-700/50">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
              <span className="bg-indigo-100 text-indigo-600 p-1.5 rounded-lg"><FiActivity /></span> AI Insights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-health-50 dark:bg-health-900/20 p-4 rounded-xl border border-health-100 dark:border-health-800">
                <h4 className="font-bold text-health-700 dark:text-health-400 flex items-center gap-2 mb-2"><FiHeart /> Health Insights</h4>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <li>• Your sleep averaged 6.5h last week. Try aiming for 7.5h to boost recovery.</li>
                  <li>• Excellent protein intake! Consider adding more fiber for digestion.</li>
                  <li>• Workout completion is at 85%. Keep up the consistency!</li>
                </ul>
              </div>
              <div className="bg-wealth-50 dark:bg-wealth-900/20 p-4 rounded-xl border border-wealth-100 dark:border-wealth-800">
                <h4 className="font-bold text-wealth-700 dark:text-wealth-400 flex items-center gap-2 mb-2"><FiDollarSign /> Wealth Insights</h4>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <li>• Food expenses are up 15%. Cooking at home could save ₹2000/mo.</li>
                  <li>• Your emergency fund is well-funded. Consider increasing index fund SIPs.</li>
                  <li>• Savings rate is solid at {savingsRate}%. A 5% increase will fast-track your goals.</li>
                  <li>• Your recorded income this month is ₹{income.toLocaleString()}.</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. HEALTH SECTION */}
      <section>
        <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-700 pb-2">
          <FiHeart className="text-health-500 text-2xl" />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Health Overview</h2>
          <span className="ml-auto bg-health-100 text-health-700 px-3 py-1 rounded-full text-sm font-bold">Score: {healthScore}/100</span>
        </div>

        {/* Health Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <StatCard title="Weight" value={`${weight} kg`} subtitle={`BMI: ${bmi}`} icon={<FiActivity />} trend={-1.2} type="health" index={1} />
          <StatCard title="Avg Calories" value="2,140" subtitle="Last 7 days" icon={<FiCoffee />} trend={-5} type="health" index={2} />
          <StatCard title="Avg Steps" value="8,400" subtitle="Target: 10k" icon={<FiTrendingUp />} trend={12} type="health" index={3} />
          <StatCard title="Avg Sleep" value="7.2 hrs" subtitle="Target: 8h" icon={<FiMoon />} trend={4} type="health" index={4} />
          <StatCard title="Water" value="2.5 L" subtitle="Target: 3L" icon={<FiDroplet />} trend={0} type="health" index={5} />
          <StatCard title="Workouts" value="4/5" subtitle="This week" icon={<FiCheckCircle />} trend={20} type="health" index={6} />
        </div>

        {/* Health Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Health Trends */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 lg:col-span-2 shadow-sm">
            <h3 className="text-lg font-bold mb-6 text-slate-800 dark:text-white">Activity & Calorie Trends</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="99%" height={250}>
                <AreaChart data={healthChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCals" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" dark={{stroke: '#334155'}} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="calories" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCals)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Today's Plan & Meals */}
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold mb-4 flex items-center justify-between">
                <span>Today's Workout</span>
                <span className="text-xs bg-health-100 text-health-600 px-2 py-1 rounded">Pending</span>
              </h3>
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                <h4 className="font-bold text-slate-800 dark:text-slate-200">Upper Body Strength</h4>
                <p className="text-sm text-slate-500 flex items-center gap-1 mt-1"><FiClock /> 45 Mins • High Intensity</p>
                <button className="w-full mt-4 bg-health-500 hover:bg-health-600 text-white font-bold py-2 rounded-lg transition-colors">Start Workout</button>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold mb-4">Meal Recommendation</h3>
              <div className="bg-gradient-to-r from-health-500 to-health-700 text-white p-4 rounded-xl">
                <span className="text-xs font-bold uppercase tracking-wider opacity-80">Dinner</span>
                <h4 className="font-bold text-lg mt-1">Chicken Biryani (200g)</h4>
                <div className="flex gap-4 mt-3 text-sm opacity-90">
                  <span>440 kcal</span>
                  <span>28g Protein</span>
                  <span>52g Carbs</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. WEALTH SECTION */}
      <section>
        <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-700 pb-2">
          <FiPieChart className="text-wealth-500 text-2xl" />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Wealth Overview</h2>
          <span className="ml-auto bg-wealth-100 text-wealth-700 px-3 py-1 rounded-full text-sm font-bold">Score: {wealthScore}/100</span>
        </div>

        {/* Wealth Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <StatCard title="Net Worth" value={`₹${netWorth.toLocaleString()}`} icon={<FiDollarSign />} trend={5.2} type="wealth" index={1} />
          <StatCard title="Total Savings" value={`₹${savings.toLocaleString()}`} icon={<FiTarget />} trend={3.1} type="wealth" index={2} />
          <StatCard title="Total Investments" value={`₹${investments.toLocaleString()}`} icon={<FiTrendingUp />} trend={8.4} type="wealth" index={3} />
          <StatCard title="Monthly Income" value={`₹${income.toLocaleString()}`} icon={<FiTrendingUp />} trend={4.0} type="wealth" index={4} />
          <StatCard title="Monthly Expenses" value={`₹${expenses.toLocaleString()}`} icon={<FiTrendingDown />} trend={-2.5} type="wealth" index={5} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Wealth Trends */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 lg:col-span-2 shadow-sm">
            <h3 className="text-lg font-bold mb-6 text-slate-800 dark:text-white">Net Worth vs Expenses</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="99%" height={250}>
                <BarChart data={wealthChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" dark={{stroke: '#334155'}} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <RechartsTooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="expenses" fill="#f97316" radius={[4, 4, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Asset Performance & Expenses */}
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold mb-4">Investment Performance</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-100 dark:border-green-800">
                  <div>
                    <p className="text-xs text-green-600 dark:text-green-400 font-bold uppercase mb-0.5">Top Performer</p>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">Index Fund SIP</p>
                  </div>
                  <span className="font-bold text-green-600 dark:text-green-400">+14.2%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-800">
                  <div>
                    <p className="text-xs text-red-600 dark:text-red-400 font-bold uppercase mb-0.5">Worst Performer</p>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">Tech Stocks</p>
                  </div>
                  <span className="font-bold text-red-600 dark:text-red-400">-2.1%</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold mb-4">Expense Analysis</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 dark:text-slate-400">Housing (Highest)</span>
                    <span className="font-bold">40%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 dark:text-slate-400">Subscriptions (Lowest)</span>
                    <span className="font-bold">5%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '5%' }}></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. RECENT ACTIVITY LISTS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-slate-800 dark:text-white">Recent Meals</h3>
            <button className="text-sm font-semibold text-health-600 hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {safeFood.slice(0, 5).map(meal => (
              <div key={meal.id || meal.timestamp || Math.random()} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-health-100 dark:bg-health-900/40 text-health-600 flex items-center justify-center">
                    <FiCoffee />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">{meal.foodName || meal.name}</h4>
                    <p className="text-xs text-slate-500">{meal.mealType} • {new Date(meal.timestamp).toLocaleTimeString()}</p>
                  </div>
                </div>
                <span className="font-bold text-health-600">{meal.calories} kcal</span>
              </div>
            ))}
            {safeFood.length === 0 && <p className="text-sm text-slate-500">No recent meals.</p>}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-slate-800 dark:text-white">Recent Expenses</h3>
            <button className="text-sm font-semibold text-wealth-600 hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {safeExpenses.slice(0, 5).map(expense => (
              <div key={expense.id || Math.random()} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/20 text-red-500 flex items-center justify-center">
                    <FiDollarSign />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">{expense.category}</h4>
                    <p className="text-xs text-slate-500">{expense.category} • {new Date(expense.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className="font-bold text-red-500">-₹{expense.amount}</span>
              </div>
            ))}
            {safeExpenses.length === 0 && <p className="text-sm text-slate-500">No recent expenses.</p>}
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Dashboard;

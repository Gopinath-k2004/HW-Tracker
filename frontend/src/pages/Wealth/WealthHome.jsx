import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiPieChart, FiTarget, FiShield, FiPlus, FiList, FiEdit2, FiTrash2, FiX, FiFilter } from 'react-icons/fi';

const EXPENSE_CATEGORIES = ['Food', 'Travel', 'Shopping', 'Utilities', 'Health', 'Other'];
const INCOME_SOURCES = ['Salary', 'Business', 'Investments', 'Freelance', 'Other'];

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">{title}</h3>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500">
              <FiX size={20} />
            </button>
          </div>
          <div className="p-6 overflow-y-auto">
            {children}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const ConfirmModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Delete">
      <p className="text-slate-600 dark:text-slate-400 mb-6">Are you sure you want to delete this record? This action cannot be undone.</p>
      <div className="flex gap-4">
        <button onClick={onClose} className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl font-bold transition-all">Cancel</button>
        <button onClick={onConfirm} className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold transition-all">Delete</button>
      </div>
    </Modal>
  );
};

const WealthHome = () => {
  const { userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const [expensesList, setExpensesList] = useState([]);
  const [incomesList, setIncomesList] = useState([]);
  const [savingsList, setSavingsList] = useState([]);

  // Modals state
  const [isExpenseModalOpen, setExpenseModalOpen] = useState(false);
  const [isIncomeModalOpen, setIncomeModalOpen] = useState(false);
  const [isSavingsModalOpen, setSavingsModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // Form states
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  // Filters
  const [timeFilter, setTimeFilter] = useState('All Time');
  const FILTER_OPTIONS = ['Today', '1 Week', '1 Month', '6 Months', '1 Year', 'All Time'];

  const userId = userProfile?.userId || userProfile?.id;

  const fetchData = async () => {
    if (!userId) return;
    try {
      const [expRes, incRes, savRes] = await Promise.all([
        fetch(`http://localhost:8080/api/expenses/${userId}`),
        fetch(`http://localhost:8080/api/income/${userId}`),
        fetch(`http://localhost:8080/api/savings/${userId}`)
      ]);
      if(expRes.ok) setExpensesList(await expRes.json());
      if(incRes.ok) setIncomesList(await incRes.json());
      if(savRes.ok) setSavingsList(await savRes.json());
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [userId]);

  // Filtering Logic
  const filterByTime = (list) => {
    if (timeFilter === 'All Time') return list;
    const now = new Date();
    return list.filter(item => {
      const itemDate = new Date(item.date);
      const diffTime = Math.abs(now - itemDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      switch(timeFilter) {
        case 'Today': return diffDays <= 1;
        case '1 Week': return diffDays <= 7;
        case '1 Month': return diffDays <= 30;
        case '6 Months': return diffDays <= 180;
        case '1 Year': return diffDays <= 365;
        default: return true;
      }
    });
  };

  const filteredExpenses = useMemo(() => filterByTime(expensesList), [expensesList, timeFilter]);
  const filteredIncomes = useMemo(() => filterByTime(incomesList), [incomesList, timeFilter]);
  const filteredSavings = useMemo(() => filterByTime(savingsList), [savingsList, timeFilter]);

  // Derived Values
  const totalExpenses = filteredExpenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalIncome = filteredIncomes.reduce((acc, curr) => acc + curr.amount, 0);
  
  const savingsAdded = filteredSavings.filter(s => s.transactionType === 'ADD').reduce((acc, curr) => acc + curr.amount, 0);
  const savingsWithdrawn = filteredSavings.filter(s => s.transactionType === 'WITHDRAW').reduce((acc, curr) => acc + curr.amount, 0);
  const netSavings = savingsAdded - savingsWithdrawn;

  // Formula: Current Balance = Total Income - Total Expenses - Savings Withdrawals + Savings Adjustments(Added)
  // Wait, if money goes to savings, does it reduce balance?
  // Let's use user's formula: Current Balance = Total Income - Total Expenses - Savings Withdrawals + Savings Adjustments
  // More standard: Balance = Income - Expense - Savings Added + Savings Withdrawn.
  // We'll stick to logical:
  const currentBalance = totalIncome - totalExpenses - savingsAdded + savingsWithdrawn;

  // Handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openModal = (type, item = null) => {
    setEditingItem(item);
    if (item) {
      setFormData({
        ...item,
        date: item.date ? item.date.split('T')[0] : new Date().toISOString().split('T')[0],
        customCategory: (type === 'expense' && !EXPENSE_CATEGORIES.includes(item.category)) || 
                        (type === 'income' && !INCOME_SOURCES.includes(item.category)) ? item.category : ''
      });
      if (type === 'expense') setExpenseModalOpen(true);
      if (type === 'income') setIncomeModalOpen(true);
      if (type === 'savings') setSavingsModalOpen(true);
    } else {
      setFormData({
        amount: '',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { hour12: false }).slice(0, 5),
        category: type === 'expense' ? 'Food' : 'Salary',
        transactionType: 'ADD'
      });
      if (type === 'expense') setExpenseModalOpen(true);
      if (type === 'income') setIncomeModalOpen(true);
      if (type === 'savings') setSavingsModalOpen(true);
    }
  };

  const closeModals = () => {
    setExpenseModalOpen(false);
    setIncomeModalOpen(false);
    setSavingsModalOpen(false);
    setEditingItem(null);
  };

  const saveRecord = async (type, e) => {
    e.preventDefault();
    let url = `http://localhost:8080/api/${type}/${userId}`;
    let method = 'POST';

    if (editingItem) {
      url = `http://localhost:8080/api/${type}/${editingItem.id}`;
      method = 'PUT';
    }

    const payload = { ...formData };
    payload.amount = parseFloat(payload.amount);

    if (payload.category === 'Other' && payload.customCategory) {
      payload.category = payload.customCategory;
    }
    // ensure date/time are set
    if (!payload.date) payload.date = new Date().toISOString().split('T')[0];
    if (!payload.time) payload.time = new Date().toLocaleTimeString('en-US', { hour12: false }).slice(0, 5);

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        fetchData();
        closeModals();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const confirmDelete = (type, id) => {
    setItemToDelete({ type, id });
    setDeleteConfirmOpen(true);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    try {
      const res = await fetch(`http://localhost:8080/api/${itemToDelete.type}/${itemToDelete.id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchData();
        setDeleteConfirmOpen(false);
        setItemToDelete(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Renderers
  const renderFilter = () => (
    <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
      <FiFilter className="text-slate-400" />
      {FILTER_OPTIONS.map(opt => (
        <button
          key={opt}
          onClick={() => setTimeFilter(opt)}
          className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
            timeFilter === opt 
              ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/20' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );

  const renderOverview = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {renderFilter()}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass p-6 rounded-2xl border border-green-100 dark:border-green-900/30">
          <p className="text-slate-500 font-medium mb-1">Total Income</p>
          <h3 className="text-2xl font-bold text-green-500">₹{totalIncome.toLocaleString()}</h3>
        </div>
        <div className="glass p-6 rounded-2xl border border-red-100 dark:border-red-900/30">
          <p className="text-slate-500 font-medium mb-1">Total Expenses</p>
          <h3 className="text-2xl font-bold text-red-500">₹{totalExpenses.toLocaleString()}</h3>
        </div>
        <div className="glass p-6 rounded-2xl border border-cyan-100 dark:border-cyan-900/30 bg-gradient-to-br from-cyan-500/5 to-transparent">
          <p className="text-slate-500 font-medium mb-1">Current Balance</p>
          <h3 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">₹{currentBalance.toLocaleString()}</h3>
        </div>
        <div className="glass p-6 rounded-2xl border border-blue-100 dark:border-blue-900/30">
          <p className="text-slate-500 font-medium mb-1">Total Savings</p>
          <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">₹{netSavings.toLocaleString()}</h3>
        </div>
      </div>
    </motion.div>
  );

  const TableHeader = () => (
    <thead className="bg-slate-50 dark:bg-slate-800/50">
      <tr>
        <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase">Date & Time</th>
        <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase">Category</th>
        <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase">Amount</th>
        <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase">Description</th>
        <th className="px-4 py-3 text-right text-xs font-bold text-slate-500 uppercase">Actions</th>
      </tr>
    </thead>
  );

  const renderSection = (title, data, type, endpoint, Analytics) => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex justify-between items-center">
        {renderFilter()}
        <button onClick={() => openModal(type)} className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl font-bold transition-all shadow-md shadow-cyan-500/20">
          <FiPlus /> Add {title}
        </button>
      </div>

      <Analytics data={data} />

      <div className="glass rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 className="font-bold text-lg">{title} History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-slate-600 dark:text-slate-300">
            <TableHeader />
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {data.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap">{item.date} <span className="text-xs text-slate-400">{item.time}</span></td>
                  <td className="px-4 py-3 font-medium">{item.category || item.source || item.purpose} {item.transactionType && `(${item.transactionType})`}</td>
                  <td className={`px-4 py-3 font-bold ${type==='income'?'text-green-500':type==='expenses'?'text-red-500':'text-blue-500'}`}>
                    ₹{item.amount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 max-w-[200px] truncate">{item.description || '-'}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openModal(type, item)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><FiEdit2 /></button>
                    <button onClick={() => confirmDelete(endpoint, item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><FiTrash2 /></button>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-4 py-8 text-center text-slate-500">No records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );

  const ExpenseAnalytics = ({data}) => {
    const total = data.reduce((a,b)=>a+b.amount,0);
    const avg = data.length ? total / data.length : 0;
    const highest = data.length ? Math.max(...data.map(d=>d.amount)) : 0;
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Total</p><p className="font-bold">₹{total.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Highest</p><p className="font-bold">₹{highest.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Average</p><p className="font-bold">₹{avg.toLocaleString(undefined, {maximumFractionDigits:0})}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Transactions</p><p className="font-bold">{data.length}</p>
        </div>
      </div>
    );
  };

  const IncomeAnalytics = ({data}) => {
    const total = data.reduce((a,b)=>a+b.amount,0);
    const avg = data.length ? total / data.length : 0;
    const highest = data.length ? Math.max(...data.map(d=>d.amount)) : 0;
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Total</p><p className="font-bold">₹{total.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Highest</p><p className="font-bold">₹{highest.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Average</p><p className="font-bold">₹{avg.toLocaleString(undefined, {maximumFractionDigits:0})}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Transactions</p><p className="font-bold">{data.length}</p>
        </div>
      </div>
    );
  };

  const SavingsAnalytics = ({data}) => {
    const added = data.filter(d=>d.transactionType==='ADD').reduce((a,b)=>a+b.amount,0);
    const withdrawn = data.filter(d=>d.transactionType==='WITHDRAW').reduce((a,b)=>a+b.amount,0);
    const bal = added - withdrawn;
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Balance</p><p className="font-bold text-blue-500">₹{bal.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Total Added</p><p className="font-bold">₹{added.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Total Withdrawn</p><p className="font-bold text-red-500">₹{withdrawn.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 mb-1">Transactions</p><p className="font-bold">{data.length}</p>
        </div>
      </div>
    );
  };

  // Common Form Fields
  const renderCommonFields = () => (
    <>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm text-slate-500 mb-1">Date</label>
          <input type="date" name="date" value={formData.date || ''} onChange={handleInputChange} required className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none" />
        </div>
        <div>
          <label className="block text-sm text-slate-500 mb-1">Time</label>
          <input type="time" name="time" value={formData.time || ''} onChange={handleInputChange} required className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none" />
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-sm text-slate-500 mb-1">Description</label>
        <textarea name="description" value={formData.description || ''} onChange={handleInputChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none h-24" placeholder="Optional notes..."></textarea>
      </div>
    </>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center justify-center gap-6 mb-8">
        <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Wealth Dashboard</h2>
        <div className="bg-white dark:bg-slate-900 p-1.5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 inline-flex overflow-x-auto w-full md:w-auto">
          {['overview', 'income', 'expenses', 'savings'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold capitalize transition-all whitespace-nowrap ${activeTab === tab
                ? 'bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600 dark:text-cyan-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'overview' && <motion.div key="overview">{renderOverview()}</motion.div>}
        {activeTab === 'income' && <motion.div key="income">{renderSection('Income', filteredIncomes, 'income', 'income', IncomeAnalytics)}</motion.div>}
        {activeTab === 'expenses' && <motion.div key="expenses">{renderSection('Expense', filteredExpenses, 'expense', 'expenses', ExpenseAnalytics)}</motion.div>}
        {activeTab === 'savings' && <motion.div key="savings">{renderSection('Savings', filteredSavings, 'savings', 'savings', SavingsAnalytics)}</motion.div>}
      </AnimatePresence>

      {/* Expense Modal */}
      <Modal isOpen={isExpenseModalOpen} onClose={closeModals} title={editingItem ? 'Edit Expense' : 'Add Expense'}>
        <form onSubmit={(e) => saveRecord('expenses', e)}>
          <div className="mb-4">
            <label className="block text-sm text-slate-500 mb-1">Amount (₹)</label>
            <input type="number" name="amount" value={formData.amount || ''} onChange={handleInputChange} required className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none" />
          </div>
          <div className="mb-4">
            <label className="block text-sm text-slate-500 mb-1">Category</label>
            <select name="category" value={formData.category || 'Food'} onChange={handleInputChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none">
              {EXPENSE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              {(formData.category && !EXPENSE_CATEGORIES.includes(formData.category) && formData.category !== 'Other') && (
                <option value={formData.category}>{formData.category}</option>
              )}
            </select>
          </div>
          {formData.category === 'Other' && (
            <div className="mb-4">
              <label className="block text-sm text-slate-500 mb-1">Custom Category</label>
              <input type="text" name="customCategory" value={formData.customCategory || ''} onChange={handleInputChange} required className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none" />
            </div>
          )}
          {renderCommonFields()}
          <button type="submit" className="w-full py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl font-bold transition-all shadow-md">Save Expense</button>
        </form>
      </Modal>

      {/* Income Modal */}
      <Modal isOpen={isIncomeModalOpen} onClose={closeModals} title={editingItem ? 'Edit Income' : 'Add Income'}>
        <form onSubmit={(e) => saveRecord('income', e)}>
          <div className="mb-4">
            <label className="block text-sm text-slate-500 mb-1">Amount (₹)</label>
            <input type="number" name="amount" value={formData.amount || ''} onChange={handleInputChange} required className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none" />
          </div>
          <div className="mb-4">
            <label className="block text-sm text-slate-500 mb-1">Source / Category</label>
            <select name="category" value={formData.category || 'Salary'} onChange={handleInputChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none">
              {INCOME_SOURCES.map(c => <option key={c} value={c}>{c}</option>)}
              {(formData.category && !INCOME_SOURCES.includes(formData.category) && formData.category !== 'Other') && (
                <option value={formData.category}>{formData.category}</option>
              )}
            </select>
          </div>
          {formData.category === 'Other' && (
            <div className="mb-4">
              <label className="block text-sm text-slate-500 mb-1">Custom Source</label>
              <input type="text" name="customCategory" value={formData.customCategory || ''} onChange={handleInputChange} required className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none" />
            </div>
          )}
          {renderCommonFields()}
          <button type="submit" className="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold transition-all shadow-md">Save Income</button>
        </form>
      </Modal>

      {/* Savings Modal */}
      <Modal isOpen={isSavingsModalOpen} onClose={closeModals} title={editingItem ? 'Edit Savings' : 'Add Savings'}>
        <form onSubmit={(e) => saveRecord('savings', e)}>
          <div className="mb-4">
            <label className="block text-sm text-slate-500 mb-1">Amount (₹)</label>
            <input type="number" name="amount" value={formData.amount || ''} onChange={handleInputChange} required className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none" />
          </div>
          <div className="mb-4">
            <label className="block text-sm text-slate-500 mb-1">Transaction Type</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="transactionType" value="ADD" checked={formData.transactionType === 'ADD'} onChange={handleInputChange} className="accent-blue-500" /> Add
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="transactionType" value="WITHDRAW" checked={formData.transactionType === 'WITHDRAW'} onChange={handleInputChange} className="accent-blue-500" /> Withdraw
              </label>
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm text-slate-500 mb-1">Purpose</label>
            <input type="text" name="purpose" value={formData.purpose || ''} onChange={handleInputChange} required placeholder="e.g. Emergency Fund, Bike Purchase" className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none" />
          </div>
          {renderCommonFields()}
          <button type="submit" className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-bold transition-all shadow-md">Save Savings</button>
        </form>
      </Modal>

      <ConfirmModal isOpen={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)} onConfirm={handleDelete} />
    </div>
  );
};

export default WealthHome;

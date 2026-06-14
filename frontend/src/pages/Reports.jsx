import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiFileText, FiActivity, FiDollarSign } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Reports = () => {
  const handleExport = (type, format) => {
    // In a real app, this would trigger an API call to generate and download the file
    toast.success(`Generating ${type} report in ${format} format...`);
    setTimeout(() => {
      toast.success(`${type} report downloaded successfully!`);
    }, 1500);
  };

  const ReportCard = ({ title, description, icon, type }) => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-3 rounded-xl ${type === 'health' ? 'bg-health-100 text-health-600' : 'bg-wealth-100 text-wealth-600'}`}>
          {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white">{title}</h3>
      </div>
      <p className="text-slate-500 dark:text-slate-400 mb-6 flex-grow">{description}</p>
      
      <div className="grid grid-cols-2 gap-3 mt-auto">
        <button onClick={() => handleExport(title, 'PDF')} className="flex items-center justify-center gap-2 py-2 px-4 rounded-xl font-bold transition-all bg-slate-800 text-white hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white shadow-md">
          <FiFileText /> PDF
        </button>
        <button onClick={() => handleExport(title, 'CSV')} className="flex items-center justify-center gap-2 py-2 px-4 rounded-xl font-bold transition-all bg-white text-slate-800 border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-white dark:border-slate-700 dark:hover:bg-slate-700 shadow-sm">
          <FiDownload /> CSV
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Reports & Exports</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Download your health and wealth data for detailed analysis or record keeping.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        <ReportCard 
          title="Weekly Health Report" 
          description="Detailed breakdown of your daily calorie intake, macronutrients, and workout consistency for the past 7 days."
          icon={<FiActivity size={24} />}
          type="health"
        />
        <ReportCard 
          title="Monthly Health Report" 
          description="Comprehensive 30-day view of your weight changes, BMI trends, and overall health goal progress."
          icon={<FiActivity size={24} />}
          type="health"
        />
        <ReportCard 
          title="Weekly Wealth Report" 
          description="Summary of your expenses and income over the past week, categorized for easy tracking."
          icon={<FiDollarSign size={24} />}
          type="wealth"
        />
        <ReportCard 
          title="Monthly Wealth Report" 
          description="In-depth analysis of your monthly cash flow, savings rate, investment performance, and net worth changes."
          icon={<FiDollarSign size={24} />}
          type="wealth"
        />
      </div>
    </div>
  );
};

export default Reports;

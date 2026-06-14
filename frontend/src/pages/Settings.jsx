import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMoon, FiSun, FiBell, FiShield, FiDatabase, FiSmartphone } from 'react-icons/fi';
import { useTheme } from "../context/ThemeContext";
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [monthlyNotif, setMonthlyNotif] = useState(true);
  const [workoutNotif, setWorkoutNotif] = useState(true);

  const handleMonthlyToggle = () => {
    setMonthlyNotif(!monthlyNotif);
    toast.success(`Monthly notifications ${!monthlyNotif ? 'enabled' : 'disabled'}`);
  };

  const handleWorkoutToggle = () => {
    setWorkoutNotif(!workoutNotif);
    toast.success(`Workout reminders ${!workoutNotif ? 'enabled' : 'disabled'}`);
  };

  const handlePasswordChange = () => {
    toast.success("Password reset link sent to your email!");
  };

  const handle2FA = () => {
    toast.success("Two-Factor Authentication setup initiated.");
  };

  const handleExport = () => {
    toast.success("Data export started. Check your downloads folder.");
  };

  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure you want to permanently delete your account? This action cannot be undone.")) {
      toast.success("Account deleted successfully.");
      logout();
      navigate('/');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">Settings</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your account preferences and application settings.</p>
      </div>

      <div className="space-y-6">
        
        {/* Appearance */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-500 rounded-lg">
              <FiSmartphone size={20} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Appearance</h3>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <div>
              <h4 className="font-semibold text-slate-800 dark:text-white">Dark Mode</h4>
              <p className="text-sm text-slate-500">Toggle between light and dark themes</p>
            </div>
            <button 
              onClick={toggleTheme}
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${theme === 'dark' ? 'bg-indigo-500' : 'bg-slate-300'}`}
            >
              <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-health-100 dark:bg-health-900/30 text-health-500 rounded-lg">
              <FiBell size={20} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Notifications</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-white">Monthly Progress Notifications</h4>
                <p className="text-sm text-slate-500">Receive monthly summaries of your health and wealth goals</p>
              </div>
              <button 
                onClick={handleMonthlyToggle}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${monthlyNotif ? 'bg-health-500' : 'bg-slate-300'}`}
              >
                <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${monthlyNotif ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-white">Workout Reminders</h4>
                <p className="text-sm text-slate-500">Get notified when it's time for your scheduled workout</p>
              </div>
              <button 
                onClick={handleWorkoutToggle}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${workoutNotif ? 'bg-health-500' : 'bg-slate-300'}`}
              >
                <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${workoutNotif ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Privacy & Security */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-wealth-100 dark:bg-wealth-900/30 text-wealth-500 rounded-lg">
              <FiShield size={20} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Privacy & Security</h3>
          </div>
          <div className="space-y-3">
            <div onClick={handlePasswordChange} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-white">Change Password</h4>
                <p className="text-sm text-slate-500">Update your account password</p>
              </div>
              <span className="text-slate-400">➔</span>
            </div>
            <div onClick={handle2FA} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-white">Two-Factor Authentication</h4>
                <p className="text-sm text-slate-500">Add an extra layer of security to your account</p>
              </div>
              <span className="text-slate-400">➔</span>
            </div>
          </div>
        </motion.div>

        {/* Data Management */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass p-6 rounded-2xl border border-red-100 dark:border-red-900/30">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-lg">
              <FiDatabase size={20} />
            </div>
            <h3 className="text-xl font-bold text-red-600 dark:text-red-400">Data Management</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/10 rounded-xl">
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-white">Export Data</h4>
                <p className="text-sm text-slate-500">Download a copy of your health and wealth data</p>
              </div>
              <button onClick={handleExport} className="px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-lg font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                Export
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/10 rounded-xl">
              <div>
                <h4 className="font-semibold text-red-600 dark:text-red-400">Delete Account</h4>
                <p className="text-sm text-red-500/80">Permanently delete your account and all associated data</p>
              </div>
              <button onClick={handleDeleteAccount} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors">
                Delete
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Settings;

import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHome, FiHeart, FiPieChart, FiLogOut,
  FiMoon, FiSun, FiBell, FiUser, FiActivity, FiSettings, FiMenu, FiX, FiFileText
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const MainLayout = () => {
  const { user, userProfile, logout, profilePic } = useAuth();
  const { theme, toggleTheme, mode, toggleMode } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  // Close dropdown if clicked outside - optional, but simple enough to handle with a click elsewhere, or just toggle.
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleModeSwitch = () => {
    toggleMode();
    navigate(mode === 'health' ? '/dashboard/wealth' : '/dashboard/health');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <FiHome />, exact: true },
    { name: 'Health', path: '/dashboard/health', icon: <FiHeart /> },
    { name: 'Wealth', path: '/dashboard/wealth', icon: <FiPieChart /> },
    { name: 'Analytics', path: '/dashboard/analytics', icon: <FiActivity /> },
    { name: 'Reports', path: '/dashboard/reports', icon: <FiFileText /> },
    { name: 'Profile', path: '/dashboard/profile', icon: <FiUser /> },
    { name: 'Settings', path: '/dashboard/settings', icon: <FiSettings /> },
  ];

  return (
    <div className={`min-h-screen flex flex-col ${theme === 'dark' ? 'dark bg-slate-900' : 'bg-slate-50'}`}>

      {/* Top Header */}
      <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 px-4 md:px-8 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <div className="cursor-pointer flex items-center gap-2" onClick={() => navigate('/dashboard')}>
            <img src="/logo.png" alt="H&W Tracker" className="h-8 w-auto bg-slate-800 dark:bg-white rounded p-1 shadow-sm" />
            <span className="font-bold text-lg hidden sm:block text-slate-800 dark:text-white">H&W Tracker</span>
          </div>
          <div className="h-6 w-px bg-slate-300 dark:bg-slate-700 mx-2 hidden sm:block"></div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white capitalize">
            {location.pathname.split('/').pop() === 'dashboard' ? 'Dashboard' : location.pathname.split('/').pop()}
          </h1>
        </div>

        <div className="flex items-center gap-2 md:gap-4 text-slate-600 dark:text-slate-400">

          {/* Switch Mode Button */}
          <button
            onClick={handleModeSwitch}
            className={`hidden sm:flex px-3 py-1.5 rounded-lg text-sm font-bold text-white transition-all items-center gap-2 ${mode === 'health' ? 'bg-health-600 hover:bg-health-700' : 'bg-wealth-600 hover:bg-wealth-700'}`}
          >
            <FiActivity /> Switch to {mode === 'health' ? 'Wealth' : 'Health'}
          </button>

          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>

          <button onClick={() => navigate('/dashboard/notifications')} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative hidden sm:block">
            <FiBell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border border-white dark:border-slate-900"></span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
              className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center border-2 border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 overflow-hidden"
            >
              {profilePic ? (
                <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <FiUser size={18} className="text-slate-700 dark:text-slate-300" />
              )}
            </button>

            <AnimatePresence>
              {isProfileDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-lg py-2 border border-slate-200 dark:border-slate-700 z-50"
                >
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700 mb-2">
                    <p className="font-bold text-sm text-slate-800 dark:text-white truncate">{userProfile?.fullName || user?.name || 'User'}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
                  </div>

                  {/* Mobile Mode Switcher (visible only on small screens) */}
                  <div className="px-2 sm:hidden mb-2">
                    <button
                      onClick={() => {
                        handleModeSwitch();
                        setIsProfileDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-1.5 rounded-lg text-sm font-bold text-white transition-all flex items-center gap-2 ${mode === 'health' ? 'bg-health-600 hover:bg-health-700' : 'bg-wealth-600 hover:bg-wealth-700'}`}
                    >
                      <FiActivity /> Switch to {mode === 'health' ? 'Wealth' : 'Health'}
                    </button>
                  </div>

                  {navItems.map((item) => (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className={({ isActive }) => `
                        flex items-center gap-3 px-4 py-2 text-sm transition-colors
                        ${isActive
                          ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-slate-700'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                        }
                      `}
                    >
                      {item.icon}
                      {item.name}
                    </NavLink>
                  ))}

                  <div className="border-t border-slate-100 dark:border-slate-700 mt-2 pt-2">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <FiLogOut /> Logout
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;

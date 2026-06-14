import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBell, FiHeart, FiPieChart, FiCheckCircle, FiTrendingUp, FiTrendingDown, FiTrash2 } from 'react-icons/fi';

const mockNotifications = [
  { id: 1, type: 'health', title: 'Calories Target Achieved', message: 'You have successfully stayed under your calorie target for 7 consecutive days!', date: new Date().toISOString(), read: false },
  { id: 2, type: 'wealth', title: 'Savings Increased', message: 'Great job! Your savings increased by 15% this month compared to last month.', date: new Date(Date.now() - 86400000).toISOString(), read: false },
  { id: 3, type: 'health', title: 'Protein Goal Achieved', message: 'You hit your protein goal of 140g today. Keep it up!', date: new Date(Date.now() - 86400000 * 2).toISOString(), read: true },
  { id: 4, type: 'wealth', title: 'Investment Growth', message: 'Your portfolio grew by 4.2% this week.', date: new Date(Date.now() - 86400000 * 3).toISOString(), read: true },
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('hw_notifications');
    return saved ? JSON.parse(saved) : mockNotifications;
  });

  useEffect(() => {
    localStorage.setItem('hw_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <FiBell /> Notifications
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {unreadCount} New
              </span>
            )}
          </h2>
        </div>
        {notifications.length > 0 && (
          <button 
            onClick={clearAll}
            className="text-sm font-bold text-slate-500 hover:text-red-500 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {notifications.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12 glass rounded-2xl">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <FiBell size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">All caught up!</h3>
              <p className="text-slate-500 dark:text-slate-400">You have no new notifications.</p>
            </motion.div>
          ) : (
            notifications.map((notif, i) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: i * 0.05 }}
                className={`glass rounded-2xl p-4 md:p-6 flex items-start gap-4 transition-all border-l-4 ${
                  notif.type === 'health' ? 'border-l-health-500' : 'border-l-wealth-500'
                } ${!notif.read ? 'bg-white/80 dark:bg-slate-800/80 shadow-md' : 'opacity-75'}`}
                onClick={() => markAsRead(notif.id)}
              >
                <div className={`p-3 rounded-full shrink-0 ${
                  notif.type === 'health' 
                    ? 'bg-health-100 text-health-600 dark:bg-health-900/40 dark:text-health-400' 
                    : 'bg-wealth-100 text-wealth-600 dark:bg-wealth-900/40 dark:text-wealth-400'
                }`}>
                  {notif.type === 'health' ? <FiHeart size={20} /> : <FiPieChart size={20} />}
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className={`font-bold text-lg ${!notif.read ? 'text-slate-800 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                      {notif.title}
                    </h4>
                    <span className="text-xs text-slate-400 whitespace-nowrap ml-4">
                      {new Date(notif.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {notif.message}
                  </p>
                </div>

                <button 
                  onClick={(e) => { e.stopPropagation(); deleteNotification(notif.id); }}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors shrink-0"
                >
                  <FiTrash2 />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Notifications;

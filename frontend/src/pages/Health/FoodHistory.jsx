import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useFood } from '../../context/FoodContext';
import { FiSearch, FiFilter, FiDownload, FiTrash2, FiClock, FiCalendar } from 'react-icons/fi';

const FoodHistory = () => {
  const { foodHistory, deleteFromHistory } = useFood();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date_desc');
  const [filterMeal, setFilterMeal] = useState('all');

  const filteredHistory = useMemo(() => {
    let result = foodHistory;

    // Search
    if (searchTerm) {
      result = result.filter(food => food.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    // Filter by Meal
    if (filterMeal !== 'all') {
      result = result.filter(food => food.mealType === filterMeal);
    }

    // Sort
    result = [...result].sort((a, b) => {
      if (sortBy === 'date_desc') return b.timestamp - a.timestamp;
      if (sortBy === 'date_asc') return a.timestamp - b.timestamp;
      if (sortBy === 'calories_desc') return b.calories - a.calories;
      if (sortBy === 'calories_asc') return a.calories - b.calories;
      return 0;
    });

    return result;
  }, [foodHistory, searchTerm, sortBy, filterMeal]);

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8,"
      + "Date,Meal Type,Food Name,Quantity,Calories,Protein(g),Carbs(g)\n"
      + filteredHistory.map(f => {
        const date = new Date(f.timestamp).toLocaleString();
        return `"${date}","${f.mealType}","${f.name}",${f.quantity},${f.calories},${f.protein},${f.carbs}`;
      }).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "food_history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Food History</h2>
        <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 bg-slate-800 dark:bg-white text-white dark:text-slate-800 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity">
          <FiDownload /> Export CSV
        </button>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6">
        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search history..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500"
            />
          </div>

          <div className="flex gap-4">
            <select
              value={filterMeal}
              onChange={(e) => setFilterMeal(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500"
            >
              <option value="all">All Meals</option>
              <option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
              <option value="night">Night</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500"
            >
              <option value="date_desc">Newest First</option>
              <option value="date_asc">Oldest First</option>
              <option value="calories_desc">Highest Calories</option>
              <option value="calories_asc">Lowest Calories</option>
            </select>
          </div>
        </div>

        {/* History List */}
        <div className="space-y-4">
          {filteredHistory.length === 0 ? (
            <div className="text-center py-10 text-slate-500 dark:text-slate-400">
              No food history found.
            </div>
          ) : (
            filteredHistory.map((food, index) => (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                key={food.timestamp}
                className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 transition-colors gap-4"
              >
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-lg">{food.name}</h4>
                  <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mt-1">
                    <span className="flex items-center gap-1"><FiCalendar /> {new Date(food.timestamp).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1"><FiClock /> {new Date(food.timestamp).toLocaleTimeString()}</span>
                    <span className="capitalize bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded text-xs">{food.mealType}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 w-full md:w-auto">
                  <div className="grid grid-cols-3 gap-4 text-center md:text-right flex-1 md:flex-none">
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Calories</p>
                      <p className="font-bold text-health-600">{food.calories} kcal</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Protein</p>
                      <p className="font-bold text-blue-500">{food.protein}g</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Carbs</p>
                      <p className="font-bold text-orange-500">{food.carbs}g</p>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteFromHistory(food.timestamp)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default FoodHistory;

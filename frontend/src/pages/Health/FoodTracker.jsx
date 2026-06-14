import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiZap, FiPlusCircle } from 'react-icons/fi';
import { useFood } from '../../context/FoodContext';
import DailyMealTracker from '../../components/health/DailyMealTracker';
import { foodDatabase } from '../../data/foods';

const MacroCard = ({ label, value, target, unit, color }) => {
  const percentage = Math.min((value / target) * 100, 100) || 0;
  
  return (
    <div className="glass-card p-5 relative overflow-hidden group">
      <div className={`absolute top-0 left-0 w-full h-1 ${color} opacity-80`}></div>
      <p className="text-slate-500 text-sm font-medium mb-1">{label}</p>
      <div className="flex items-baseline gap-2 mb-3">
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</h3>
        <span className="text-sm text-slate-400">/ {target}{unit}</span>
      </div>
      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-2 rounded-full ${color}`} 
        />
      </div>
    </div>
  );
};


const FoodTracker = () => {
  const { meals, addFoodToMeal, proteinGoal } = useFood();

  // Calculate totals
  const allConsumedFoods = [
    ...meals.morning, ...meals.afternoon, ...meals.evening, ...meals.night
  ];
  
  const totals = allConsumedFoods.reduce((acc, food) => ({
  calories: acc.calories + (food.calories || 0),
  protein: acc.protein + (food.protein || 0),
  carbs: acc.carbs + (food.carbs || 0),
  fats: acc.fats + (food.fats || 0),
}), {
  calories: 0,
  protein: 0,
  carbs: 0,
  fats: 0
});

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="max-w-6xl mx-auto space-y-8 pb-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">Smart Nutrition</h2>
          <p className="text-slate-500 mt-1">Track your macros and crush your goals.</p>
        </div>
      </div>

      {/* Daily Macros Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <MacroCard label="Calories" value={totals.calories} target={2400} unit="kcal" color="bg-slate-800 dark:bg-slate-200" />
        <MacroCard label="Protein" value={totals.protein.toFixed(1)} target={proteinGoal} unit="g" color="bg-health-500" />
        <MacroCard label="Carbs" value={totals.carbs.toFixed(1)} target={300} unit="g" color="bg-blue-500" />
        <MacroCard label="Fats" value={totals.fats.toFixed(1)} target={70} unit="g" color="bg-orange-500" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <DailyMealTracker />
        </div>
        
        <div className="space-y-6">
          {/* Protein Goal Target Card */}
          <div className="glass-card p-6 bg-gradient-to-br from-health-500 to-health-600 text-white border-none relative overflow-hidden mt-8">
            <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-4 -translate-y-4">
              <FiTarget size={100} />
            </div>
            <h3 className="font-bold text-lg mb-1 opacity-90">Protein Target</h3>
            <p className="text-sm opacity-80 mb-6">Bodybuilding Goal (2g/kg)</p>
            
            <div className="flex items-end gap-2 mb-2">
              <span className="text-4xl font-extrabold">{totals.protein.toFixed(1)}</span>
              <span className="text-lg opacity-80 pb-1">/ {proteinGoal}g</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2 mb-2">
              <div 
                className="bg-white h-2 rounded-full" 
                style={{ width: `${Math.min((totals.protein / proteinGoal) * 100, 100)}%` }} 
              />
            </div>
            <p className="text-sm font-medium">
              {totals.protein >= proteinGoal 
                ? "Goal reached! Amazing job! 💪" 
                : `${(proteinGoal - totals.protein).toFixed(1)}g remaining to hit target.`}
            </p>
          </div>


        </div>
      </div>
    </motion.div>
  );
};

export default FoodTracker;

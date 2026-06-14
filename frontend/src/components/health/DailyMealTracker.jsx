import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiChevronDown, FiChevronUp, FiSun, FiMoon, FiCoffee, FiPlus, FiX } from 'react-icons/fi';
import { useFood } from '../../context/FoodContext';
import FoodSearchBar from './FoodSearchBar';
import { foodDatabase } from '../../data/foods';
import { FiZap, FiPlusCircle } from 'react-icons/fi';

const SuggestedFoods = ({ addFood }) => {
  const suggestions = foodDatabase
    .filter(f => f.id >= 8 && f.id <= 26)
    .sort(() => 0.5 - Math.random())
    .slice(0, 4);

  return (
    <div className="mt-8">
      <div className="flex items-center gap-2 mb-4">
        <FiZap className="text-yellow-500" />
        <h3 className="text-lg font-bold">Smart Suggestions</h3>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {suggestions.map(food => (
          <motion.div
            whileHover={{ y: -5 }}
            key={food.id}
            className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl flex flex-col justify-between border border-slate-100 dark:border-slate-700"
          >
            <div>
              <h4 className="font-semibold text-sm mb-1">{food.name}</h4>
              <p className="text-xs text-health-500 font-medium">{food.nutrients.protein}g Protein</p>
            </div>
            <button
              onClick={() => addFood(food)}
              className="mt-4 flex items-center justify-center gap-2 w-full py-2 bg-health-500/10 hover:bg-health-500/20 text-health-600 dark:text-health-400 rounded-xl text-sm transition-colors font-bold"
            >
              <FiPlusCircle /> Add
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const MealSection = ({ title, icon, mealType, items, onOpenModal }) => {
  const [isOpen, setIsOpen] = useState(true);
  const { removeFoodFromMeal } = useFood();

  const totalCals = items.reduce(
    (sum, item) => sum + (item.calories || 0),
    0
  );

  return (
    <div className="glass overflow-hidden mb-6 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm">
      <div
        className="p-5 flex items-center justify-between cursor-pointer bg-slate-50 dark:bg-slate-800/50"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-health-100 dark:bg-health-900/30 text-health-600 dark:text-health-400 rounded-xl">
            {icon}
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 capitalize">{title}</h3>
            <p className="text-sm text-slate-500">{items.length} items • {totalCals} kcal</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={(e) => { e.stopPropagation(); onOpenModal(mealType); }}
            className="flex items-center gap-2 px-4 py-2 bg-health-500 text-white font-bold rounded-xl hover:bg-health-600 transition-colors text-sm"
          >
            <FiPlus /> Add Food
          </button>
          <button className="text-slate-400 hover:text-slate-600 p-2">
            {isOpen ? <FiChevronUp /> : <FiChevronDown />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-3 bg-white dark:bg-slate-900">
              {items.length === 0 ? (
                <p className="text-center text-slate-500 py-6 text-sm">No foods added to {title} yet.</p>
              ) : (
                items.map((food) => (
                  <div key={food.id || food.timestamp} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div>
                      <h4 className="font-semibold">
                        {food.foodName || "Food Item"}
                      </h4>
                      <p className="text-sm text-slate-500">
                        {food.consumedQuantity || ""}
                        {food.unit || ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="hidden md:flex gap-4 text-xs font-bold">
                        <span className="text-health-600">{food.protein || 0}g P</span>
                        <span className="text-blue-500">{food.carbs || 0}g C</span>
                        <span className="text-orange-500">{food.fats || 0}g F</span>
                      </div>
                      <span className="font-bold text-lg w-16 text-right text-slate-800 dark:text-white">{food.calories || 0}</span>
                      <button
                        onClick={() => removeFoodFromMeal(mealType, food.id)}
                        className="text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors p-2"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const DailyMealTracker = () => {
  const { meals, addFoodToMeal } = useFood();
  const [activeModal, setActiveModal] = useState(null); // 'morning', 'afternoon', etc.

  const handleAddFood = (food) => {
    addFoodToMeal(activeModal, {
      ...food,
      timestamp: Date.now()
    });
    setActiveModal(null);
  };

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold mb-6 text-slate-800 dark:text-slate-100">Today's Meals</h3>

      <MealSection title="Morning" mealType="morning" icon={<FiSun size={24} />} items={meals.morning} onOpenModal={setActiveModal} />
      <MealSection title="Afternoon" mealType="afternoon" icon={<FiSun size={24} />} items={meals.afternoon} onOpenModal={setActiveModal} />
      <MealSection title="Evening" mealType="evening" icon={<FiCoffee size={24} />} items={meals.evening} onOpenModal={setActiveModal} />
      <MealSection title="Night" mealType="night" icon={<FiMoon size={24} />} items={meals.night} onOpenModal={setActiveModal} />

      {/* Add Food Modal */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-2xl shadow-2xl border border-slate-200 dark:border-slate-800 relative"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 bg-slate-100 dark:bg-slate-800 p-2 rounded-full"
              >
                <FiX size={20} />
              </button>

              <h2 className="text-2xl font-bold mb-2 capitalize text-slate-800 dark:text-white">Add to {activeModal}</h2>
              <p className="text-slate-500 mb-8">Search for Indian & South Indian foods below.</p>

              <div className="min-h-[300px]">
                <FoodSearchBar onAddFood={handleAddFood} />
                <SuggestedFoods addFood={(food) => handleAddFood({
                  ...food,
                  consumedQuantity: food.baseQuantity
                })} />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DailyMealTracker;

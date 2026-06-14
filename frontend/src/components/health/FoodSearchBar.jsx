import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiPlus, FiX } from 'react-icons/fi';
import { foodDatabase } from '../../data/foods';

const FoodSearchBar = ({ onAddFood }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [quantity, setQuantity] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (query.trim().length > 0) {
      const filtered = foodDatabase.filter(food => 
        food.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8); // Limit to 8 suggestions
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (food) => {
    setSelectedFood(food);
    setQuery(food.name);
    setResults([]);
    setQuantity(food.baseQuantity.toString());
  };

  const handleAdd = () => {
    if (selectedFood && quantity && !isNaN(quantity) && quantity > 0) {
      const ratio = Number(quantity) / selectedFood.baseQuantity;
      const calculatedFood = {
        ...selectedFood,
        consumedQuantity: Number(quantity),
        nutrients: {
          calories: Math.round(selectedFood.nutrients.calories * ratio),
          protein: Number((selectedFood.nutrients.protein * ratio).toFixed(1)),
          carbs: Number((selectedFood.nutrients.carbs * ratio).toFixed(1)),
          fats: Number((selectedFood.nutrients.fats * ratio).toFixed(1)),
        }
      };
      onAddFood(calculatedFood);
      // Reset
      setQuery('');
      setSelectedFood(null);
      setQuantity('');
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full z-40">
      <div className="flex gap-2 items-center w-full">
        <div className="relative flex-1 flex items-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm focus-within:ring-2 focus-within:ring-health-500 transition-all z-10">
          <div className="pl-4 text-slate-400"><FiSearch /></div>
          <input
            type="text"
            className="w-full bg-transparent px-4 py-4 outline-none text-slate-800 dark:text-slate-100"
            placeholder="Search for a food (e.g. Chicken Breast, Dosa...)"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedFood(null); }}
            onFocus={() => setIsFocused(true)}
          />
          {query && (
            <button 
              onClick={() => { setQuery(''); setResults([]); setSelectedFood(null); }}
              className="pr-4 text-slate-400 hover:text-slate-600"
            >
              <FiX />
            </button>
          )}
        </div>
        
        {selectedFood && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2">
            <input
              type="number"
              min="1"
              className="w-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-4 outline-none focus:ring-2 focus:ring-health-500 transition-all text-slate-800 dark:text-slate-100"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Qty"
            />
            <span className="text-slate-500 font-medium w-6">{selectedFood.unit}</span>
            <button 
              onClick={handleAdd}
              className="bg-health-500 hover:bg-health-600 text-white p-4 rounded-2xl shadow-lg shadow-health-500/30 transition-all"
            >
              <FiPlus size={20} />
            </button>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {isFocused && results.length > 0 && !selectedFood && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden"
          >
            {results.map((food, index) => (
              <div 
                key={food.id}
                onClick={() => handleSelect(food)}
                className={`flex items-center justify-between p-4 cursor-pointer hover:bg-health-50 dark:hover:bg-slate-800 transition-colors ${index !== results.length - 1 ? 'border-b border-slate-100 dark:border-slate-800' : ''}`}
              >
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-slate-100">{food.name}</h4>
                  <p className="text-xs text-slate-500">{food.baseQuantity}{food.unit} • {food.nutrients.calories} kcal</p>
                </div>
                <div className="flex gap-3 text-xs font-medium">
                  <span className="text-health-600">P: {food.nutrients.protein}g</span>
                  <span className="text-blue-500">C: {food.nutrients.carbs}g</span>
                  <span className="text-orange-500">F: {food.nutrients.fats}g</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FoodSearchBar;

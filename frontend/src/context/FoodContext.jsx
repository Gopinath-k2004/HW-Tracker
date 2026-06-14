import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const FoodContext = createContext();

export const FoodProvider = ({ children }) => {
  const { user } = useAuth();

  const [meals, setMeals] = useState({
    morning: [],
    afternoon: [],
    evening: [],
    night: []
  });

  const [foodHistory, setFoodHistory] = useState([]);
  const [userProfile, setUserProfile] = useState({ weight: 70, goal: 'muscle', activity: 'moderate' });

  // Fetch real-time data from backend when user logs in
  useEffect(() => {
    if (user && user.id) {
      fetch(`http://localhost:8080/api/food/${user.id}`)
        .then(res => res.json())
        .then(data => {
          setFoodHistory(data);
          
          const now = new Date();
          const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
          const todaysMeals = { morning: [], afternoon: [], evening: [], night: [] };
          data.forEach(entry => {
             if (entry.date && entry.date.startsWith(today)) {
                if (todaysMeals[entry.mealType]) {
                   todaysMeals[entry.mealType].push(entry);
                }
             }
          });
          setMeals(todaysMeals);
        })
        .catch(err => console.error(err));
    } else {
       setMeals({ morning: [], afternoon: [], evening: [], night: [] });
       setFoodHistory([]);
    }
  }, [user]);

  const addFoodToMeal = async (mealType, food) => {
    if (!user) return;
    const timestamp = Date.now();
   const nutrientEntry = {
  foodName: food.name,
  mealType,
  calories: food.nutrients?.calories || food.calories || 0,
  protein: food.nutrients?.protein || food.protein || 0,
  carbs: food.nutrients?.carbs || food.carbs || 0,
  fats: food.nutrients?.fats || food.fats || 0
};

    try {
      const res = await fetch(`http://localhost:8080/api/food/${user.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nutrientEntry)
      });
      if (res.ok) {
        const savedEntry = await res.json();
        setMeals(prev => ({
          ...prev,
          [mealType]: [...prev[mealType], savedEntry]
        }));
        setFoodHistory(prev => [savedEntry, ...prev]);
      }
    } catch(err) {
      console.error('Error saving food entry:', err);
    }
  };

  const removeFoodFromMeal = async (mealType, entryId) => {
    try {
      await fetch(`http://localhost:8080/api/food/${entryId}`, { method: 'DELETE' });
      setMeals(prev => ({
        ...prev,
        [mealType]: prev[mealType].filter(f => f.id !== entryId && f.timestamp !== entryId)
      }));
    } catch(err) {
      console.error(err);
    }
  };

  const deleteFromHistory = async (entryId) => {
    try {
      await fetch(`http://localhost:8080/api/food/${entryId}`, { method: 'DELETE' });
      setFoodHistory(prev => prev.filter(f => f.id !== entryId && f.timestamp !== entryId));
    } catch(err) {
      console.error(err);
    }
  };

  const getProteinGoal = () => {
    const { weight, goal } = userProfile;
    if (goal === 'muscle') return weight * 2; 
    if (goal === 'fat_loss') return weight * 1.8;
    return weight * 1.5;
  };

  return (
    <FoodContext.Provider value={{
      meals, addFoodToMeal, removeFoodFromMeal, foodHistory, deleteFromHistory, userProfile, setUserProfile, proteinGoal: getProteinGoal()
    }}>
      {children}
    </FoodContext.Provider>
  );
};

export const useFood = () => useContext(FoodContext);

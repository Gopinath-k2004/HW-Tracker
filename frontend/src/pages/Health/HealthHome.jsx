import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiAward, FiActivity, FiCheckCircle, FiTarget, FiCheck, FiCoffee } from 'react-icons/fi';
import toast from 'react-hot-toast';
import FoodTracker from './FoodTracker';

const WorkoutTab = () => {
  const { userProfile } = useAuth();
  const [distance, setDistance] = useState('');
  const [walkData, setWalkData] = useState(() => {
    const stored = localStorage.getItem('hw_walking_data');
    return stored ? JSON.parse(stored) : { daily: 0, weekly: 15.5, monthly: 62 };
  });
  const [workoutCompleted, setWorkoutCompleted] = useState(() => {
    const stored = localStorage.getItem('hw_workout_completed_today');
    const storedDate = localStorage.getItem('hw_workout_completed_date');
    const todayDate = new Date().toDateString();
    
    // Auto-reset at 12:00 AM logic
    if (storedDate !== todayDate) {
      localStorage.setItem('hw_workout_completed_today', 'false');
      return false;
    }
    return stored === 'true';
  });
  
  const [streak, setStreak] = useState(() => {
    return parseInt(localStorage.getItem('hw_workout_streak')) || 5;
  });

  useEffect(() => {
    localStorage.setItem('hw_walking_data', JSON.stringify(walkData));
  }, [walkData]);

  const handleAddDistance = (e) => {
    e.preventDefault();
    if (distance && !isNaN(distance)) {
      const dist = parseFloat(distance);
      setWalkData(prev => ({
        daily: prev.daily + dist,
        weekly: prev.weekly + dist,
        monthly: prev.monthly + dist
      }));
      setDistance('');
      toast.success('Distance added successfully!');
    }
  };

  const handleCompleteWorkout = () => {
    setWorkoutCompleted(true);
    setStreak(prev => prev + 1);
    localStorage.setItem('hw_workout_completed_today', 'true');
    localStorage.setItem('hw_workout_completed_date', new Date().toDateString());
    localStorage.setItem('hw_workout_streak', (streak + 1).toString());
    
    // Keep history (mock history logic)
    const history = JSON.parse(localStorage.getItem('hw_workout_history') || '[]');
    history.push({ date: new Date().toISOString(), completed: true });
    localStorage.setItem('hw_workout_history', JSON.stringify(history));
    
    toast.success('Awesome! Workout completed for today! 🎉');
  };

  const generateWorkoutPlan = () => {
    const goal = userProfile?.healthGoal || 'Maintenance';
    const split = userProfile?.workoutExperience || 'Bro Split';
    
    const reps = goal === 'Muscle Building' ? '8-12' : (goal === 'Weight Loss' ? '12-15' : '10-12');
    const sets = goal === 'Muscle Building' ? '4' : '3';
    
    if (split === 'Push Pull Legs') {
      return [
        { name: 'Bench Press', sets, reps, cals: 80 },
        { name: 'Overhead Press', sets, reps, cals: 60 },
        { name: 'Incline Dumbbell Press', sets, reps, cals: 70 },
        { name: 'Triceps Pushdown', sets, reps, cals: 40 },
        { name: 'Lateral Raises', sets: '4', reps: '15', cals: 30 }
      ];
    } else {
      return [
        { name: 'Barbell Bench Press', sets, reps, cals: 90 },
        { name: 'Incline Dumbbell Press', sets, reps, cals: 80 },
        { name: 'Chest Flyes', sets: '3', reps: '15', cals: 50 },
        { name: 'Push Ups', sets: '4', reps: '15', cals: 60 },
        { name: 'Squats', sets: '4', reps: '20', cals: 100 }
      ];
    }
  };

  const dailyWorkout = generateWorkoutPlan();
  const estimatedCalsBurned = dailyWorkout.reduce((acc, curr) => acc + curr.cals, 0);

  const achievements = [
    { title: 'Workout Streak', value: `${streak} Days`, icon: <FiActivity />, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/40' },
    { title: 'Protein Goal', value: 'Completed', icon: <FiCheckCircle />, color: 'text-health-500', bg: 'bg-health-100 dark:bg-health-900/40' },
    { title: 'Walking Goal', value: walkData.daily >= 5 ? 'Completed' : 'In Progress', icon: <FiAward />, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/40' },
    { title: 'Weight Loss', value: '1.2 kg', icon: <FiTarget />, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/40' }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Smart Workout Generator */}
          <div className="glass rounded-2xl p-6 shadow-sm border border-health-100 dark:border-health-900/30 relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold mb-1 text-slate-800 dark:text-white flex items-center gap-2">
                   Personalized Workout Plan
                </h3>
                <p className="text-sm text-slate-500">Based on Weight: {userProfile?.weight || 70}kg, Goal: {userProfile?.healthGoal || 'Fitness'}</p>
              </div>
              <div className="bg-health-100 dark:bg-health-900/30 px-4 py-2 rounded-xl text-health-600 dark:text-health-400 font-bold">
                ~{estimatedCalsBurned} kcal Burn
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
               {dailyWorkout.map((exercise, i) => (
                  <motion.div whileHover={{ scale: 1.02 }} key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 flex justify-between items-center shadow-sm">
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-200">{exercise.name}</h4>
                      <p className="text-xs text-health-600 dark:text-health-400 font-medium mt-1">{exercise.cals} kcal burn</p>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-black text-slate-700 dark:text-slate-300 block">{exercise.sets} Sets</span>
                      <span className="text-sm text-slate-500 font-medium">× {exercise.reps} Reps</span>
                    </div>
                  </motion.div>
               ))}
            </div>

            {workoutCompleted ? (
              <div className="w-full py-4 bg-health-100 dark:bg-health-900/30 text-health-600 dark:text-health-400 rounded-xl font-bold flex justify-center items-center gap-2 border border-health-200 dark:border-health-800">
                <FiCheckCircle size={24} /> Workout Completed For Today! (Resets at 12:00 AM)
              </div>
            ) : (
              <button 
                onClick={handleCompleteWorkout}
                className="w-full py-4 bg-health-500 hover:bg-health-600 text-white rounded-xl font-bold shadow-lg shadow-health-500/30 transition-all flex justify-center items-center gap-2 text-lg"
              >
                <FiCheck size={24} /> Mark As Complete
              </button>
            )}
          </div>
          
          <div className="glass rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">Weekly Progress</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {achievements.map((ach, i) => (
                <div 
                  key={i} 
                  className={`p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-center ${ach.bg} transition-all`}
                >
                  <div className={`text-3xl mb-2 ${ach.color}`}>{ach.icon}</div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">{ach.title}</h4>
                  <p className={`text-xs font-bold mt-1 ${ach.color}`}>{ach.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Daily Walking Tracker</h3>
            </div>
            
            <form onSubmit={handleAddDistance} className="flex gap-2 mb-6">
              <input 
                type="number" 
                step="0.1" 
                placeholder="Dist (km)"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                className="flex-1 px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-health-500 text-slate-800 dark:text-slate-100"
              />
              <button type="submit" className="px-4 py-2 bg-health-500 text-white rounded-xl font-bold hover:bg-health-600 transition-colors">
                Add
              </button>
            </form>

            <div className="space-y-3">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex justify-between items-center border border-slate-100 dark:border-slate-700">
                <span className="text-slate-600 dark:text-slate-400 font-medium">Daily Total</span>
                <span className="font-bold text-health-600 dark:text-health-400">{walkData.daily.toFixed(1)} km</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex justify-between items-center border border-slate-100 dark:border-slate-700">
                <span className="text-slate-600 dark:text-slate-400 font-medium">Weekly Total</span>
                <span className="font-bold text-health-600 dark:text-health-400">{walkData.weekly.toFixed(1)} km</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex justify-between items-center border border-slate-100 dark:border-slate-700">
                <span className="text-slate-600 dark:text-slate-400 font-medium">Monthly Total</span>
                <span className="font-bold text-health-600 dark:text-health-400">{walkData.monthly.toFixed(1)} km</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const HealthHome = () => {
  const [activeTab, setActiveTab] = useState('food');

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center justify-center gap-6 mb-8">
        <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Health Dashboard</h2>
        
        <div className="bg-white dark:bg-slate-900 p-1.5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 inline-flex">
          <div className="flex w-full md:w-auto p-1 bg-slate-100 dark:bg-slate-800 rounded-xl gap-2">
            <button
              onClick={() => setActiveTab('food')}
              className={`md:px-8 py-2.5 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'food' 
                  ? 'bg-white dark:bg-slate-700 text-health-600 dark:text-health-400 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              Food Tracker
            </button>
            <button
              onClick={() => setActiveTab('workout')}
              className={`md:px-8 py-2.5 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'workout' 
                  ? 'bg-white dark:bg-slate-700 text-health-600 dark:text-health-400 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              Workout Tracker
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <AnimatePresence mode="wait">
          {activeTab === 'food' ? (
            <motion.div key="food" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <FoodTracker />
            </motion.div>
          ) : (
            <motion.div key="workout" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <WorkoutTab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HealthHome;

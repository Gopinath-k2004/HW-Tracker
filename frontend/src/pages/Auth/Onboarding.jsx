import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiArrowRight, FiArrowLeft, FiCheck } from 'react-icons/fi';

const Onboarding = () => {
  const navigate = useNavigate();
  const { saveOnboardingData } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Health Data
    fullName: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    targetWeight: '',
    activityLevel: '',
    healthGoal: '',
    workoutExperience: '',
    workoutSplit: '',
    waterGoal: '',
    stepGoal: '',
    foodPreference: '',
    
    // Wealth Data
    profession: '',
    monthlySalary: '',
    monthlyExpenses: '',
    existingSavings: '',
    existingInvestments: '',
    emergencyFund: '',
    riskTolerance: '',
    investmentPreference: '',
    financialGoal: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await saveOnboardingData(formData);
    if (success) {
      navigate('/dashboard');
    }
  };

  const renderHealthStep1 = () => (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Basic Health Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
          <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Age</label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Height (cm)</label>
          <input type="number" name="height" value={formData.height} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Weight (kg)</label>
          <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Target Weight (kg)</label>
          <input type="number" name="targetWeight" value={formData.targetWeight} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required />
        </div>
      </div>
    </div>
  );

  const renderHealthStep2 = () => (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Fitness Goals</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Activity Level</label>
          <select name="activityLevel" value={formData.activityLevel} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required>
            <option value="">Select Level</option>
            <option value="Sedentary">Sedentary</option>
            <option value="Lightly Active">Lightly Active</option>
            <option value="Moderately Active">Moderately Active</option>
            <option value="Very Active">Very Active</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Health Goal</label>
          <select name="healthGoal" value={formData.healthGoal} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required>
            <option value="">Select Goal</option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Weight Gain">Weight Gain</option>
            <option value="Muscle Building">Muscle Building</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Workout Experience</label>
          <select name="workoutExperience" value={formData.workoutExperience} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required>
            <option value="">Select Experience</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Preferred Workout Split</label>
          <select name="workoutSplit" value={formData.workoutSplit} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required>
            <option value="">Select Split</option>
            <option value="Push Pull Legs">Push Pull Legs</option>
            <option value="Bro Split">Bro Split</option>
            <option value="Upper Lower">Upper Lower</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Food Preference</label>
          <select name="foodPreference" value={formData.foodPreference} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required>
            <option value="">Select Preference</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
            <option value="Vegan">Vegan</option>
          </select>
        </div>
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Water Goal (L/day)</label>
            <input type="number" name="waterGoal" value={formData.waterGoal} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Step Goal (/day)</label>
            <input type="number" name="stepGoal" value={formData.stepGoal} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-health-500" required />
          </div>
        </div>
      </div>
    </div>
  );

  const renderWealthStep = () => (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">Financial Profile</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Profession</label>
          <input type="text" name="profession" value={formData.profession} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-wealth-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Monthly Salary (₹)</label>
          <input type="number" name="monthlySalary" value={formData.monthlySalary} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-wealth-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Monthly Expenses (₹)</label>
          <input type="number" name="monthlyExpenses" value={formData.monthlyExpenses} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-wealth-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Existing Savings (₹)</label>
          <input type="number" name="existingSavings" value={formData.existingSavings} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-wealth-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Existing Investments (₹)</label>
          <input type="number" name="existingInvestments" value={formData.existingInvestments} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-wealth-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Emergency Fund Available (₹)</label>
          <input type="number" name="emergencyFund" value={formData.emergencyFund} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-wealth-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Risk Tolerance</label>
          <select name="riskTolerance" value={formData.riskTolerance} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-wealth-500" required>
            <option value="">Select Level</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Investment Preference</label>
          <select name="investmentPreference" value={formData.investmentPreference} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-wealth-500" required>
            <option value="">Select Preference</option>
            <option value="Stocks">Stocks</option>
            <option value="Mutual Funds">Mutual Funds</option>
            <option value="SIP">SIP</option>
            <option value="Mixed">Mixed</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Primary Financial Goal</label>
          <select name="financialGoal" value={formData.financialGoal} onChange={handleChange} className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-wealth-500" required>
            <option value="">Select Goal</option>
            <option value="Save Money">Save Money</option>
            <option value="Build Wealth">Build Wealth</option>
            <option value="Retirement">Retirement</option>
            <option value="Emergency Fund">Emergency Fund</option>
            <option value="House Purchase">House Purchase</option>
            <option value="Vehicle Purchase">Vehicle Purchase</option>
          </select>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-3xl w-full">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Welcome to H&W Tracker</h1>
          <p className="text-slate-600 dark:text-slate-400">Let's set up your profile to personalize your experience.</p>
        </div>

        <div className="glass rounded-2xl p-6 md:p-8 shadow-xl">
          {/* Progress Bar */}
          <div className="flex justify-between items-center mb-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className={`flex-1 h-2 rounded-full mx-1 ${step >= item ? (item === 3 ? 'bg-wealth-500' : 'bg-health-500') : 'bg-slate-200 dark:bg-slate-700'}`} />
            ))}
          </div>

          <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {step === 1 && renderHealthStep1()}
                {step === 2 && renderHealthStep2()}
                {step === 3 && renderWealthStep()}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex justify-between">
              {step > 1 ? (
                <button type="button" onClick={handleBack} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                  <FiArrowLeft /> Back
                </button>
              ) : (
                <div></div>
              )}
              
              {step < 3 ? (
                <button type="submit" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-health-500 text-white hover:bg-health-600 transition-colors">
                  Next <FiArrowRight />
                </button>
              ) : (
                <button type="submit" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-wealth-500 text-white hover:bg-wealth-600 transition-colors">
                  Complete Setup <FiCheck />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;

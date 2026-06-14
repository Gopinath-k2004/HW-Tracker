import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FiUser, FiActivity, FiDollarSign, FiHeart, FiPieChart, FiTarget, FiEdit2, FiSave, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Profile = () => {
  const { userProfile, user, saveOnboardingData, profilePic, setProfilePic } = useAuth();
  const { theme } = useTheme();
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(userProfile || {});
  const [tempPic, setTempPic] = useState(profilePic);

  if (!userProfile) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempPic(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    saveOnboardingData(formData);
    if (tempPic !== profilePic) {
      setProfilePic(tempPic);
      localStorage.setItem('hw_profile_picture', tempPic);
    }
    setIsEditing(false);
    toast.success("Profile updated successfully!");
  };

  const handleCancel = () => {
    setFormData(userProfile);
    setTempPic(profilePic);
    setIsEditing(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div className="flex items-center gap-6">
          <div className="relative group w-24 h-24 rounded-full bg-gradient-to-tr from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center overflow-hidden border-4 border-white dark:border-slate-800 shadow-lg text-4xl text-slate-400">
            {tempPic ? (
              <img src={tempPic} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <FiUser />
            )}
            
            {isEditing && (
              <label className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                <FiEdit2 size={20} />
                <span className="text-xs mt-1">Change</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            )}
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">{userProfile.fullName || user?.name || 'User Profile'}</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">{user?.email}</p>
          </div>
        </div>
        {!isEditing ? (
          <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-4 py-2 bg-slate-800 dark:bg-white text-white dark:text-slate-800 rounded-xl font-bold hover:opacity-90 transition-opacity">
            <FiEdit2 /> Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={handleCancel} className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-xl font-bold hover:bg-red-200 transition-colors">
              <FiX /> Cancel
            </button>
            <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 transition-colors">
              <FiSave /> Save
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Health Details */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 relative overflow-hidden border border-health-200 dark:border-health-900/30">
          <div className="absolute top-0 right-0 p-8 opacity-5 text-health-500 transform translate-x-4 -translate-y-4">
            <FiHeart size={100} />
          </div>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-health-600 dark:text-health-400">
            <FiActivity /> Health Profile
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-slate-500 mb-1">Age</p>
              {isEditing ? (
                <input type="number" name="age" value={formData.age || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700" />
              ) : <p className="font-bold text-lg">{userProfile.age} yrs</p>}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Gender</p>
              {isEditing ? (
                <select name="gender" value={formData.gender || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              ) : <p className="font-bold text-lg">{userProfile.gender}</p>}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Height (cm)</p>
              {isEditing ? (
                <input type="number" name="height" value={formData.height || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700" />
              ) : <p className="font-bold text-lg">{userProfile.height} cm</p>}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Weight (kg)</p>
              {isEditing ? (
                <input type="number" name="weight" value={formData.weight || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700" />
              ) : <p className="font-bold text-lg">{userProfile.weight} kg</p>}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Goal</p>
              {isEditing ? (
                <select name="healthGoal" value={formData.healthGoal || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <option value="Weight Loss">Weight Loss</option>
                  <option value="Weight Gain">Weight Gain</option>
                  <option value="Muscle Building">Muscle Building</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              ) : <p className="font-bold text-lg">{userProfile.healthGoal}</p>}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Activity Level</p>
              {isEditing ? (
                <select name="activityLevel" value={formData.activityLevel || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <option value="Sedentary">Sedentary</option>
                  <option value="Lightly Active">Lightly Active</option>
                  <option value="Moderately Active">Moderately Active</option>
                  <option value="Very Active">Very Active</option>
                </select>
              ) : <p className="font-bold text-lg">{userProfile.activityLevel}</p>}
            </div>
            <div className="col-span-2">
              <p className="text-sm text-slate-500 mb-1">Workout Preference</p>
              {isEditing ? (
                <select name="workoutExperience" value={formData.workoutExperience || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <option value="Push Pull Legs">Push Pull Legs</option>
                  <option value="Bro Split">Bro Split</option>
                  <option value="Full Body">Full Body</option>
                </select>
              ) : <p className="font-bold text-lg">{userProfile.workoutExperience || 'Not Set'}</p>}
            </div>
          </div>
        </motion.div>

        {/* Wealth Details */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-6 relative overflow-hidden border border-wealth-200 dark:border-wealth-900/30">
          <div className="absolute top-0 right-0 p-8 opacity-5 text-wealth-500 transform translate-x-4 -translate-y-4">
            <FiPieChart size={100} />
          </div>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-wealth-600 dark:text-wealth-400">
            <FiDollarSign /> Wealth Profile
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-slate-500 mb-1">Profession</p>
              {isEditing ? (
                <input type="text" name="profession" value={formData.profession || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700" />
              ) : <p className="font-bold text-lg">{userProfile.profession}</p>}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Risk Profile</p>
              {isEditing ? (
                <select name="riskTolerance" value={formData.riskTolerance || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              ) : <p className="font-bold text-lg">{userProfile.riskTolerance}</p>}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Monthly Salary</p>
              {isEditing ? (
                <input type="number" name="monthlySalary" value={formData.monthlySalary || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700" />
              ) : <p className="font-bold text-lg">₹{userProfile.monthlySalary}</p>}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Monthly Expenses</p>
              {isEditing ? (
                <input type="number" name="monthlyExpenses" value={formData.monthlyExpenses || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700" />
              ) : <p className="font-bold text-lg">₹{userProfile.monthlyExpenses}</p>}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Savings</p>
              {isEditing ? (
                <input type="number" name="existingSavings" value={formData.existingSavings || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700" />
              ) : <p className="font-bold text-lg">₹{userProfile.existingSavings}</p>}
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Investments</p>
              {isEditing ? (
                <input type="number" name="existingInvestments" value={formData.existingInvestments || ''} onChange={handleInputChange} className="w-full p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700" />
              ) : <p className="font-bold text-lg">₹{userProfile.existingInvestments}</p>}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;

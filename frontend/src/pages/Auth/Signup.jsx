import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signup, login, setUser, setProfilePic } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);

    console.log("Signup payload:", { name, email, password });

    try {
      const success = await signup(name, email, password);
      console.log("Signup response (success boolean):", success);

      if (success) {
        navigate('/dashboard');
      } else {
        setError('Error creating account. Please try again.');
      }
    } catch (error) {
      console.error("Signup error in UI:", error);
      setError('Unexpected error occurred.');
    }

    setIsLoading(false);
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      const googlePassword = decoded.sub + "_GoogleOAuth123!";
      
      // Attempt to login first
      let success = await login(decoded.email, googlePassword);
      
      // If login fails, they might be a new user, so sign them up
      if (!success) {
        success = await signup(decoded.name, decoded.email, googlePassword);
      }

      if (success) {
        if (decoded.picture) {
          setProfilePic(decoded.picture);
          localStorage.setItem('hw_profile_picture', decoded.picture);
        }
        toast.success('Authenticated with Google successfully!');
        navigate('/dashboard');
      } else {
        toast.error('Google authentication failed with server.');
      }
    } catch (err) {
      console.error(err);
      toast.error('Google signup failed.');
    }
  };

  const handleGoogleError = () => {
    toast.error('Google signup was unsuccessful.');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row-reverse bg-slate-50 dark:bg-slate-950">

      <div className="hidden md:flex md:w-1/2 lg:w-3/5 relative bg-health-50/50 dark:bg-health-900/10 items-center justify-center p-4 lg:p-12">
        <img
          src="/signup-creative.png"
          alt="Health & Wealth Tracking Signup"
          className="w-full h-full max-h-[90vh] object-cover drop-shadow-2xl rounded-2xl"
        />
      </div>

      {/* Left Form Section */}
      <div className="w-full md:w-1/2 lg:w-2/5 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
        {/* Background decorations for the right side */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-health-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-wealth-500/20 rounded-full blur-3xl"></div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass w-full max-w-md p-8 relative overflow-hidden rounded-3xl shadow-2xl border border-white/50 dark:border-slate-800 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-health-500 to-wealth-500"></div>

          <div className="text-center mb-8">
            <Link to="/">
              <img src="/logo.png" alt="Logo" className="h-12 w-auto mx-auto mb-4 bg-white rounded-xl p-1 shadow-sm cursor-pointer" />
            </Link>
            <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">Create Account</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Join H&W Tracker today</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-6 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm flex items-center gap-2">
              <FiAlertCircle className="shrink-0" />
              <p>{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Full Name</label>
              <div className="relative flex items-center w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 transition-all focus-within:ring-2 focus-within:ring-health-500 focus-within:border-transparent overflow-hidden">
                <div className="pl-4 flex items-center pointer-events-none text-slate-400">
                  <FiUser />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-3 pr-4 py-3 bg-transparent text-slate-900 dark:text-white border-none outline-none focus:ring-0"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Email Address</label>
              <div className="relative flex items-center w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 transition-all focus-within:ring-2 focus-within:ring-health-500 focus-within:border-transparent overflow-hidden">
                <div className="pl-4 flex items-center pointer-events-none text-slate-400">
                  <FiMail />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-3 pr-4 py-3 bg-transparent text-slate-900 dark:text-white border-none outline-none focus:ring-0"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Password</label>
              <div className="relative flex items-center w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 transition-all focus-within:ring-2 focus-within:ring-health-500 focus-within:border-transparent overflow-hidden">
                <div className="pl-4 flex items-center pointer-events-none text-slate-400">
                  <FiLock />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-3 pr-12 py-3 bg-transparent text-slate-900 dark:text-white border-none outline-none focus:ring-0"
                  placeholder="Create password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-health-500 to-wealth-500 text-white font-bold text-lg hover:shadow-lg hover:shadow-health-500/30 transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 disabled:shadow-none flex items-center justify-center"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : 'Sign Up'}
            </button>
          </form>

          <div className="mt-8 relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
            </div>
            <div className="relative px-4 bg-white/0 dark:bg-slate-900/0 text-sm text-slate-400 font-medium bg-transparent backdrop-blur-none">
              <span className="bg-white dark:bg-slate-900 px-2 rounded">Or register with</span>
            </div>
          </div>

          <div className="mt-6 w-full flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              useOneTap
              theme="outline"
              size="large"
              text="signup_with"
              width="100%"
            />
          </div>

          <p className="mt-8 text-center text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-health-500 font-bold hover:underline transition-colors">
              Log in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;

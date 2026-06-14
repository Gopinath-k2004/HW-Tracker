import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FoodProvider } from './context/FoodContext';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import Onboarding from './pages/Auth/Onboarding';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import HealthHome from './pages/Health/HealthHome';
import FoodTracker from './pages/Health/FoodTracker';
import FoodHistory from './pages/Health/FoodHistory';
import WealthHome from './pages/Wealth/WealthHome';
import Analytics from './pages/Analytics';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Reports from './pages/Reports';

const ProtectedRoute = ({ children }) => {
  const { user, userProfile, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  if (!userProfile) return <Navigate to="/onboarding" />;
  return children;
};

const OnboardingRoute = ({ children }) => {
  const { user, userProfile, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  if (userProfile) return <Navigate to="/dashboard" />;
  return children;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FoodProvider>
          <Router>
            <Toaster position="top-center" />
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route 
                path="/onboarding" 
                element={
                  <OnboardingRoute>
                    <Onboarding />
                  </OnboardingRoute>
                } 
              />
              
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <MainLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Dashboard />} />
                <Route path="health" element={<HealthHome />} />
                <Route path="health/food" element={<FoodTracker />} />
                <Route path="health/history" element={<FoodHistory />} />
                <Route path="wealth" element={<WealthHome />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="profile" element={<Profile />} />
                <Route path="settings" element={<Settings />} />
                <Route path="reports" element={<Reports />} />
              </Route>
            </Routes>
          </Router>
        </FoodProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

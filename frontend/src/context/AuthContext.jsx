import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [profilePic, setProfilePic] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('hw_user');
    const storedProfile = localStorage.getItem('hw_user_profile');
    const storedPic = localStorage.getItem('hw_profile_picture');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedProfile) {
      setUserProfile(JSON.parse(storedProfile));
    }
    if (storedPic) {
      setProfilePic(storedPic);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const res = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        const userData = await res.json();
        setUser(userData);
        localStorage.setItem('hw_user', JSON.stringify(userData));

        // Try fetching profile
        try {
          const profileRes = await fetch(`http://localhost:8080/api/profile/${userData.id}`);
          if (profileRes.ok) {
            const profileData = await profileRes.json();
            setUserProfile(profileData);
            localStorage.setItem('hw_user_profile', JSON.stringify(profileData));
          }
        } catch (profileErr) {
          console.error('Failed to fetch profile', profileErr);
        }

        toast.success('Logged in successfully!');
        return true;
      } else {
        let errorMsg = 'Invalid credentials or server down.';
        try {
          const errorData = await res.json();
          if (errorData.message) errorMsg = errorData.message;
        } catch (e) { }
        toast.error(errorMsg);
        return false;
      }
    } catch (err) {
      console.error(err);
      toast.error('Network error. Please try again.');
      return false;
    }
  };

  const signup = async (name, email, password) => {
    try {
      console.log("AuthContext: Initiating fetch to /api/auth/signup");
      const res = await fetch('http://localhost:8080/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      console.log("Signup response status:", res.status);
      if (res.ok) {
        const userData = await res.json();
        console.log("Signup userData:", userData);
        setUser(userData);
        localStorage.setItem('hw_user', JSON.stringify(userData));
        toast.success('Account created successfully!');
        return true;
      } else {
        let errorMsg = 'Failed to create account.';
        try {
          const errorData = await res.json();
          console.error("Signup error response data:", errorData);
          if (errorData.message) errorMsg = errorData.message;
        } catch (e) {
          console.error("Could not parse error JSON:", e);
        }
        console.error("Signup failed:", errorMsg);
        toast.error(errorMsg);
        return false;
      }
    } catch (err) {
      console.error("Signup fetch exception:", err);
      console.error("Response:", err?.response);
      toast.error('Network error. Failed to create account.');
      return false;
    }
  };

  const saveOnboardingData = async (data) => {
    if (!user) return;
    try {
      const res = await fetch(`http://localhost:8080/api/profile/${user.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        const profileData = await res.json();
        setUserProfile(profileData);
        localStorage.setItem('hw_user_profile', JSON.stringify(profileData));
        toast.success('Profile setup complete!');
        return true;
      } else {
        toast.error('Failed to save profile. Server error.');
        return false;
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to save profile.');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setUserProfile(null);
    setProfilePic(null);
    localStorage.removeItem('hw_user');
    localStorage.removeItem('hw_user_profile');
    localStorage.removeItem('hw_profile_picture');
    toast.success('Logged out');
  };

  return (
    <AuthContext.Provider value={{ user, setUser, userProfile, setUserProfile, profilePic, setProfilePic, loading, login, signup, logout, saveOnboardingData }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

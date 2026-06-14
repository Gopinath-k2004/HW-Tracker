import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiHeart, FiPieChart, FiArrowRight, FiActivity, FiDollarSign, FiGithub, FiTwitter, FiLinkedin } from 'react-icons/fi';

const Landing = () => {
  const navigate = useNavigate();

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 overflow-hidden font-sans text-slate-800 dark:text-slate-100">
      {/* Navbar */}
      <nav className="fixed w-full top-0 z-50 glass bg-white/70 dark:bg-slate-900/70 backdrop-blur-lg border-b border-slate-200/50 dark:border-slate-800/50 transition-colors">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <img src="/logo.png" alt="H&W Tracker" className="h-10 w-auto bg-white rounded-lg p-1 shadow-sm" />
          </div>
          <div className="hidden md:flex gap-8 items-center font-medium">
            <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-health-500 transition-colors cursor-pointer">About</a>
            <a href="#services" onClick={(e) => scrollToSection(e, 'services')} className="hover:text-wealth-500 transition-colors cursor-pointer">Services</a>
            <Link to="/login" className="hover:text-health-500 transition-colors">Log In</Link>
            <Link to="/signup" className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2 rounded-full font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-40 pb-24 lg:pt-48 lg:pb-32">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
              Master Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-health-500 to-emerald-400">Health</span> & <span className="text-transparent bg-clip-text bg-gradient-to-r from-wealth-500 to-blue-400">Wealth</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              The ultimate lifestyle management platform. We seamlessly integrate intelligent financial planning with AI-powered health monitoring into one beautiful, premium dashboard. 
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/signup" className="flex items-center justify-center gap-2 bg-gradient-to-r from-health-500 to-wealth-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-health-500/30 transition-all hover:-translate-y-1">
                Start Your Journey <FiArrowRight />
              </Link>
            </div>
          </motion.div>

          {/* Right Side (Animated Mockup) */}
          <motion.div 
            className="flex-1 relative w-full h-[500px] hidden md:block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div 
              className="absolute top-10 left-10 glass bg-white/80 dark:bg-slate-800/80 p-6 w-64 z-20 shadow-2xl border-t-4 border-t-health-500 rounded-2xl backdrop-blur-xl"
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-health-100 dark:bg-health-900/30 text-health-500 rounded-xl">
                  <FiActivity size={24} />
                </div>
                <div>
                  <h3 className="font-bold">Health Score</h3>
                  <p className="text-sm text-slate-500">Excellent</p>
                </div>
              </div>
              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div className="h-full bg-health-500" initial={{ width: 0 }} animate={{ width: "85%" }} transition={{ duration: 1.5, delay: 1 }} />
              </div>
            </motion.div>

            <motion.div 
              className="absolute bottom-10 right-10 glass bg-white/80 dark:bg-slate-800/80 p-6 w-64 z-20 shadow-2xl border-t-4 border-t-wealth-500 rounded-2xl backdrop-blur-xl"
              animate={{ y: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-wealth-100 dark:bg-wealth-900/30 text-wealth-500 rounded-xl">
                  <FiDollarSign size={24} />
                </div>
                <div>
                  <h3 className="font-bold">Total Savings</h3>
                  <p className="text-sm text-green-500 font-medium">+12.5% this month</p>
                </div>
              </div>
              <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">$24,500</h2>
            </motion.div>

            <div className="absolute inset-16 bg-gradient-to-tr from-health-200 to-wealth-200 dark:from-health-900/40 dark:to-wealth-900/40 rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute inset-4 bg-slate-100 dark:bg-slate-900 rounded-3xl shadow-2xl border border-white/40 dark:border-white/10 overflow-hidden flex flex-col p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                {/* Abstract UI representation */}
                <div className="flex gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 w-full rounded-2xl overflow-hidden relative">
                  <img src="/dashboard-mockup.png" alt="H&W Dashboard Preview" className="w-full h-full object-cover" />
                </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white dark:bg-slate-900 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Vision</h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-health-500 to-wealth-500 mx-auto rounded-full mb-8"></div>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
              We believe that true prosperity is the intersection of physical vitality and financial security. H&W Tracker eliminates the need for multiple fragmented apps by providing a unified, intelligent ecosystem to optimize your diet, workouts, savings, and investments in one harmonious place.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Services</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">Discover the powerful tools designed to elevate your lifestyle.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Service 1: Health */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-100 dark:border-slate-800 group"
            >
              <div className="h-64 bg-health-50 dark:bg-health-900/20 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-health-400/20 to-transparent group-hover:opacity-100 transition-opacity"></div>
                <FiHeart className="text-9xl text-health-500/20 absolute -right-10 -bottom-10 transform group-hover:scale-110 transition-transform duration-500" />
                <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop" alt="Health Management" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8 relative bg-white dark:bg-slate-900">
                <div className="w-14 h-14 bg-health-500 text-white rounded-2xl flex items-center justify-center absolute -top-7 right-8 shadow-lg">
                  <FiActivity size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">Health Management</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3">
                  Track your calories, macros, daily steps, and workout streaks. Get intelligent, AI-driven recommendations tailored specifically to your weight loss or muscle building goals.
                </p>
                <Link to="/signup" className="inline-flex items-center gap-2 text-health-600 dark:text-health-400 font-bold hover:gap-3 transition-all">
                  Explore Health <FiArrowRight />
                </Link>
              </div>
            </motion.div>

            {/* Service 2: Wealth */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-100 dark:border-slate-800 group"
            >
              <div className="h-64 bg-wealth-50 dark:bg-wealth-900/20 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-wealth-400/20 to-transparent group-hover:opacity-100 transition-opacity"></div>
                <FiPieChart className="text-9xl text-wealth-500/20 absolute -left-10 -top-10 transform group-hover:scale-110 transition-transform duration-500" />
                <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop" alt="Wealth Management" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8 relative bg-white dark:bg-slate-900">
                <div className="w-14 h-14 bg-wealth-500 text-white rounded-2xl flex items-center justify-center absolute -top-7 right-8 shadow-lg">
                  <FiDollarSign size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">Wealth Management</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3">
                  Monitor your net worth, expenses, and investment portfolios. Utilize our smart SIP calculators and intelligent 50/30/20 budgeting tools to secure your financial future.
                </p>
                <Link to="/signup" className="inline-flex items-center gap-2 text-wealth-600 dark:text-wealth-400 font-bold hover:gap-3 transition-all">
                  Explore Wealth <FiArrowRight />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <img src="/logo.png" alt="Logo" className="h-10 w-auto bg-slate-100 dark:bg-white rounded-lg p-1" />
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
                Premium lifestyle management platform for modern professionals aiming to conquer their physical and financial goals.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-health-500 hover:text-white transition-colors"><FiTwitter /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-wealth-500 hover:text-white transition-colors"><FiLinkedin /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"><FiGithub /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 dark:text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-500 dark:text-slate-400 text-sm">
                <li><a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-health-500 transition-colors cursor-pointer">About Us</a></li>
                <li><a href="#services" onClick={(e) => scrollToSection(e, 'services')} className="hover:text-health-500 transition-colors cursor-pointer">Features</a></li>
                <li><a href="#" className="hover:text-health-500 transition-colors">Pricing</a></li>
                <li><Link to="/login" className="hover:text-health-500 transition-colors">Sign In</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 dark:text-white mb-4">Services</h4>
              <ul className="space-y-2 text-slate-500 dark:text-slate-400 text-sm">
                <li><a href="#" className="hover:text-wealth-500 transition-colors">Health Tracking</a></li>
                <li><a href="#" className="hover:text-wealth-500 transition-colors">Wealth Management</a></li>
                <li><a href="#" className="hover:text-wealth-500 transition-colors">Smart Analytics</a></li>
                <li><a href="#" className="hover:text-wealth-500 transition-colors">Goal Setting</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 dark:text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-slate-500 dark:text-slate-400 text-sm">
                <li>support@hwtracker.com</li>
                <li>1-800-HW-TRACK</li>
                <li>123 Innovation Drive</li>
                <li>Tech City, TC 10101</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-400">
            <p>&copy; {new Date().getFullYear()} H&W Tracker. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-slate-800 dark:hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-slate-800 dark:hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;

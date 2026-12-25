import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, User, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login - in real app would verify credentials
    navigate('/dashboard');
  };

  return (
    <div className="pt-32 pb-24 px-4 flex items-center justify-center bg-bg min-h-screen">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white p-10 rounded-2xl shadow-xl border border-border"
      >
        <AnimatePresence>
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, height: 0, scale: 0.9 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.9 }}
              className="mb-8 p-4 bg-green-50 rounded-xl border border-green-200 flex items-center gap-3 overflow-hidden"
            >
              <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
              <p className="text-sm text-green-800 font-medium leading-tight">{successMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-10"
        >
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-text-main">Voter Login</h2>
          <p className="text-text-sub mt-2 text-sm italic">Sign in to cast your vote securely</p>
        </motion.div>

        <form onSubmit={handleLogin} className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-2"
          >
            <label className="text-xs font-semibold text-text-sub uppercase tracking-wider flex items-center gap-2">
              <User className="w-3 h-3" />
              Username
            </label>
            <input
              type="text"
              required
              className="input-field"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-2"
          >
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-text-sub uppercase tracking-wider flex items-center gap-2">
                <Lock className="w-3 h-3" />
                Password
              </label>
              <button 
                type="button"
                onClick={() => navigate('/forgot-password')}
                className="text-xs text-primary font-bold hover:underline transition-all"
              >
                Forgot Password?
              </button>
            </div>
            <input
              type="password"
              required
              className="input-field"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full btn-primary flex items-center justify-center gap-2 group"
          >
            Sign In
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </form>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 pt-8 border-t border-border text-center"
        >
          <p className="text-text-sub text-sm">
            Don't have an account?{' '}
            <a href="#" className="text-primary font-bold hover:underline">
              Register Now
            </a>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

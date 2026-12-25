import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-2xl shadow-lg border border-border"
      >
        <div className="flex justify-between items-center mb-8 border-b border-border pb-6">
          <div>
            <h1 className="text-2xl font-bold text-text-main">Voter Dashboard</h1>
            <p className="text-text-sub">Welcome back to the Online Voting System</p>
          </div>
          <button 
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 text-text-sub hover:text-red-500 transition-colors font-medium"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -5 }}
            className="p-6 bg-blue-50 rounded-xl border border-blue-100 cursor-pointer group"
          >
            <h3 className="font-bold text-blue-900 mb-2">Available Elections</h3>
            <p className="text-sm text-blue-700 font-medium">National General Election 2026</p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md shadow-blue-500/20"
            >
              Cast Vote
            </motion.button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -5 }}
            className="p-6 bg-green-50 rounded-xl border border-green-100"
          >
            <h3 className="font-bold text-green-900 mb-2">Voter Status</h3>
            <div className="flex items-center gap-2 text-green-700 font-bold">
              <CheckCircle className="w-5 h-5 text-green-500" />
              Verified & Active
            </div>
            <p className="mt-2 text-sm text-green-800 italic">Your identity is secure and verified.</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

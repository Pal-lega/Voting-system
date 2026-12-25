import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import { Users, Vote, TrendingUp, Award, Lock, LogIn, CheckCircle2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const voteData = [
  { name: 'A', votes: 450, color: '#F97316', male: 250, female: 190, other: 10 },
  { name: 'B', votes: 320, color: '#2563EB', male: 160, female: 150, other: 10 },
  { name: 'C', votes: 210, color: '#8B5CF6', male: 120, female: 85, other: 5 },
  { name: 'Other', votes: 120, color: '#6B7280', male: 70, female: 45, other: 5 },
];

const genderData = [
  { name: 'Male', value: 600, color: '#3B82F6' },
  { name: 'Female', value: 470, color: '#F472B6' },
  { name: 'Other', value: 30, color: '#9CA3AF' },
];

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const voters = JSON.parse(localStorage.getItem('voters') || '[]');
  
  const maleCount = voters.filter((v: any) => v.gender === 'male').length;
  const femaleCount = voters.filter((v: any) => v.gender === 'female').length;
  const otherCount = voters.filter((v: any) => v.gender === 'other').length;
  const totalVoters = voters.length;

  const dynamicGenderData = [
    { name: 'Male', value: maleCount, color: '#3B82F6' },
    { name: 'Female', value: femaleCount, color: '#F472B6' },
    { name: 'Other', value: otherCount, color: '#9CA3AF' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'pal0507') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="pt-32 pb-24 px-4 flex items-center justify-center bg-bg min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white p-10 rounded-2xl shadow-xl border border-border"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-text-main">Admin Access</h2>
            <p className="text-text-sub mt-2 text-sm">Please enter the administrator password to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-text-sub uppercase tracking-wider">Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
            </div>

            <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2">
              <LogIn className="w-4 h-4" />
              Unlock Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const totalVotes = voteData.reduce((acc, curr) => acc + curr.votes, 0);
  const winner = [...voteData].sort((a, b) => b.votes - a.votes)[0];

  return (
    <div className="pt-24 pb-24 px-8 bg-bg min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-text-main">Election Control Panel</h1>
            <p className="text-sm text-text-sub mt-1">Last update: {new Date().toLocaleTimeString()}</p>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-border shadow-sm">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-xs font-medium text-text-sub">AI Engine Online</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Demographics Card */}
          <div className="card">
            <div className="card-title">Voter Demographics</div>
            <div className="stat-value">{totalVoters}</div>
            <div className="flex h-6 rounded-full overflow-hidden my-4">
              <div className="bg-[#3B82F6]" style={{ width: `${totalVoters ? (maleCount / totalVoters) * 100 : 0}%` }} />
              <div className="bg-[#F472B6]" style={{ width: `${totalVoters ? (femaleCount / totalVoters) * 100 : 0}%` }} />
              <div className="bg-[#9CA3AF]" style={{ width: `${totalVoters ? (otherCount / totalVoters) * 100 : 0}%` }} />
            </div>
            <div className="flex flex-wrap gap-4 text-[11px] text-text-sub font-medium">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#3B82F6]" /> Male ({totalVoters ? Math.round((maleCount / totalVoters) * 100) : 0}%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#F472B6]" /> Female ({totalVoters ? Math.round((femaleCount / totalVoters) * 100) : 0}%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#9CA3AF]" /> Other ({totalVoters ? Math.round((otherCount / totalVoters) * 100) : 0}%)
              </span>
            </div>
          </div>

          {/* Party Standings Card */}
          <div className="card lg:col-span-2">
            <div className="card-title">Live Party Standings</div>
            <div className="h-[120px] mt-4 flex items-end gap-3">
              {voteData.map((party) => (
                <div key={party.name} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${(party.votes / winner.votes) * 100}%` }}
                    className="w-full rounded-t-lg"
                    style={{ backgroundColor: party.color }}
                  />
                  <div className="text-[10px] text-text-sub font-bold uppercase whitespace-nowrap">{party.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Registrations */}
          <div className="card lg:col-span-2">
            <div className="card-title">Recent Registrations</div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-3 text-[11px] uppercase tracking-wider text-text-sub font-bold">Voter Name</th>
                    <th className="pb-3 text-[11px] uppercase tracking-wider text-text-sub font-bold">Gender</th>
                    <th className="pb-3 text-[11px] uppercase tracking-wider text-text-sub font-bold">Biometric Status</th>
                    <th className="pb-3 text-[11px] uppercase tracking-wider text-text-sub font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {voters.length > 0 ? voters.slice(-5).reverse().map((voter: any) => (
                    <tr key={voter.id}>
                      <td className="py-4 flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-primary font-bold text-xs">
                          {voter.name[0]}{voter.surname[0]}
                        </div>
                        <span className="text-sm font-medium">{voter.name} {voter.surname}</span>
                      </td>
                      <td className="py-4 text-sm text-text-sub capitalize">{voter.gender}</td>
                      <td className="py-4">
                        <span className="text-xs font-bold text-success flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          {voter.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <button className="text-xs font-bold text-primary hover:underline">View</button>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-text-sub text-sm italic">No registrations yet</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Face Recognition Health */}
          <div className="card">
            <div className="card-title">Face Recognition Health</div>
            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg border border-green-100 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-success">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-bold text-text-main">AI Engine Online</div>
                <div className="text-xs text-text-sub">99.8% Match Rate</div>
              </div>
            </div>
            <p className="text-[11px] leading-relaxed text-text-sub">
              Registration includes live image capture. System performs 3D mapping before enabling voting ballot.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



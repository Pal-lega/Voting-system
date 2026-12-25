import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Vote, Info, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { cn } from '@/src/lib/utils';

const parties = [
  { id: 'bjp', name: 'BJP', color: '#F97316', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Bharatiya_Janata_Party_logo.svg/1200px-Bharatiya_Janata_Party_logo.svg.png' },
  { id: 'rashtrwadi', name: 'Rashtrawadi', color: '#2563EB', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Nationalist_Congress_Party_Logo.svg/1200px-Nationalist_Congress_Party_Logo.svg.png' },
  { id: 'manse', name: 'Manse', color: '#8B5CF6', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Maharashtra_Navnirman_Sena_Flag.svg/1200px-Maharashtra_Navnirman_Sena_Flag.svg.png' },
  { id: 'other', name: 'Other', color: '#6B7280', logo: 'https://cdn-icons-png.flaticon.com/512/25/25694.png' },
];

export default function Voting() {
  const [selectedParty, setSelectedParty] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleVote = () => {
    if (!selectedParty) return;
    setIsConfirming(true);
  };

  const confirmVote = () => {
    setHasVoted(true);
    setIsConfirming(false);
    setShowToast(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#2563EB', '#F97316', '#8B5CF6']
    });
    
    // Auto hide toast after 5 seconds
    setTimeout(() => setShowToast(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 px-4 bg-bg min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-text-main mb-4">Cast Your Vote</h2>
          <p className="text-text-sub text-sm">Select your preferred candidate/party and confirm your choice securely</p>
        </div>

        {hasVoted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card max-w-lg mx-auto text-center py-12"
          >
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h3 className="text-xl font-bold text-text-main mb-4">Ballot Submitted Successfully</h3>
            <p className="text-text-sub text-sm mb-8 px-6">
              Your vote has been recorded and encrypted. Thank you for participating in the democratic process.
            </p>
            <a href="/" className="btn-primary inline-block">
              Return to Home
            </a>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {parties.map((party) => (
                <motion.button
                  key={party.id}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedParty(party.id)}
                  className={cn(
                    "relative p-6 rounded-2xl border-2 transition-all flex items-center gap-6 text-left group",
                    selectedParty === party.id 
                      ? "border-primary bg-blue-50/30 ring-4 ring-blue-100" 
                      : "border-border bg-white hover:border-blue-200"
                  )}
                >
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center p-2 bg-white shadow-sm border border-border group-hover:scale-105 transition-transform">
                    <img src={party.logo} alt={party.name} className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-text-main">{party.name}</h3>
                    <p className="text-[10px] font-bold text-text-sub uppercase tracking-widest">Official Candidate</p>
                  </div>
                  {selectedParty === party.id && (
                    <div className="absolute top-4 right-4">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                  )}
                </motion.button>
              ))}
            </div>

            <div className="bg-blue-50 p-5 rounded-xl border border-blue-100 mb-10 flex gap-4">
              <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xs text-blue-900 leading-relaxed">
                <strong>Important:</strong> Voting is a one-time action. Once you confirm your choice, your ballot will be sealed and cannot be modified.
              </p>
            </div>

            <button
              onClick={handleVote}
              disabled={!selectedParty}
              className={cn(
                "w-full py-5 btn-primary flex items-center justify-center gap-3 text-lg",
                !selectedParty && "opacity-50 cursor-not-allowed"
              )}
            >
              <Vote className="w-6 h-6" />
              Cast My Vote
            </button>
          </>
        )}
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {isConfirming && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-text-main/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-md w-full bg-white p-8 rounded-2xl shadow-2xl border border-border"
            >
              <h3 className="text-xl font-bold text-text-main mb-4">Confirm Your Selection</h3>
              <p className="text-text-sub text-sm mb-8 leading-relaxed">
                You are about to vote for <span className="font-bold text-primary">{parties.find(p => p.id === selectedParty)?.name}</span>. Are you sure you wish to proceed?
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setIsConfirming(false)}
                  className="flex-1 py-4 bg-gray-100 text-text-sub font-bold rounded-xl hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmVote}
                  className="flex-1 py-4 btn-primary"
                >
                  Confirm Vote
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Toast Popup */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-10 left-1/2 z-[200] bg-text-main text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 min-w-[320px]"
          >
            <div className="w-10 h-10 bg-success rounded-full flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div className="flex-grow">
              <h4 className="font-bold text-sm">Thank you for voting!</h4>
              <p className="text-[10px] opacity-70">Your registration was successful and vote counted.</p>
            </div>
            <button onClick={() => setShowToast(false)} className="p-1 hover:bg-white/10 rounded-full transition-colors">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


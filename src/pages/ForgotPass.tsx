import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Hash, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type Step = 'phone' | 'otp' | 'success';

export default function ForgotPassword() {
  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending OTP
    setStep('otp');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate verifying OTP
    setStep('success');
  };

  const containerVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div className="pt-32 pb-24 px-4 flex items-center justify-center bg-bg min-h-screen">
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white p-10 rounded-2xl shadow-xl border border-border overflow-hidden"
      >
        <motion.button 
          layout
          onClick={() => step === 'phone' ? navigate('/login') : setStep('phone')}
          className="flex items-center gap-2 text-text-sub hover:text-primary transition-colors mb-8 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          {step === 'phone' ? 'Back to Login' : 'Change Phone Number'}
        </motion.button>

        <AnimatePresence mode="wait">
          {step === 'phone' && (
            <motion.div
              key="phone-step"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4"
                >
                  <Phone className="w-8 h-8 text-primary" />
                </motion.div>
                <h2 className="text-2xl font-bold text-text-main">Forgot Password</h2>
                <p className="text-text-sub mt-2 text-sm italic">Enter your registered phone number</p>
              </div>

              <form onSubmit={handlePhoneSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-text-sub uppercase tracking-wider flex items-center gap-2">
                    <Phone className="w-3 h-3" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="\d{10}"
                    maxLength={10}
                    className="input-field"
                    placeholder="Enter 10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2 group"
                >
                  Send OTP
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </form>
            </motion.div>
          )}

          {step === 'otp' && (
            <motion.div
              key="otp-step"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <motion.div 
                   initial={{ scale: 0.5, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4"
                >
                  <Hash className="w-8 h-8 text-primary" />
                </motion.div>
                <h2 className="text-2xl font-bold text-text-main">Verify OTP</h2>
                <p className="text-text-sub mt-2 text-sm text-balance leading-relaxed">
                  We've sent a code via SMS to <br />
                  <span className="font-bold text-text-main text-base">{phone}</span>
                </p>
              </div>

              <form onSubmit={handleOtpSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-text-sub uppercase tracking-wider flex items-center gap-2">
                    <Hash className="w-3 h-3" />
                    Enter 6-digit OTP
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    required
                    autoFocus
                    className="input-field text-center text-3xl tracking-[0.5em] font-mono py-4"
                    placeholder="000000"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2 group"
                >
                  Verify Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <p className="text-center text-sm text-text-sub">
                  Didn't receive code?{' '}
                  <button type="button" className="text-primary font-bold hover:underline">
                    Resend SMS
                  </button>
                </p>
              </form>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div
              key="success-step"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.2 }}
              className="text-center space-y-6 py-4"
            >
              <motion.div 
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', damping: 12 }}
                className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-100"
              >
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </motion.div>
              <div>
                <h2 className="text-2xl font-bold text-text-main">OTP Verified!</h2>
                <p className="text-text-sub mt-2 text-sm px-4">Your identity has been confirmed. You can now securely reset your password.</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/reset-password')}
                className="w-full btn-primary"
              >
                Reset Password
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

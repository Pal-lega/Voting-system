import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, IdCard, Phone, Lock, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import confetti from 'canvas-confetti';

const steps = [
  { id: 1, title: 'Personal', icon: User },
  { id: 2, title: 'Identity', icon: IdCard },
  { id: 3, title: 'Contact', icon: Phone },
  { id: 4, title: 'Account', icon: Lock },
];

export default function Register() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    middleName: '',
    gender: '',
    dob: '',
    aadhar: '',
    voterId: '',
    address: '',
    mobile: '',
    otp: '',
    username: '',
    password: '',
  });

  const [isRegistered, setIsRegistered] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [countryCode, setCountryCode] = useState('+91');
  const [popup, setPopup] = useState<{ text: string; type: 'error' | 'success' } | null>(null);

  const calculateAge = (dobString: string) => {
    if (!dobString) return 0;
    const today = new Date();
    const birthDate = new Date(dobString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleSendOTP = () => {
    if (!/^\d{10}$/.test(formData.mobile)) {
      setPopup({ text: "enter valid mobile no", type: 'error' });
      return;
    }
    setOtpSent(true);
    setPopup({ text: "otp send succesfully", type: 'success' });
  };

  const handleNext = () => {
    const existingUsers = JSON.parse(localStorage.getItem('voters') || '[]');

    if (currentStep === 1) {
      if (!formData.name || !formData.surname || !formData.middleName || !formData.gender || !formData.dob) {
        setPopup({ text: "Please fill all required fields including Middle Name.", type: 'error' });
        return;
      }
      const age = calculateAge(formData.dob);
      if (age < 21) {
        setPopup({ text: "You are not eligible to register for voting as your age is below 21.", type: 'error' });
        return;
      }
    }

    if (currentStep === 2) {
      if (!formData.aadhar || !formData.voterId || !formData.address) {
        setPopup({ text: "Please fill all required fields.", type: 'error' });
        return;
      }
      if (!/^\d{12}$/.test(formData.aadhar)) {
        setPopup({ text: "enter valid adhar no", type: 'error' });
        return;
      }
      
      const isAadharRegistered = existingUsers.some((user: any) => user.aadhar === formData.aadhar);
      if (isAadharRegistered) {
        setPopup({ text: "registerd alredy", type: 'error' });
        return;
      }
    }

    if (currentStep === 3) {
      if (!formData.mobile) {
        setPopup({ text: "enter valid mobile no", type: 'error' });
        return;
      }
      if (!/^\d{10}$/.test(formData.mobile)) {
        setPopup({ text: "enter valid mobile no", type: 'error' });
        return;
      }

      const isMobileRegistered = existingUsers.some((user: any) => user.mobile === formData.mobile);
      if (isMobileRegistered) {
        setPopup({ text: "registerd alredy", type: 'error' });
        return;
      }

      if (!otpSent) {
        setPopup({ text: "Please send and verify OTP first.", type: 'error' });
        return;
      }
      if (!formData.otp) {
        setPopup({ text: "Please enter the OTP.", type: 'error' });
        return;
      }
    }

    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    const existingUsers = JSON.parse(localStorage.getItem('voters') || '[]');
    const newUser = {
      ...formData,
      id: Date.now(),
      registrationDate: new Date().toISOString(),
      status: 'Verified'
    };
    localStorage.setItem('voters', JSON.stringify([...existingUsers, newUser]));

    setIsRegistered(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#2563EB', '#F97316', '#8B5CF6']
    });
  };

  if (isRegistered) {
    return (
      <div className="pt-32 pb-24 flex items-center justify-center px-4 bg-bg min-h-screen">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card max-w-md w-full text-center py-12"
        >
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-success" />
          </div>
          <h2 className="text-3xl font-bold text-text-main mb-4">Registration Successful!</h2>
          <p className="text-text-sub mb-8 px-6">
            Your voter profile has been created. You can now proceed to face verification to cast your vote.
          </p>
          <a href="/login" className="btn-primary block w-full">
            Proceed to Login
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-4 bg-bg min-h-screen">
      <div className="max-w-3xl mx-auto">
        <AnimatePresence>
          {popup && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center border border-border"
              >
                <div className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6",
                  popup.type === 'error' ? "bg-red-50" : "bg-green-50"
                )}>
                  {popup.type === 'error' ? (
                    <Lock className="w-8 h-8 text-red-500" />
                  ) : (
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                  )}
                </div>
                <h3 className={cn(
                  "text-xl font-bold mb-2",
                  popup.type === 'error' ? "text-red-600" : "text-green-600"
                )}>
                  {popup.type === 'error' ? "Attention" : "Success"}
                </h3>
                <p className="text-text-sub text-sm leading-relaxed mb-8">
                  {popup.text}
                </p>
                <button
                  onClick={() => setPopup(null)}
                  className="w-full py-3 bg-text-main text-white font-bold rounded-xl hover:bg-black transition-colors"
                >
                  Close
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 border-2",
                    currentStep >= step.id 
                      ? "bg-primary border-primary text-white shadow-lg shadow-blue-100" 
                      : "bg-white border-border text-text-sub"
                  )}
                >
                  <step.icon className="w-5 h-5" />
                </div>
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-widest hidden sm:block",
                  currentStep >= step.id ? "text-primary" : "text-text-sub"
                )}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
          <div className="h-1.5 bg-border rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: '0%' }}
              animate={{ width: `${(currentStep / 4) * 100}%` }}
              transition={{ duration: 0.4, ease: "circOut" }}
            />
          </div>
        </div>

        {/* Form Content */}
        <div className="card p-8 sm:p-12 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 1 && (
                <div className="space-y-6">
                  <header className="mb-8">
                    <h3 className="text-2xl font-bold text-text-main">Personal Details</h3>
                    <p className="text-text-sub text-sm">Basic information for your voter profile</p>
                  </header>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-sub uppercase tracking-wider">First Name *</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="John"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-sub uppercase tracking-wider">Surname *</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="Doe"
                        value={formData.surname}
                        onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-sub uppercase tracking-wider">Middle Name *</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="Enter middle name"
                        value={formData.middleName}
                        onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-sub uppercase tracking-wider">Gender *</label>
                      <select
                        className="input-field bg-white"
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2 space-y-2">
                      <label className="text-xs font-bold text-text-sub uppercase tracking-wider">Date of Birth *</label>
                      <input
                        type="date"
                        className="input-field"
                        value={formData.dob}
                        onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <header className="mb-8">
                    <h3 className="text-2xl font-bold text-text-main">Identity Verification</h3>
                    <p className="text-text-sub text-sm">Government issued identification details</p>
                  </header>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-sub uppercase tracking-wider">Aadhar Number *</label>
                      <input
                        type="text"
                        maxLength={12}
                        className="input-field"
                        placeholder="12-digit Aadhar Number"
                        value={formData.aadhar}
                        onChange={(e) => setFormData({ ...formData, aadhar: e.target.value.replace(/\D/g, '') })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-sub uppercase tracking-wider">Voter ID *</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="EPIC Number"
                        value={formData.voterId}
                        onChange={(e) => setFormData({ ...formData, voterId: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-sub uppercase tracking-wider">Full Address *</label>
                      <textarea
                        rows={3}
                        className="input-field resize-none"
                        placeholder="Enter your residential address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6">
                  <header className="mb-8">
                    <h3 className="text-2xl font-bold text-text-main">Contact Verification</h3>
                    <p className="text-text-sub text-sm">Secure your account with mobile verification</p>
                  </header>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-sub uppercase tracking-wider">Mobile Number *</label>
                      <div className="flex gap-2">
                        <select 
                          className="input-field w-24 bg-white"
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                        >
                          <option value="+91">+91 (IN)</option>
                          <option value="+1">+1 (US)</option>
                          <option value="+44">+44 (UK)</option>
                          <option value="+971">+971 (UAE)</option>
                        </select>
                        <input
                          type="tel"
                          maxLength={10}
                          className="input-field flex-grow"
                          placeholder="10-digit mobile number"
                          value={formData.mobile}
                          onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '') })}
                        />
                        <button 
                          onClick={handleSendOTP}
                          className="px-6 py-2 bg-text-main text-white font-bold rounded-lg hover:bg-black transition-colors whitespace-nowrap text-sm"
                        >
                          Send OTP
                        </button>
                      </div>
                    </div>
                    
                    {otpSent && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-2"
                      >
                        <label className="text-xs font-bold text-text-sub uppercase tracking-wider">Verification Code *</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            maxLength={6}
                            className="input-field flex-grow"
                            placeholder="6-digit code"
                            value={formData.otp}
                            onChange={(e) => setFormData({ ...formData, otp: e.target.value.replace(/\D/g, '') })}
                          />
                          <button className="px-6 py-2 bg-white text-text-main border border-border font-bold rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap text-sm">
                            Verify
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-6">
                  <header className="mb-8">
                    <h3 className="text-2xl font-bold text-text-main">Account Security</h3>
                    <p className="text-text-sub text-sm">Create credentials for secure access</p>
                  </header>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-sub uppercase tracking-wider">Username *</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="Choose a unique username"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-sub uppercase tracking-wider">Password *</label>
                      <input
                        type="password"
                        className="input-field"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 flex items-center justify-between gap-4">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className={cn(
                "px-6 py-3 font-bold rounded-lg transition-all flex items-center gap-2 text-sm",
                currentStep === 1 ? "text-gray-300 cursor-not-allowed" : "text-text-sub hover:bg-gray-50"
              )}
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              onClick={handleNext}
              className="btn-primary flex items-center gap-2"
            >
              {currentStep === 4 ? 'Finalize Registration' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

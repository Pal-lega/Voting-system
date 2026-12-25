import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { motion } from 'motion/react';
import { Camera, ShieldCheck, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export default function FaceVerification() {
  const webcamRef = useRef<Webcam>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const navigate = useNavigate();

  const handleVerify = useCallback(() => {
    setIsVerifying(true);
    // Simulate face recognition process
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
      // Wait a bit before navigating to voting
      setTimeout(() => {
        navigate('/vote');
      }, 2000);
    }, 3000);
  }, [navigate]);

  return (
    <div className="pt-32 pb-24 px-4 flex items-center justify-center bg-bg min-h-screen">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-white p-8 sm:p-12 rounded-2xl shadow-xl border border-border text-center"
      >
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text-main mb-2">Biometric Verification</h2>
          <p className="text-text-sub text-sm">Please position your face within the frame for identity verification</p>
        </div>

        <div className="relative max-w-md mx-auto aspect-square rounded-2xl overflow-hidden bg-gray-900 border-4 border-white shadow-lg mb-10">
          {!isVerified ? (
            <>
              {/* @ts-ignore */}
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                className="w-full h-full object-cover grayscale"
                videoConstraints={{
                  width: 1280,
                  height: 720,
                  facingMode: "user"
                }}
                mirrored={false}
                imageSmoothing={true}
                forceScreenshotSourceSize={false}
                disablePictureInPicture={true}
              />
              {/* Scanning Overlay */}
              {isVerifying && (
                <motion.div
                  initial={{ top: '0%' }}
                  animate={{ top: '100%' }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-0.5 bg-primary shadow-[0_0_15px_rgba(37,99,235,0.8)] z-10"
                />
              )}
              <div className="absolute inset-0 border-[40px] border-black/40 pointer-events-none">
                <div className="w-full h-full border border-primary/30 rounded-full" />
              </div>
              <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/50 px-3 py-1 rounded-full border border-white/20">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Live Feed</span>
              </div>
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-green-50">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4"
              >
                <CheckCircle2 className="w-10 h-10 text-success" />
              </motion.div>
              <p className="text-success font-bold text-lg">Identity Verified</p>
              <p className="text-text-sub text-xs mt-1">Redirecting to ballot...</p>
            </div>
          )}
        </div>

        {!isVerified && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleVerify}
              disabled={isVerifying}
              className={cn(
                "w-full sm:w-auto px-10 py-4 btn-primary flex items-center justify-center gap-2",
                isVerifying && "opacity-70 cursor-not-allowed"
              )}
            >
              {isVerifying ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  Start Verification
                </>
              )}
            </button>
            <button className="w-full sm:w-auto px-10 py-4 bg-white text-text-sub font-bold rounded-xl border border-border hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
              <Camera className="w-5 h-5" />
              Retake
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

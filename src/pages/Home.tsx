import React from 'react';
import { motion } from 'motion/react';
import { Shield, BarChart3, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export default function Home() {
  return (
    <div className="pt-16 bg-bg min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full border border-blue-100 mb-8">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-primary uppercase tracking-widest">Next-Gen Secure Voting</span>
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-text-main sm:text-7xl mb-8">
              Secure, Simple, <br />
              <span className="text-primary">Democratic Voting</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-text-sub mb-12 leading-relaxed">
              Cast your vote online with complete security and transparency. Your voice matters in shaping our democracy through our advanced biometric-verified platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto px-10 py-4 bg-primary text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-2 group"
              >
                Register to Vote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto px-10 py-4 bg-white text-text-main font-bold rounded-xl border border-border hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
              >
                Already Registered?
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: 'Secure & Verified',
                description: 'Biometric face recognition and OTP verification ensure only eligible voters can participate.',
                icon: Shield,
                color: 'text-primary',
                bg: 'bg-blue-50'
              },
              {
                title: 'Transparent Results',
                description: 'Real-time vote counting with complete transparency and an immutable audit trail.',
                icon: BarChart3,
                color: 'text-orange',
                bg: 'bg-orange-50'
              },
              {
                title: 'Easy Access',
                description: 'Vote from anywhere, anytime. Our platform is designed for accessibility on all devices.',
                icon: Clock,
                color: 'text-success',
                bg: 'bg-green-50'
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col"
              >
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6", feature.bg)}>
                  <feature.icon className={cn("w-6 h-6", feature.color)} />
                </div>
                <h3 className="text-xl font-bold text-text-main mb-3">{feature.title}</h3>
                <p className="text-text-sub leading-relaxed text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="card flex flex-col md:flex-row items-center gap-12 p-12">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-text-main mb-6">Built on Trust and Security</h2>
              <div className="space-y-4">
                {[
                  'End-to-end encryption for every ballot',
                  'Advanced biometric face verification',
                  'Real-time result monitoring for admins',
                  'Multi-factor authentication for registration'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <span className="text-text-main font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 bg-bg rounded-2xl p-8 border border-border">
              <div className="space-y-4">
                <div className="h-4 bg-white rounded-full w-3/4" />
                <div className="h-4 bg-white rounded-full w-1/2" />
                <div className="h-4 bg-white rounded-full w-2/3" />
                <div className="h-32 bg-primary/10 rounded-xl border border-primary/20 flex items-center justify-center">
                  <Shield className="w-12 h-12 text-primary opacity-20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

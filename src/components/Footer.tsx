import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">E-Voting System</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Empowering democracy through secure, transparent, and accessible digital voting solutions.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-500 hover:text-indigo-600 text-sm transition-colors">Home</a></li>
              <li><a href="/register" className="text-gray-500 hover:text-indigo-600 text-sm transition-colors">Register to Vote</a></li>
              <li><a href="/login" className="text-gray-500 hover:text-indigo-600 text-sm transition-colors">Already Registered?</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-500 hover:text-indigo-600 text-sm transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-600 text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-indigo-600 text-sm transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-100 text-center">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} E-Voting System. Secure. Transparent. Democratic.
          </p>
        </div>
      </div>
    </footer>
  );
}

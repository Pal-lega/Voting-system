import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Vote, User, LogIn, LayoutDashboard } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const location = useLocation();
  
  const navItems = [
    { name: 'Home', path: '/', icon: Vote },
    { name: 'Register', path: '/register', icon: User },
    { name: 'Login', path: '/login', icon: LogIn },
    { name: 'Admin', path: '/admin', icon: LayoutDashboard },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="text-primary font-extrabold text-xl flex items-center gap-2">
              <span className="text-2xl">🗳️</span>
              <span>SecureVote</span>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2",
                  location.pathname === item.path 
                    ? "bg-blue-50 text-primary" 
                    : "text-text-sub hover:bg-gray-50 hover:text-text-main"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

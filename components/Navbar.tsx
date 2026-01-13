import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { totalItems } = useCart();
  const location = useLocation();

  const navItems = [
    { label: 'SNS', path: '/sns' },
    { label: '会社概要', path: '/about' },
    { label: '支援者様', path: '/supporters' },
    { label: 'LOGIN', path: '/login' },
    { label: 'CART', path: '/cart', isCart: true },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="text-lg md:text-xl font-bold uppercase tracking-tighter text-white hover:text-purple-400 transition-colors shrink-0">
          Kross<span className="hidden sm:inline"> Garage</span>
        </Link>

        {/* Navigation Tabs - Horizontal Scroll on Mobile */}
        <div className="flex items-center gap-4 md:gap-8 overflow-x-auto no-scrollbar mask-gradient">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path} 
                className={`
                  relative text-[10px] md:text-xs font-medium uppercase tracking-widest transition-colors whitespace-nowrap py-1
                  ${isActive ? 'text-purple-400' : 'text-neutral-400 hover:text-white'}
                `}
              >
                <div className="flex items-center gap-1">
                  {item.isCart ? (
                    <div className="flex items-center gap-1">
                        <ShoppingCart className="w-3 h-3 md:w-4 md:h-4" />
                        <span>{item.label}</span>
                    </div>
                  ) : (
                    item.label
                  )}
                  
                  {item.isCart && totalItems > 0 && (
                    <span className="bg-purple-600 text-white text-[8px] px-1.5 py-0.5 rounded-full min-w-[16px] text-center flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </div>
                {isActive && (
                  <motion.div 
                    layoutId="underline"
                    className="absolute left-0 right-0 -bottom-1 h-px bg-purple-500"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
};
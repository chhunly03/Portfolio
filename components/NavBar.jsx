import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function NavBar() {
  const [activeLink, setActiveLink] = useState('');

  const navItems = [
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' }
  ];

  return (
    <motion.header 
      className="bg-white/90 backdrop-blur-lg sticky top-0 z-50 shadow-sm border-b border-gray-200"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-6 flex items-center justify-between py-4">
        <motion.div 
          className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Chhunly Chorn
        </motion.div>
        
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <motion.span
                className={`relative cursor-pointer transition-colors duration-300 ${
                  activeLink === item.href ? 'text-blue-600' : 'text-gray-600 hover:text-blue-500'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveLink(item.href)}
              >
                {item.label}
                {activeLink === item.href && (
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600"
                    layoutId="underline"
                  />
                )}
              </motion.span>
            </Link>
          ))}
        </nav>

        {/* Mobile menu button */}
        <motion.button 
          className="md:hidden p-2 rounded-lg bg-gray-100"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <div className="w-6 h-0.5 bg-gray-600 mb-1.5"></div>
          <div className="w-6 h-0.5 bg-gray-600 mb-1.5"></div>
          <div className="w-6 h-0.5 bg-gray-600"></div>
        </motion.button>
      </div>
    </motion.header>
  );
}
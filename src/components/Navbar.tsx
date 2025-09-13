import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaShoppingCart, FaUser, FaChartBar, FaBell, FaBars, FaTimes } from 'react-icons/fa';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      className={`fixed top-0 left-0 w-full z-50 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <motion.div 
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div 
              className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center"
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <FaShoppingCart className="text-white text-xl" />
            </motion.div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              AlimentExport
            </span>
          </motion.div>
          
          {/* Navigation desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink href="#" icon={<FaHome />} text="Accueil" active />
            <NavLink href="#" icon={<FaShoppingCart />} text="Produits" />
            <NavLink href="#" icon={<FaChartBar />} text="Statistiques" />
            <NavLink href="#" icon={<FaUser />} text="Mon Compte" />
          </nav>
          
          {/* Notifications & Mobile Toggle */}
          <div className="flex items-center space-x-4">
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaBell className="text-gray-600 text-xl" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">
                3
              </span>
            </motion.div>
            
            <button 
              className="block md:hidden text-gray-600 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          className="md:hidden bg-white shadow-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="container mx-auto px-4 py-3 space-y-4">
            <MobileNavLink href="#" icon={<FaHome />} text="Accueil" active />
            <MobileNavLink href="#" icon={<FaShoppingCart />} text="Produits" />
            <MobileNavLink href="#" icon={<FaChartBar />} text="Statistiques" />
            <MobileNavLink href="#" icon={<FaUser />} text="Mon Compte" />
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

interface NavLinkProps {
  href: string;
  icon: React.ReactNode;
  text: string;
  active?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ href, icon, text, active }) => (
  <motion.a 
    href={href}
    className={`flex items-center space-x-1 ${active ? 'text-orange-500 font-medium' : 'text-gray-600 hover:text-orange-500'}`}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <span>{icon}</span>
    <span>{text}</span>
    {active && (
      <motion.div 
        className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500" 
        layoutId="activeTab"
      />
    )}
  </motion.a>
);

const MobileNavLink: React.FC<NavLinkProps> = ({ href, icon, text, active }) => (
  <motion.a 
    href={href}
    className={`flex items-center space-x-3 p-2 rounded-lg ${active ? 'bg-orange-100 text-orange-500 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}
    whileHover={{ x: 5 }}
    whileTap={{ scale: 0.98 }}
  >
    <span className="text-lg">{icon}</span>
    <span>{text}</span>
  </motion.a>
);

export default Navbar;

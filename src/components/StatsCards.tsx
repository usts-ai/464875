import React from 'react';
import { motion } from 'framer-motion';
import { FaChartLine, FaShoppingCart, FaTruck, FaUsers } from 'react-icons/fa';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: React.ReactNode;
  delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, isPositive, icon, delay }) => (
  <motion.div 
    className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -5 }}
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-600 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        <div className="flex items-center mt-2">
          <span className={`text-xs font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {change}
          </span>
          <div className={`ml-1 text-xs ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? '↑' : '↓'}
          </div>
        </div>
      </div>
      <div className={`p-3 rounded-full ${
        title.includes('Ventes') ? 'bg-orange-100 text-orange-600' :
        title.includes('Commandes') ? 'bg-blue-100 text-blue-600' :
        title.includes('Livraisons') ? 'bg-green-100 text-green-600' :
        'bg-purple-100 text-purple-600'
      }`}>
        {icon}
      </div>
    </div>
    
    <div className="mt-4 pt-4 border-t border-gray-100">
      <div className="relative w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div 
          className={`absolute top-0 left-0 h-full ${
            title.includes('Ventes') ? 'bg-orange-500' :
            title.includes('Commandes') ? 'bg-blue-500' :
            title.includes('Livraisons') ? 'bg-green-500' :
            'bg-purple-500'
          }`}
          initial={{ width: 0 }}
          animate={{ width: title.includes('Ventes') ? '85%' :
                    title.includes('Commandes') ? '70%' :
                    title.includes('Livraisons') ? '90%' :
                    '65%' }}
          transition={{ duration: 1.5, delay: delay + 0.3 }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-gray-500">0</span>
        <span className="text-xs text-gray-500">100%</span>
      </div>
    </div>
  </motion.div>
);

const StatsCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      <StatCard 
        title="Ventes Totales" 
        value="38 750 €" 
        change="+15,3% depuis août" 
        isPositive={true} 
        icon={<FaChartLine size={24} />}
        delay={0.1}
      />
      <StatCard 
        title="Nouvelles Commandes" 
        value="258" 
        change="+7,8% depuis août" 
        isPositive={true} 
        icon={<FaShoppingCart size={24} />}
        delay={0.2}
      />
      <StatCard 
        title="Livraisons Complétées" 
        value="187" 
        change="+12,4% depuis août" 
        isPositive={true} 
        icon={<FaTruck size={24} />}
        delay={0.3}
      />
      <StatCard 
        title="Nouveaux Clients" 
        value="14" 
        change="-3,2% depuis août" 
        isPositive={false} 
        icon={<FaUsers size={24} />}
        delay={0.4}
      />
    </div>
  );
};

export default StatsCards;

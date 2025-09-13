import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const data = [
  { mois: 'Janv.', ventes: 1200, achats: 900, profit: 300 },
  { mois: 'Févr.', ventes: 1500, achats: 1200, profit: 300 },
  { mois: 'Mars', ventes: 1800, achats: 1400, profit: 400 },
  { mois: 'Avril', ventes: 1400, achats: 1100, profit: 300 },
  { mois: 'Mai', ventes: 2000, achats: 1600, profit: 400 },
  { mois: 'Juin', ventes: 2200, achats: 1800, profit: 400 },
];

const categoryData = [
  { name: 'Fruits', value: 35 },
  { name: 'Légumes', value: 30 },
  { name: 'Viandes', value: 15 },
  { name: 'Produits laitiers', value: 20 },
];

const COLORS = ['#FF8042', '#00C49F', '#FFBB28', '#0088FE'];

const DashboardStats: React.FC = () => {
  const [activeTab, setActiveTab] = useState('ventes');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Aperçu des transactions */}
      <motion.div 
        className="bg-white rounded-xl shadow-md overflow-hidden lg:col-span-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">Aperçu des transactions</h3>
            <div className="flex space-x-4">
              <TabButton 
                isActive={activeTab === 'ventes'} 
                onClick={() => setActiveTab('ventes')}
                label="Ventes"
              />
              <TabButton 
                isActive={activeTab === 'achats'} 
                onClick={() => setActiveTab('achats')}
                label="Achats"
              />
              <TabButton 
                isActive={activeTab === 'profit'} 
                onClick={() => setActiveTab('profit')}
                label="Profit"
              />
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="h-64 md:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorVentes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF8042" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#FF8042" stopOpacity={0.2}/>
                  </linearGradient>
                  <linearGradient id="colorAchats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0088FE" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#0088FE" stopOpacity={0.2}/>
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00C49F" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00C49F" stopOpacity={0.2}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="mois" tick={{ fill: '#666' }} />
                <YAxis tick={{ fill: '#666' }} />
                <Tooltip 
                  contentStyle={{ background: 'rgba(255, 255, 255, 0.9)', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}
                  formatter={(value: number) => [`${value} €`, undefined]}
                />
                <Legend />
                {activeTab === 'ventes' && (
                  <Area 
                    type="monotone" 
                    dataKey="ventes" 
                    stroke="#FF8042" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorVentes)" 
                    animationDuration={1500}
                  />
                )}
                {activeTab === 'achats' && (
                  <Area 
                    type="monotone" 
                    dataKey="achats" 
                    stroke="#0088FE" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorAchats)" 
                    animationDuration={1500}
                  />
                )}
                {activeTab === 'profit' && (
                  <Area 
                    type="monotone" 
                    dataKey="profit" 
                    stroke="#00C49F" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorProfit)" 
                    animationDuration={1500}
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-gray-50 px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              <span className="font-medium">2023-2024</span> • Données en temps réel
            </div>
            <div className="flex items-center space-x-2">
              <button 
                className="p-1 rounded-full hover:bg-gray-200 transition-colors"
                aria-label="Mois précédent"
              >
                <FaChevronLeft className="text-gray-600" />
              </button>
              <button 
                className="p-1 rounded-full hover:bg-gray-200 transition-colors"
                aria-label="Mois suivant"
              >
                <FaChevronRight className="text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Distribution par catégorie */}
      <motion.div 
        className="bg-white rounded-xl shadow-md overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="p-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Distribution par catégorie</h3>
        </div>
        <div className="p-4">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  animationDuration={1500}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => [`${value}%`, 'Pourcentage']}
                  contentStyle={{ background: 'rgba(255, 255, 255, 0.9)', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}
                />
                <Legend 
                  layout="vertical" 
                  verticalAlign="middle" 
                  align="right"
                  wrapperStyle={{ fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface TabButtonProps {
  isActive: boolean;
  onClick: () => void;
  label: string;
}

const TabButton: React.FC<TabButtonProps> = ({ isActive, onClick, label }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={`px-3 py-1 text-sm rounded-md relative ${
      isActive 
        ? 'text-orange-600 bg-orange-50' 
        : 'text-gray-600 hover:bg-gray-100'
    }`}
    onClick={onClick}
  >
    {label}
    {isActive && (
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"
        layoutId="activeStatsTab"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    )}
  </motion.button>
);

export default DashboardStats;

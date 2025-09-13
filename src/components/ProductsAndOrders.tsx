import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaSearch, FaFilter, FaCheckCircle, FaClock, FaTruck } from 'react-icons/fa';

// Données mockées des produits
const products = [
  {
    id: 1,
    name: 'Tomates Bio',
    origin: 'France',
    category: 'Légumes',
    price: 3.99,
    stock: 250,
    image: 'https://images.pexels.com/photos/4022083/pexels-photo-4022083.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 2,
    name: 'Mangues Premium',
    origin: 'Brésil',
    category: 'Fruits',
    price: 8.50,
    stock: 120,
    image: 'https://images.pexels.com/photos/918643/pexels-photo-918643.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 3,
    name: 'Fromage Artisanal',
    origin: 'Italie',
    category: 'Produits laitiers',
    price: 12.75,
    stock: 75,
    image: 'https://images.pexels.com/photos/773253/pexels-photo-773253.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 4,
    name: 'Viande de Bœuf',
    origin: 'Argentine',
    category: 'Viandes',
    price: 18.99,
    stock: 50,
    image: 'https://images.pexels.com/photos/618775/pexels-photo-618775.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
];

// Données mockées des commandes récentes
const recentOrders = [
  {
    id: '#ORD-5289',
    customer: 'Carrefour SAS',
    products: 'Tomates Bio, Mangues Premium',
    value: 2480,
    status: 'Livré',
    statusIcon: <FaCheckCircle className="text-green-500" />,
    date: '12/09/2025'
  },
  {
    id: '#ORD-5288',
    customer: 'Auchan France',
    products: 'Fromage Artisanal',
    value: 1275,
    status: 'En transit',
    statusIcon: <FaTruck className="text-blue-500" />,
    date: '11/09/2025'
  },
  {
    id: '#ORD-5287',
    customer: 'Metro Cash & Carry',
    products: 'Viande de Bœuf, Fromage Artisanal',
    value: 3174,
    status: 'En attente',
    statusIcon: <FaClock className="text-yellow-500" />,
    date: '10/09/2025'
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { 
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const ProductsAndOrders: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Produits populaires */}
      <motion.div 
        className="bg-white rounded-xl shadow-md overflow-hidden lg:col-span-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="p-4 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
            <h3 className="text-lg font-semibold text-gray-800">Produits populaires</h3>
            <div className="flex space-x-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher un produit..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 pr-4 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
                <FaSearch className="absolute left-2 top-2 text-gray-400 text-sm" />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-1 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                <FaFilter />
              </motion.button>
            </div>
          </div>
        </div>
        
        <div className="p-4">
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredProducts.map((product) => (
              <motion.div 
                key={product.id}
                variants={itemVariants}
                className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row h-full">
                  <div className="sm:w-1/3 h-36 sm:h-auto relative overflow-hidden">
                    <motion.img 
                      src={product.image} 
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="absolute top-2 left-2">
                      <span className="px-2 py-1 bg-white bg-opacity-80 rounded-full text-xs font-medium">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="sm:w-2/3 p-4 flex flex-col justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{product.name}</h4>
                      <p className="text-sm text-gray-600">Origine: {product.origin}</p>
                    </div>
                    
                    <div className="mt-2 flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-orange-600">{product.price.toFixed(2)} €</span>
                        <span className="block text-xs text-gray-500">Stock: {product.stock} kg</span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center"
                      >
                        <FaArrowRight size={14} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
      
      {/* Commandes récentes */}
      <motion.div 
        className="bg-white rounded-xl shadow-md overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">Commandes récentes</h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm text-orange-600 hover:underline flex items-center"
            >
              Voir tout <FaArrowRight className="ml-1" size={12} />
            </motion.button>
          </div>
        </div>
        
        <div className="divide-y divide-gray-100">
          {recentOrders.map((order, index) => (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + (index * 0.1) }}
              className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-medium text-gray-900">{order.id}</h4>
                  <p className="text-sm text-gray-600">{order.customer}</p>
                </div>
                <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">
                  {order.date}
                </span>
              </div>
              
              <p className="text-sm text-gray-700 mb-2 truncate">{order.products}</p>
              
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-900">{order.value.toFixed(2)} €</span>
                <div className="flex items-center space-x-1 px-2 py-1 rounded-full bg-gray-50">
                  {order.statusIcon}
                  <span className="text-xs">{order.status}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="p-4 bg-gray-50">
          <div className="text-center text-sm text-gray-600">
            <p>3 commandes récentes sur 258</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductsAndOrders;

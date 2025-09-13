import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import StatsCards from '../components/StatsCards';
import DashboardStats from '../components/DashboardStats';
import ProductsAndOrders from '../components/ProductsAndOrders';
import Footer from '../components/Footer';
import { FaBell, FaEnvelope, FaSearch, FaUser } from 'react-icons/fa';

const Dashboard: React.FC = () => {
  useEffect(() => {
    document.title = 'AlimentExport - Tableau de bord';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-red-500 pt-24 pb-10 px-4">
        <div className="container mx-auto">
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-start md:items-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Tableau de bord</h1>
              <p className="text-orange-100">
                Bonjour, Pierre! Voici un aperçu de vos activités commerciales.
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaEnvelope className="text-white text-xl" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">
                  5
                </span>
              </motion.div>
              <motion.div
                className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaUser className="text-white" />
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div 
            className="relative mt-8 bg-white rounded-xl shadow-lg p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center">
              <div className="relative flex-grow">
                <input 
                  type="text" 
                  className="w-full pl-10 pr-4 py-2 border-none rounded-lg bg-gray-100 focus:bg-white focus:ring-2 focus:ring-orange-500 transition-all"
                  placeholder="Rechercher un produit, une commande, un client..."
                />
                <FaSearch className="absolute left-3 top-3 text-gray-500" />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="ml-3 px-4 py-2 bg-orange-500 text-white rounded-lg font-medium hidden sm:block"
              >
                Rechercher
              </motion.button>
            </div>
          </motion.div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 -mt-8">
        <StatsCards />
        
        <div className="my-6">
          <DashboardStats />
        </div>
        
        <div className="my-6">
          <ProductsAndOrders />
        </div>
        
        {/* Activités récentes et tâches */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6">
          <motion.div 
            className="bg-white rounded-xl shadow-md overflow-hidden lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800">Activités récentes</h3>
            </div>
            
            <div className="p-4">
              <div className="relative pl-8 pb-8 border-l-2 border-orange-200">
                {[
                  {
                    title: "Nouvelle commande reçue",
                    desc: "Carrefour SAS a passé une commande de 2 480 €",
                    time: "Il y a 2 heures",
                    color: "bg-blue-500"
                  },
                  {
                    title: "Paiement reçu",
                    desc: "Paiement de 1 275 € reçu de Auchan France",
                    time: "Il y a 5 heures",
                    color: "bg-green-500"
                  },
                  {
                    title: "Nouveau produit ajouté",
                    desc: "Fromage Artisanal ajouté au catalogue",
                    time: "Il y a 1 jour",
                    color: "bg-purple-500"
                  },
                  {
                    title: "Livraison effectuée",
                    desc: "Commande #ORD-5283 livrée avec succès",
                    time: "Il y a 2 jours",
                    color: "bg-orange-500"
                  }
                ].map((activity, index) => (
                  <motion.div 
                    key={index}
                    className="mb-6 relative"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + (index * 0.1) }}
                  >
                    <div className={`absolute -left-10 w-6 h-6 ${activity.color} rounded-full border-4 border-white`}></div>
                    <h4 className="font-medium text-gray-900">{activity.title}</h4>
                    <p className="text-sm text-gray-600">{activity.desc}</p>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </motion.div>
                ))}
                <div className="absolute -left-[10px] bottom-0 w-6 h-6 bg-gray-200 rounded-full"></div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="bg-white rounded-xl shadow-md overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800">Tâches à faire</h3>
            </div>
            
            <div className="p-4">
              <div className="space-y-3">
                {[
                  {
                    task: "Confirmer réception commande #ORD-5287",
                    priority: "Haute",
                    priorityColor: "bg-red-500"
                  },
                  {
                    task: "Mettre à jour le stock de Mangues Premium",
                    priority: "Moyenne",
                    priorityColor: "bg-yellow-500"
                  },
                  {
                    task: "Appeler le nouveau client Metro Cash & Carry",
                    priority: "Moyenne",
                    priorityColor: "bg-yellow-500"
                  },
                  {
                    task: "Préparer rapport hebdomadaire",
                    priority: "Basse",
                    priorityColor: "bg-green-500"
                  },
                  {
                    task: "Réunion avec l'équipe logistique",
                    priority: "Haute",
                    priorityColor: "bg-red-500"
                  }
                ].map((task, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center p-3 border border-gray-100 rounded-lg hover:bg-gray-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 + (index * 0.1) }}
                    whileHover={{ x: 5 }}
                  >
                    <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                    <div className="ml-3 flex-grow">
                      <p className="text-sm text-gray-800">{task.task}</p>
                    </div>
                    <span className={`px-2 py-1 ${task.priorityColor} rounded-full text-white text-xs`}>
                      {task.priority}
                    </span>
                  </motion.div>
                ))}
              </div>
              
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full mt-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-medium"
              >
                + Ajouter une tâche
              </motion.button>
            </div>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;

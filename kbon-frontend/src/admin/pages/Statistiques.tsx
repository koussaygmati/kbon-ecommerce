import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Package, 
  ShoppingBag, 
  Users, 
  BarChart3, 
  Mail, 
  ArrowUpRight,
  ExternalLink 
} from "lucide-react";

const menuItems = [
  { 
    title: "Produits", 
    desc: "Gestion de l'inventaire", 
    path: "/admin/products", 
    icon: <Package size={20} strokeWidth={1} /> 
  },
  { 
    title: "Commandes", 
    desc: "Suivi des ventes", 
    path: "/admin/orders", 
    icon: <ShoppingBag size={20} strokeWidth={1} /> 
  },
  { 
    title: "Clients", 
    desc: "Base de données", 
    path: "/admin/clients", // Ce chemin correspond à ta route AdminRoutes
    icon: <Users size={20} strokeWidth={1} /> 
  },
  { 
    title: "Analyses", 
    desc: "Chiffre d'affaires", 
    path: "/admin/statistiques", 
    icon: <BarChart3 size={20} strokeWidth={1} /> 
  },
  { 
    title: "Messages", 
    desc: "Support client", 
    path: "/admin/messages", 
    icon: <Mail size={20} strokeWidth={1} /> 
  },
];

export default function Statistiques() {
  return (
    <div className="min-h-screen bg-white p-8 lg:p-12">
      {/* Header Style Zara */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-black pb-8 mb-16 flex justify-between items-end"
      >
        <div>
          <p className="text-[10px] tracking-[0.5em] text-gray-400 uppercase mb-2">Backoffice</p>
          <h1 className="text-4xl lg:text-6xl font-light tracking-tighter italic uppercase">
            Tableau de Bord
          </h1>
        </div>

        {/* LIEN VERS L'ACCUEIL PRINCIPALE */}
        <Link 
          to="/" 
          className="group flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase border border-black px-4 py-2 hover:bg-black hover:text-white transition-all duration-300 mb-2"
        >
          Voir le site
          <ExternalLink size={12} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>

      {/* Grid Minimaliste */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.path}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link 
              to={item.path}
              className="group relative flex flex-col justify-between p-10 h-64 border-b border-r border-gray-100 hover:bg-black transition-all duration-500"
            >
              <div className="flex justify-between items-start">
                <div className="text-black group-hover:text-white transition-colors duration-500">
                  {item.icon}
                </div>
                <ArrowUpRight 
                  size={18} 
                  className="text-gray-300 opacity-0 group-hover:opacity-100 group-hover:text-white -translate-y-2 group-hover:translate-y-0 transition-all duration-500" 
                />
              </div>

              <div>
                <h2 className="text-[10px] tracking-[0.3em] uppercase text-gray-400 group-hover:text-gray-300 mb-2">
                  {item.desc}
                </h2>
                <h3 className="text-2xl font-light tracking-widest uppercase text-black group-hover:text-white transition-colors duration-500">
                  {item.title}
                </h3>
              </div>
              
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-white group-hover:w-full transition-all duration-700" />
            </Link>
          </motion.div>
        ))}

        {/* Case vide décorative pour maintenir la structure de la grille */}
        <div className="hidden lg:block p-10 border-b border-gray-100 bg-gray-50/30">
            <div className="h-full flex items-center justify-center">
              <span className="text-[9px] tracking-[0.5em] uppercase text-gray-300">KBON Admin v1.0</span>
            </div>
        </div>
      </div>

      {/* Footer Admin */}
      <div className="mt-20 flex justify-between items-center text-[9px] tracking-[0.3em] uppercase text-gray-400">
        <span>© 2026 KBON Studio</span>
        <div className="flex gap-8">
          <span className="cursor-pointer hover:text-black transition-colors">Aide</span>
          <span className="cursor-pointer hover:text-black transition-colors text-red-400 font-medium">Déconnexion</span>
        </div>
      </div>
    </div>
  );
}
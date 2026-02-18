import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { ArrowLeft, UserX, Mail, Calendar, User } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

interface Customer {
  id: string;
  email: string;
  name: string;
  created_at: string;
  last_sign_in_at: string;
}

const AdminUsers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      // Garde ta logique de vue SQL intacte
      const { data, error } = await supabase
        .from('profiles_admin')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Erreur:", error);
        toast.error("Impossible de charger les données");
      } else {
        setCustomers(data || []);
      }
      setLoading(false);
    };

    fetchCustomers();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <span className="text-[10px] tracking-[0.5em] uppercase animate-pulse">Indexation Communauté...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* HEADER STYLE ÉDITORIAL (Pas de Layout standard) */}
      <div className="border-b border-gray-100 p-6 flex justify-between items-center sticky top-0 bg-white z-50">
        <Link to="/admin" className="group flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase transition-all hover:italic">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Dashboard
        </Link>
        <h1 className="text-[11px] tracking-[0.5em] uppercase font-light italic">KBON / Répertoire</h1>
        <div className="w-24 flex justify-end">
          <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-16 px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h2 className="text-[10px] tracking-[0.4em] uppercase text-gray-400 mb-2 italic">Management</h2>
          <p className="text-3xl font-light uppercase tracking-tighter">Clients Connectés</p>
        </motion.div>

        {/* TABLEAU TRANSFORMÉ EN LISTE ÉDITORIALE */}
        <div className="border-t border-black">
          {customers.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400">Aucun profil enregistré</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {customers.map((c, index) => (
                <motion.div 
                  key={c.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-gray-50/50 transition-all px-2"
                >
                  {/* Colonne 1 : Identité */}
                  <div className="flex-1 flex items-center gap-4">
                    <div className="w-10 h-10 bg-black text-white flex items-center justify-center text-[10px] font-light">
                      {c.name ? c.name[0].toUpperCase() : <User size={12} strokeWidth={1} />}
                    </div>
                    <div>
                      <h3 className="text-xs tracking-[0.1em] uppercase font-bold text-black">
                        {c.name || "Utilisateur Google"}
                      </h3>
                      <p className="text-[9px] font-mono text-gray-300 mt-1 uppercase italic">Ref_{c.id.substring(0, 8)}</p>
                    </div>
                  </div>

                  {/* Colonne 2 : Email */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-[10px] text-gray-500 tracking-wide">
                      <Mail size={12} className="text-gray-300" strokeWidth={1.5} />
                      <span className="lowercase">{c.email}</span>
                    </div>
                  </div>

                  {/* Colonne 3 : Inscription & Activité */}
                  <div className="flex-1 flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-[9px] text-gray-400 uppercase tracking-widest">
                      <Calendar size={11} strokeWidth={1} />
                      Membre depuis : {new Date(c.created_at).toLocaleDateString('fr-FR')}
                    </div>
                    <div className="text-[8px] text-gray-300 uppercase tracking-[0.2em] italic">
                      Dernier accès : {c.last_sign_in_at ? new Date(c.last_sign_in_at).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>

                  {/* Colonne 4 : Actions (Bouton révoquer comme demandé) */}
                  <div className="md:w-32 flex md:justify-end">
                    <button 
                      onClick={() => toast.info("Action protégée : Suppression via dashboard Supabase uniquement.")}
                      className="flex items-center gap-2 text-[9px] tracking-[0.3em] uppercase text-gray-300 hover:text-black transition-colors"
                    >
                      <UserX size={14} strokeWidth={1.5} />
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Révoquer</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* FOOTER ADMIN */}
      <div className="mt-20 py-12 text-center border-t border-gray-100">
        <span className="text-[9px] tracking-[0.5em] uppercase text-gray-300 italic">
          KBON Interface — Données Sécurisées
        </span>
      </div>
    </div>
  );
};

export default AdminUsers;
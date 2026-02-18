import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ArrowLeft, UserX, Mail, Phone, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  created_at: string;
}

export default function Clients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("admin_token");

  const fetchClients = async () => {
    try {
      const res = await axios.get("http://localhost:5000/clients", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClients(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la récupération des clients");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Supprimer définitivement ce client de la base ?")) return;
    try {
      await axios.delete(`http://localhost:5000/clients/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Client révoqué");
      fetchClients();
    } catch (err) {
      console.error(err);
      toast.error("Action impossible");
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-[10px] tracking-[0.5em] uppercase animate-pulse">Indexation Clients...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* HEADER ZARA STYLE */}
      <div className="border-b border-gray-100 p-6 flex justify-between items-center sticky top-0 bg-white z-50">
        <Link to="/admin" className="group flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase transition-all hover:italic">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Dashboard
        </Link>
        <h1 className="text-[11px] tracking-[0.5em] uppercase font-light italic">KBON / Communauté</h1>
        <div className="w-24"></div>
      </div>

      <div className="max-w-6xl mx-auto py-16 px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h2 className="text-[10px] tracking-[0.4em] uppercase text-gray-400 mb-2 italic">Data Management</h2>
          <p className="text-2xl font-light uppercase tracking-tighter">Répertoire Clients</p>
        </motion.div>

        {/* LISTE DES CLIENTS STYLE TABLEAU ÉDITORIAL */}
        <div className="border-t border-black">
          {clients.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400">Aucun profil enregistré</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {clients.map((c, index) => (
                <motion.div 
                  key={c.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="group py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-gray-50/50 transition-all px-2"
                >
                  {/* Identité */}
                  <div className="flex-1">
                    <p className="text-[9px] font-mono text-gray-300 mb-2 uppercase">Ref_00{c.id}</p>
                    <h3 className="text-sm tracking-widest uppercase font-bold text-black">{c.name}</h3>
                  </div>

                  {/* Contact */}
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="flex items-center gap-3 text-[10px] text-gray-500 tracking-wide uppercase">
                      <Mail size={12} className="text-gray-300" />
                      {c.email}
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-gray-400 font-mono tracking-tighter">
                      <Phone size={12} className="text-gray-200" />
                      {c.phone}
                    </div>
                  </div>

                  {/* Date d'inscription */}
                  <div className="flex-1 hidden lg:flex items-center gap-3 text-[9px] text-gray-400 uppercase tracking-[0.2em]">
                    <Calendar size={12} strokeWidth={1.5} />
                    Inscrit le {new Date(c.created_at).toLocaleDateString('fr-FR')}
                  </div>

                  {/* Actions */}
                  <div className="md:w-32 flex md:justify-end">
                    <button
                      onClick={() => handleDelete(c.id)}
                      className="flex items-center gap-2 text-[9px] tracking-[0.3em] uppercase text-gray-300 hover:text-red-600 transition-colors"
                    >
                      <UserX size={14} strokeWidth={1.5} />
                      <span className="hidden group-hover:inline">Révoquer</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-20 py-12 text-center border-t border-gray-100 bg-gray-50/30">
        <span className="text-[9px] tracking-[0.5em] uppercase text-gray-300 italic">KBON CRM Interface — Securing Customer Privacy</span>
      </div>
    </div>
  );
}
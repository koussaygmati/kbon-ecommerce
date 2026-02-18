import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { ArrowLeft, Trash2, Calendar, User, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";

interface Order {
  id: string;
  total: number;
  status: string;
  created_at: string;
  clients: {
    name: string;
    email: string;
    phone: string;
  };
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("admin_token");

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/admin/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data);
    } catch (err) {
      toast.error("Impossible de charger les commandes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, status: string) => {
    try {
      await axios.put(
        `http://127.0.0.1:5000/admin/orders/${orderId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Statut mis à jour");
      fetchOrders();
    } catch (err) {
      toast.error("Erreur de mise à jour");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer définitivement cette commande ?")) return;
    try {
      await axios.delete(`http://127.0.0.1:5000/admin/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Commande supprimée");
      fetchOrders();
    } catch (err) {
      toast.error("Erreur suppression");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-[10px] tracking-[0.5em] uppercase animate-pulse">Chargement Flux Commandes</span>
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
        <h1 className="text-[11px] tracking-[0.5em] uppercase font-light italic">KBON / Logistique</h1>
        <div className="w-24"></div>
      </div>

      <div className="max-w-6xl mx-auto py-16 px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="mb-12"
        >
          <h2 className="text-[10px] tracking-[0.4em] uppercase text-gray-400 mb-2 italic">Registre des ventes</h2>
          <p className="text-2xl font-light uppercase tracking-tighter">Gestion des flux clients</p>
        </motion.div>

        <div className="space-y-0 border-t border-gray-100">
          {orders.length === 0 ? (
            <div className="py-20 text-center border-b border-gray-100">
              <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 italic">Aucune commande enregistrée.</p>
            </div>
          ) : (
            orders.map((o, index) => (
              <motion.div 
                key={o.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group border-b border-gray-100 py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 hover:bg-gray-50/50 transition-colors px-4"
              >
                {/* Infos Client & Date */}
                <div className="space-y-4 flex-1">
                  <div className="flex items-center gap-4">
                    <span className="text-[9px] tracking-widest text-gray-400 uppercase font-mono">#{o.id.slice(0, 8)}</span>
                    <span className={`text-[8px] tracking-[0.2em] uppercase px-3 py-1 border ${
                      o.status === 'pending' ? 'border-gray-200 text-gray-400' : 'border-black text-black font-bold'
                    }`}>
                      {o.status === 'pending' ? 'En attente' : o.status}
                    </span>
                  </div>
                  
                  <div>
                    <h3 className="text-[13px] tracking-widest uppercase font-bold mb-1">{o.clients?.name || "Anonyme"}</h3>
                    <div className="flex flex-col gap-1 text-[10px] text-gray-400 tracking-wide uppercase">
                      <span className="flex items-center gap-2"><User size={10} /> {o.clients?.email}</span>
                      <span className="flex items-center gap-2 font-mono tracking-normal">{o.clients?.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Date & Détails Techniques */}
                <div className="hidden lg:block flex-1 text-center">
                   <div className="flex flex-col items-center gap-1">
                      <Calendar size={14} className="text-gray-300 mb-1" />
                      <span className="text-[9px] tracking-widest uppercase text-gray-500">
                        {new Date(o.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                      <span className="text-[9px] text-gray-300 uppercase italic">
                        {new Date(o.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                   </div>
                </div>

                {/* Actions & Prix */}
                <div className="flex flex-col md:items-end gap-6 w-full md:w-auto">
                  <div className="text-left md:text-right">
                    <p className="text-[9px] tracking-[0.2em] uppercase text-gray-400 mb-1 flex items-center md:justify-end gap-2">
                      <CreditCard size={10} /> Montant Total
                    </p>
                    <p className="text-xl font-light tracking-tighter">{Number(o.total).toFixed(2)} TND</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <select
                      value={o.status}
                      onChange={(e) => handleStatusChange(o.id, e.target.value)}
                      className="text-[9px] tracking-widest uppercase border border-gray-200 p-2 outline-none focus:border-black bg-transparent transition-colors cursor-pointer"
                    >
                      <option value="pending">En attente</option>
                      <option value="confirmed">Confirmée</option>
                      <option value="shipped">Expédiée</option>
                      <option value="delivered">Livrée</option>
                    </select>

                    <button
                      onClick={() => handleDelete(o.id)}
                      className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                      title="Supprimer la commande"
                    >
                      <Trash2 size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-20 py-10 text-center border-t border-gray-100">
        <span className="text-[9px] tracking-[0.5em] uppercase text-gray-300">KBON Logistics System v1.0</span>
      </div>
    </div>
  );
}
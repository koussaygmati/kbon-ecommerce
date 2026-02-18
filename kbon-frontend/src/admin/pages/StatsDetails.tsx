import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, ShoppingBag, PieChart, BarChart3, Activity } from "lucide-react";
import { Link } from "react-router-dom";

export default function StatsDetails() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/admin/stats/complete")
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <span className="text-[10px] tracking-[0.6em] uppercase animate-pulse text-gray-400">Analyse des données en cours...</span>
    </div>
  );

  const SectionTitle = ({ title, subtitle, light = false }: { title: string; subtitle: string; light?: boolean }) => (
    <div className={`mb-12 border-l-2 ${light ? 'border-white/30' : 'border-black'} pl-6`}>
      <p className={`text-[9px] tracking-[0.4em] uppercase mb-1 ${light ? 'text-gray-500' : 'text-gray-400'}`}>{subtitle}</p>
      <h2 className={`text-2xl font-light uppercase tracking-tighter ${light ? 'text-white' : 'text-black'}`}>{title}</h2>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-black font-body pb-20">
      {/* HEADER */}
      <div className="border-b border-gray-100 p-6 flex justify-between items-center sticky top-0 bg-white z-50">
        <Link to="/admin" className="group flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase transition-all hover:italic">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Tableau de bord
        </Link>
        <h1 className="text-[11px] tracking-[0.5em] uppercase font-light italic">KBON / Business Intelligence</h1>
        <div className="w-24 text-right">
            <Activity size={14} className="inline-block text-gray-200" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-16 px-6 lg:px-12">
        
        {/* SECTION 1: FINANCES */}
        <SectionTitle title="Performance Financière" subtitle="Chiffre d'Affaires" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gray-100 mb-20 bg-white shadow-sm">
          <div className="p-10 border-r border-gray-100 group">
            <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-4 group-hover:italic transition-all">Revenu Total</p>
            <p className="text-4xl font-light tracking-tighter">{data.finance.total_ca.toFixed(2)} <span className="text-sm font-normal">TND</span></p>
          </div>
          <div className="p-10 border-r border-gray-100 bg-gray-50/50">
            <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-4">Ventes du Mois</p>
            <p className="text-4xl font-light tracking-tighter">{data.finance.ca_mois.toFixed(2)} <span className="text-sm text-gray-400 font-normal">TND</span></p>
          </div>
          <div className="p-10">
            <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-4">Ventes de la Semaine</p>
            <p className="text-4xl font-light tracking-tighter text-zinc-500">{data.finance.ca_semaine.toFixed(2)} <span className="text-sm font-normal">TND</span></p>
          </div>
        </div>

        {/* SECTION 2: LOGISTIQUE / VOLUMES */}
        <SectionTitle title="Flux de Vente" subtitle="Volumes & Commandes" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-gray-100 mb-24 text-center">
            <div className="p-8 border-r border-gray-100">
                <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-2">Total Commandes</p>
                <p className="text-2xl font-medium">{data.orders.total}</p>
            </div>
            <div className="p-8 border-r border-gray-100">
                <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-2">Commandes / Semaine</p>
                <p className="text-2xl font-medium text-zinc-400">{data.orders.semaine}</p>
            </div>
            <div className="p-8 border-r border-gray-100 bg-zinc-900 text-white">
                <p className="text-[9px] uppercase tracking-widest text-gray-500 mb-2">Pièces Vendues (Total)</p>
                <p className="text-2xl font-light">{data.volume.total_units} <span className="text-[10px]">PCS</span></p>
            </div>
            <div className="p-8">
                <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-2">Rotation Mensuelle</p>
                <p className="text-2xl font-medium">{data.volume.units_mois} <span className="text-[10px]">PCS</span></p>
            </div>
        </div>

        {/* SECTION 3: TOPS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
          {/* CLIENTS VIP */}
          <motion.div initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:1}}>
            <SectionTitle title="Portefeuille Clients" subtitle="Top 10 - Les plus fidèles" />
            <div className="space-y-4">
              {data.top_clients.map((client: any, i: number) => (
                <div key={i} className="flex justify-between items-center group py-2 border-b border-gray-50">
                  <div className="flex items-center gap-4">
                    <span className="text-[9px] font-mono text-gray-300">0{i+1}</span>
                    <span className="text-[11px] uppercase tracking-[0.2em] group-hover:font-bold transition-all italic">{client.name}</span>
                  </div>
                  <div className="flex items-center gap-8">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest">{client.orders} cmds</span>
                    <span className="text-[11px] font-mono">{client.total_spent.toFixed(0)} TND</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* MEILLEURES VENTES */}
          <motion.div initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:1, delay:0.2}}>
            <SectionTitle title="Classement Articles" subtitle="Top 10 - Les plus vendus" />
            <div className="space-y-4">
              {data.top_products.map((prod: any, i: number) => (
                <div key={i} className="flex justify-between items-center group py-2 border-b border-gray-50">
                  <div className="flex items-center gap-4">
                    <span className="text-[9px] font-mono text-gray-300">0{i+1}</span>
                    <span className="text-[11px] uppercase tracking-[0.2em] group-hover:font-bold transition-all">{prod.name}</span>
                  </div>
                  <div className="flex items-center gap-8">
                    <span className="text-[10px] text-zinc-400 uppercase italic">{prod.sold} vendus</span>
                    <span className="text-[11px] font-mono">{prod.revenue.toFixed(0)} TND</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* SECTION 4: PREVISIONS */}
        <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="bg-black text-white p-12 lg:p-24 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute -bottom-10 -right-10 opacity-5">
            <BarChart3 size={400} />
          </div>
          
          <div className="relative z-10">
            <SectionTitle title="Objectifs & Croissance" subtitle="Prévisions 2027" light />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mt-16">
              <div className="border-t border-white/10 pt-10">
                <p className="text-[10px] tracking-[0.4em] uppercase text-gray-500 mb-6">Revenu Annuel Estimé</p>
                <div className="flex items-baseline gap-4">
                    <p className="text-7xl font-extralight tracking-tighter text-white">
                    {data.forecast.ca.toLocaleString()}
                    </p>
                    <span className="text-xl italic text-gray-500 font-light tracking-widest uppercase">TND</span>
                </div>
                <p className="text-[10px] text-gray-500 mt-8 max-w-xs leading-loose uppercase tracking-[0.1em]">
                  Basé sur une croissance annuelle de 15% et l'élargissement de la collection textile.
                </p>
              </div>

              <div className="border-t border-white/10 pt-10">
                <p className="text-[10px] tracking-[0.4em] uppercase text-gray-500 mb-6">Volume de Production Prévu</p>
                <div className="flex items-baseline gap-4">
                    <p className="text-7xl font-extralight tracking-tighter text-white">
                    +{data.forecast.units.toFixed(0)}
                    </p>
                    <span className="text-xl italic text-gray-500 font-light tracking-widest uppercase">Pièces</span>
                </div>
                <p className="text-[10px] text-gray-500 mt-8 max-w-xs leading-loose uppercase tracking-[0.1em]">
                  Nombre total d'articles à produire pour satisfaire la demande prévisionnelle.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* FOOTER */}
      <div className="mt-20 py-10 px-12 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-gray-100">
        <div className="flex gap-8 text-[9px] tracking-[0.3em] uppercase text-gray-300">
            <span className="flex items-center gap-2"><PieChart size={10}/> Intégrité des données: 100%</span>
            <span className="flex items-center gap-2"><ShoppingBag size={10}/> Synchronisation: Temps réel</span>
        </div>
        <span className="text-[9px] tracking-[0.5em] uppercase text-gray-200 italic font-medium">KBON ARCHIVE SYSTEM // 2026</span>
      </div>
    </div>
  );
}
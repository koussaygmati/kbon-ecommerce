import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, User, Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Messages() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:5000/admin/messages");
        setMessages(Array.isArray(res.data) ? res.data : []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <span className="text-[10px] tracking-[0.6em] uppercase animate-pulse text-gray-400 font-light">
          Synchronisation de la messagerie...
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-body">
      {/* HEADER TYPE HAUTE COUTURE */}
      <div className="border-b border-gray-100 p-6 flex justify-between items-center sticky top-0 bg-white z-50">
        <Link to="/admin" className="group flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase transition-all hover:italic">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Dashboard
        </Link>
        <h1 className="text-[11px] tracking-[0.5em] uppercase font-light italic text-gray-400">KBON / Inbox</h1>
        <div className="w-24 flex justify-end">
          <div className="w-2 h-2 rounded-full bg-black animate-pulse"></div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto py-16 px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 border-l-2 border-black pl-6"
        >
          <h2 className="text-[10px] tracking-[0.4em] uppercase text-gray-400 mb-2 italic">Communications</h2>
          <p className="text-3xl font-light uppercase tracking-tighter">Boîte de réception</p>
        </motion.div>

        {error && (
          <div className="p-4 border border-red-100 text-red-500 text-[10px] tracking-widest uppercase mb-10">
            Erreur système: {error}
          </div>
        )}

        <div className="space-y-0 border-t border-gray-100">
          {messages.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-[10px] tracking-[0.3em] uppercase text-gray-200 italic font-light">Aucune correspondance entrante.</p>
            </div>
          ) : (
            messages.map((m, index) => (
              <motion.div 
                key={m.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="group border-b border-gray-100 py-12 flex flex-col md:flex-row gap-8 hover:bg-zinc-50 transition-all duration-500 px-4 relative cursor-default"
              >
                {/* Meta données (Gauche) */}
                <div className="md:w-1/4 space-y-3">
                  <div className="flex items-center gap-2 text-[9px] tracking-widest text-gray-400 uppercase">
                    <Clock size={10} strokeWidth={1.5} />
                    {new Date(m.created_at).toLocaleDateString('fr-FR')}
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-2">
                      <User size={12} strokeWidth={1} /> {m.name}
                    </span>
                    <span className="text-[10px] text-gray-400 lowercase font-light italic">{m.email}</span>
                  </div>
                </div>

                {/* Contenu du message (Centre) */}
                <div className="flex-1 space-y-4">
                  <h3 className="text-[12px] tracking-[0.2em] uppercase font-semibold text-black group-hover:pl-2 transition-all duration-300">
                    {m.subject || "Sans objet particulier"}
                  </h3>
                  <p className="text-[12px] text-gray-500 leading-[1.8] font-light text-justify max-w-2xl group-hover:text-black transition-colors">
                    {m.message}
                  </p>
                </div>

                {/* Indicateur de lecture (Droite) */}
                <div className="md:w-12 flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronRight size={16} strokeWidth={1} className="text-black" />
                </div>

                {/* Petite barre d'accentuation au survol */}
                <div className="absolute left-0 top-0 bottom-0 w-0 bg-black group-hover:w-1 transition-all duration-300" />
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-20 py-12 text-center border-t border-gray-100">
        <div className="flex justify-center gap-10 text-[9px] tracking-[0.4em] uppercase text-gray-300">
          <span>Encrypted Channel</span>
          <span>KBON Customer Relations</span>
          <span>v1.0.2</span>
        </div>
      </div>
    </div>
  );
}
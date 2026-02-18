import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import heroImage1 from "@/assets/hero-1.jpg";
import heroImage2 from "@/assets/hero-2.jpg";

const Index = () => {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await axios.get("http://127.0.0.1:5000/products");
      return res.data;
    },
  });

  const newArrivals = [...products]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 4);

  const selectionProducts = products
    .filter((p: any) => p.featured === true)
    .slice(0, 8);

  if (isLoading) {
    return (
      <Layout>
        <div className="h-screen flex items-center justify-center bg-white">
          <Loader2 className="animate-spin text-black opacity-20" size={40} />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden">
        <img src={heroImage1} alt="KBON Hero" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div 
              initial={{ opacity: 0, y: 40 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <h1 className="font-display text-6xl lg:text-8xl font-light text-white tracking-tighter mb-6 italic leading-none lowercase">
                nouvelle ere
              </h1>
              <p className="font-body text-sm lg:text-base text-white/80 tracking-[0.2em] mb-10 font-light lowercase italic">
                L'élégance redéfinie pour la saison.
              </p>
              <Link 
                to="/boutique" 
                className="inline-flex items-center gap-4 bg-white text-black px-10 py-4 text-[10px] tracking-[0.3em] uppercase hover:bg-black hover:text-white transition-all duration-500"
              >
                découvrir <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION NOUVEAUTÉS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-16 border-b border-black/5 pb-8"
          >
            <h2 className="font-display text-4xl font-light tracking-tighter italic lowercase">nouveautés</h2>
            <Link to="/boutique" className="text-[10px] tracking-[0.2em] uppercase border-b border-black pb-1 hover:opacity-50 transition-opacity">Voir tout</Link>
          </motion.div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
            {newArrivals.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner ESSENTIELS - Design Amélioré avec Bouton */}
      <section className="relative h-[80vh] overflow-hidden group">
        <img 
          src={heroImage2} 
          alt="Collection" 
          className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-[3s] group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative h-full flex items-center justify-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="max-w-2xl px-4"
          >
            <h2 className="font-display text-7xl lg:text-[9rem] font-light text-white tracking-tighter italic lowercase leading-none mb-10">
              essentiels
            </h2>
            <Link 
              to="/boutique" 
              className="inline-flex items-center gap-4 border border-white text-white px-12 py-5 text-[10px] tracking-[0.4em] uppercase hover:bg-white hover:text-black transition-all duration-700 backdrop-blur-sm"
            >
              explorer la ligne <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION SÉLECTION */}
      <section className="py-24 bg-[#F9F9F9]">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="font-display text-5xl font-light tracking-tighter italic mb-4 lowercase">sélection</h2>
            <p className="text-[10px] uppercase tracking-[0.4em] opacity-40">Les pièces maîtresses sélectionnées pour vous</p>
          </motion.div>
          
          {selectionProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
              {selectionProducts.map((product: any, i: number) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-[10px] uppercase opacity-30 italic tracking-widest">Aucune pièce sélectionnée pour le moment</p>
            </div>
          )}

          <div className="text-center mt-20">
            <Link 
              to="/boutique" 
              className="inline-flex items-center gap-4 border border-black text-black px-12 py-5 text-[10px] tracking-[0.3em] uppercase hover:bg-black hover:text-white transition-all duration-500"
            >
              Toute la boutique <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
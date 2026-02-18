import { useState, useMemo, useEffect } from "react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import axios from "axios";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";

// Les filtres de navigation
const NAV_FILTERS = ["Tous", "Femme", "Homme", "Capuche", "Maillot"];

const Shop = () => {
  const [dbProducts, setDbProducts] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:5000/products");
        const formatted = res.data.map((p: any) => ({
          ...p,
          image: p.images && p.images.length > 0 ? p.images[0] : "",
          inStock: p.in_stock ?? true,
        }));
        setDbProducts(formatted);
      } catch (err) {
        console.error("Erreur API Shop:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // LOGIQUE DE FILTRAGE + RECHERCHE (MISE À JOUR AVEC UNISEXE)
  const filteredProducts = useMemo(() => {
    let result = dbProducts;

    // 1. Filtre par Catégorie / Genre / Type
    if (activeFilter !== "Tous") {
      result = result.filter((p) => {
        // Logique Spécifique pour le Genre (incluant Unisexe)
        if (activeFilter === "Homme") {
          return p.gender === "Homme" || p.gender === "Unisexe";
        }
        if (activeFilter === "Femme") {
          return p.gender === "Femme" || p.gender === "Unisexe";
        }

        // Logique pour les types de produits (Capuche, Maillot, etc.)
        if (activeFilter === "Maillot" || activeFilter === "Capuche") {
          return p.product_type === activeFilter;
        }
        
        return true;
      });
    }

    // 2. Barre de Recherche
    if (searchQuery.trim() !== "") {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // 3. Stock
    if (showInStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    // 4. Tri par prix
    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [dbProducts, activeFilter, searchQuery, sortBy, showInStockOnly]);

  return (
    <Layout>
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-display text-4xl lg:text-5xl font-light tracking-widest text-center mb-16 uppercase italic"
          >
            Boutique
          </motion.h1>

          {/* BARRE DE RECHERCHE */}
          <div className="max-w-2xl mx-auto mb-12 relative group">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors" size={18} />
            <input
              type="text"
              placeholder="RECHERCHER UN ARTICLE..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-b border-gray-200 py-4 pl-8 pr-10 outline-none focus:border-black text-[10px] tracking-[0.2em] uppercase transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="absolute right-0 top-1/2 -translate-y-1/2">
                <X size={14} className="text-gray-400 hover:text-black" />
              </button>
            )}
          </div>

          {/* BARRE DE FILTRES */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-12 border-b border-gray-100 pb-8">
            <div className="flex flex-wrap justify-center gap-1">
              {NAV_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`text-[10px] tracking-[0.2em] uppercase px-6 py-2 transition-all ${
                    activeFilter === f
                      ? "bg-black text-white font-bold"
                      : "text-gray-400 hover:text-black"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 text-[9px] tracking-widest uppercase text-gray-500 cursor-pointer hover:text-black transition-colors">
                <input
                  type="checkbox"
                  checked={showInStockOnly}
                  onChange={(e) => setShowInStockOnly(e.target.checked)}
                  className="accent-black w-3 h-3"
                />
                En stock uniquement
              </label>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-[9px] tracking-widest uppercase bg-transparent border border-gray-200 px-4 py-2 outline-none focus:border-black"
              >
                <option value="default">Trier par</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
              </select>
            </div>
          </div>

          {/* GRILLE DE PRODUITS */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <div className="w-10 h-[1px] bg-black animate-scale-x" />
              <span className="text-[9px] uppercase tracking-[0.5em] animate-pulse">Chargement KBON</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="py-32 text-center">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 italic">
                    Aucun résultat trouvé pour votre recherche.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Shop;
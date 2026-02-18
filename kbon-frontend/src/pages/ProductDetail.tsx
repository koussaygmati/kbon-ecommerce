import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "@/components/Layout";
import { useCart } from "@/contexts/CartContext";
import { Star, Minus, Plus, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // États pour les sélections
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  // On force "Noir" par défaut ici
  const [selectedColor, setSelectedColor] = useState<string>("Noir");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:5000/products");
        const found = res.data.find((p: any) => p.id === id);
        
        if (found) {
          setProduct({
            ...found,
            // MISE À JOUR DES TAILLES ICI
            sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
            // FORCE LE NOIR ICI
            colors: ["Noir"],
            rating: found.rating || 5,
            reviewCount: found.review_count || 12
          });
        }
      } catch (err) {
        console.error("Erreur chargement produit:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center animate-pulse uppercase tracking-widest text-xs">
          Chargement du modèle...
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="font-body text-muted-foreground">Produit non trouvé.</p>
          <Link to="/boutique" className="font-body text-sm underline mt-4 inline-block text-foreground">
            Retour à la boutique
          </Link>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Veuillez sélectionner une taille");
      return;
    }
    // selectedColor est déjà "Noir" par défaut
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedSize, selectedColor);
    }
    toast.success(`${product.name} ajouté au panier`);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <Link
          to="/boutique"
          className="inline-flex items-center gap-2 font-body text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Retour
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-[3/4] bg-secondary overflow-hidden"
          >
            <img
              src={product.images?.[0] || product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h1 className="font-display text-3xl lg:text-4xl font-light tracking-wide mb-4 uppercase">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-6">
              <span className="font-body text-xl text-foreground">
                {Number(product.price).toFixed(2)} TND
              </span>
            </div>

            <div className="flex items-center gap-2 mb-8">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < product.rating ? "fill-foreground text-foreground" : "text-border"} />
                ))}
              </div>
              <span className="font-body text-xs text-muted-foreground">({product.reviewCount} avis)</span>
            </div>

            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            {/* SIZES - Maintenant avec 2XL et 3XL */}
            <div className="mb-6">
              <p className="font-body text-[10px] tracking-[0.2em] uppercase text-gray-400 mb-3">Taille</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-10 border text-[10px] transition-all ${
                      selectedSize === size 
                      ? "border-black bg-black text-white" 
                      : "border-gray-200 text-foreground hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* COLORS - Uniquement Noir */}
            <div className="mb-8">
              <p className="font-body text-[10px] tracking-[0.2em] uppercase text-gray-400 mb-3">Couleur</p>
              <div className="flex flex-wrap gap-2">
                <button
                  className="px-6 py-2 border border-black bg-black text-white text-[10px] uppercase transition-all"
                >
                  Noir
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <p className="font-body text-[10px] tracking-[0.2em] uppercase text-gray-400">Quantité</p>
              <div className="flex items-center border border-border">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-secondary"><Minus size={14} /></button>
                <span className="font-body text-sm px-4">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:bg-secondary"><Plus size={14} /></button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!(product.in_stock ?? true)}
              className="w-full bg-black text-white font-body text-[11px] tracking-[0.3em] uppercase py-5 hover:bg-zinc-800 transition-colors disabled:opacity-40"
            >
              {(product.in_stock ?? true) ? "Ajouter au panier" : "Épuisé"}
            </button>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;
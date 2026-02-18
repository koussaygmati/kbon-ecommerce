import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { motion } from "framer-motion";
import axios from "axios";
import { supabase } from "@/integrations/supabase/client";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("delivery");
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: ""
  });

  // VÉRIFICATION DE LA CONNEXION ET REDIRECTION
  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        // IMPORTANT : On pose le marqueur avant de partir vers /auth
        localStorage.setItem("redirect_to_checkout", "true");
        toast.error("Veuillez vous connecter pour valider votre commande.");
        navigate("/auth");
      } else {
        setUserId(session.user.id);
        // On pré-remplit l'email avec celui du compte connecté
        setFormData(prev => ({ ...prev, email: session.user.email || "" }));
      }
    };
    
    checkUser();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) {
      toast.error("Session expirée. Veuillez vous reconnecter.");
      navigate("/auth");
      return;
    }

    setLoading(true);
    try {
      const formattedItems = items.map((item) => ({
        id: item.product.id,
        quantity: item.quantity,
        price: item.product.price,
        name: item.product.name,
        size: item.size || "M",
        color: item.color || "Noir"
      }));

      const payload = {
        customer: formData,
        items: formattedItems,
        totalPrice: totalPrice,
        paymentMethod: paymentMethod,
        userId: userId 
      };

      // Ton API Flask/Node
      await axios.post("http://127.0.0.1:5000/checkout", payload);
      
      toast.success("Commande confirmée ! Merci pour votre achat.");
      clearCart(); // Vide le State + le LocalStorage grâce à la modif du Context
      navigate("/");
    } catch (error: any) {
      console.error("Erreur commande:", error);
      toast.error(error.response?.data?.error || "Erreur lors de la commande");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate("/panier");
    return null;
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <h1 className="font-display text-3xl lg:text-4xl font-light tracking-wide text-center mb-12 text-foreground uppercase">
          Paiement
        </h1>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            
            <div>
              <h2 className="font-body text-xs tracking-[0.15em] uppercase mb-4 text-muted-foreground">Contact</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Prénom" required value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className="font-body text-sm border border-border px-4 py-3 bg-transparent text-foreground focus:outline-none focus:border-foreground" />
                <input type="text" placeholder="Nom" required value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className="font-body text-sm border border-border px-4 py-3 bg-transparent text-foreground focus:outline-none focus:border-foreground" />
                <input type="email" placeholder="Email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="md:col-span-2 font-body text-sm border border-border px-4 py-3 bg-transparent text-foreground focus:outline-none focus:border-foreground" />
                <input type="tel" placeholder="Téléphone" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="md:col-span-2 font-body text-sm border border-border px-4 py-3 bg-transparent text-foreground focus:outline-none focus:border-foreground" />
              </div>
            </div>

            <div>
              <h2 className="font-body text-xs tracking-[0.15em] uppercase mb-4 text-muted-foreground">Adresse de livraison</h2>
              <div className="grid grid-cols-1 gap-4">
                <input type="text" placeholder="Adresse" required value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="font-body text-sm border border-border px-4 py-3 bg-transparent text-foreground focus:outline-none focus:border-foreground" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Ville" required value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} className="font-body text-sm border border-border px-4 py-3 bg-transparent text-foreground focus:outline-none focus:border-foreground" />
                  <input type="text" placeholder="Code postal" required value={formData.zipCode} onChange={(e) => setFormData({...formData, zipCode: e.target.value})} className="font-body text-sm border border-border px-4 py-3 bg-transparent text-foreground focus:outline-none focus:border-foreground" />
                </div>
              </div>
            </div>

            <div className="bg-secondary/30 p-8 border border-border">
              <h2 className="font-body text-xs tracking-[0.15em] uppercase mb-6 text-foreground">Résumé de la commande</h2>
              <div className="space-y-3">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Articles ({items.reduce((sum, i) => sum + i.quantity, 0)})</span>
                  <span>{totalPrice.toFixed(2)} TND</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Livraison</span>
                  <span className="uppercase text-[10px] text-green-600 font-bold">Gratuite</span>
                </div>
                <div className="border-t border-border mt-4 pt-4 flex justify-between font-medium text-foreground">
                  <span className="uppercase tracking-widest text-xs">Total</span>
                  <span>{totalPrice.toFixed(2)} TND</span>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              className="w-full bg-black text-white py-5 text-[11px] uppercase tracking-[0.3em] transition-all hover:bg-zinc-800 disabled:opacity-50"
            >
              {loading ? "Traitement en cours..." : "Confirmer la commande"}
            </button>
          </motion.div>
        </form>
      </div>
    </Layout>
  );
};

export default Checkout;
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { useCart } from "@/contexts/CartContext";
import { Minus, Plus, X, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Cart = () => {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-3xl lg:text-4xl font-light tracking-wide mb-6">
            Votre panier est vide
          </h1>
          <Link
            to="/boutique"
            className="inline-flex items-center gap-3 border border-foreground text-foreground px-8 py-4 font-body text-xs tracking-[0.2em] uppercase hover:bg-foreground hover:text-background transition-all duration-300"
          >
            Continuer mes achats
            <ArrowRight size={14} />
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <h1 className="font-display text-3xl lg:text-4xl font-light tracking-wide text-center mb-12">
          Panier
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex gap-4 lg:gap-6 border-b border-border pb-6"
              >
                <Link to={`/produit/${item.product.id}`} className="w-24 lg:w-32 aspect-[3/4] bg-secondary flex-shrink-0 overflow-hidden">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-body text-sm font-light tracking-wide text-foreground">
                        {item.product.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-muted-foreground hover:text-foreground transition-colors p-1"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    {item.size && (
                      <p className="font-body text-xs text-muted-foreground mt-1">
                        Taille: {item.size}
                      </p>
                    )}
                    {item.color && (
                      <p className="font-body text-xs text-muted-foreground">
                        Couleur: {item.color}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-border">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1.5 text-foreground hover:bg-secondary transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-body text-xs px-3">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1.5 text-foreground hover:bg-secondary transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="font-body text-sm text-foreground">
                      {(item.product.price * item.quantity).toFixed(2)} €
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-secondary p-8">
            <h2 className="font-body text-xs tracking-[0.15em] uppercase mb-6">
              Résumé
            </h2>
            <div className="space-y-3 border-b border-border pb-6 mb-6">
              <div className="flex justify-between font-body text-sm text-muted-foreground">
                <span>Sous-total</span>
                <span>{totalPrice.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between font-body text-sm text-muted-foreground">
                <span>Livraison</span>
                <span>Gratuite</span>
              </div>
            </div>
            <div className="flex justify-between font-body text-sm font-medium text-foreground mb-8">
              <span>Total</span>
              <span>{totalPrice.toFixed(2)} €</span>
            </div>
            <Link
              to="/paiement"
              className="block w-full bg-foreground text-background font-body text-xs tracking-[0.2em] uppercase py-4 text-center hover:bg-foreground/90 transition-colors"
            >
              Passer la commande
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;

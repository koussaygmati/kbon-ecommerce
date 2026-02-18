import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ProductCard = ({ product, index = 0 }: { product: any, index?: number }) => {
  // Sécurité pour l'image : on prend la première du tableau ou une image par défaut
  const displayImage = product.images && product.images.length > 0 
    ? product.images[0] 
    : product.image;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* CORRECTION : L'URL doit correspondre à tes routes App.tsx */}
      <Link to={`/produit/${product.id}`} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-4">
          <img
            src={displayImage}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          {/* On utilise in_stock (format DB) ou inStock (format local) */}
          {!(product.in_stock ?? product.inStock) && (
            <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
              <span className="font-body text-xs tracking-[0.15em] uppercase text-foreground">
                Épuisé
              </span>
            </div>
          )}
        </div>
        <h3 className="font-body text-sm font-light tracking-wide text-foreground mb-1 uppercase">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="font-body text-sm text-foreground">
            {Number(product.price).toFixed(2)} TND
          </span>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;

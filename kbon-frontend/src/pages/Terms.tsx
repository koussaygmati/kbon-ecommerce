import Layout from "@/components/Layout";
import { motion } from "framer-motion";

const Terms = () => (
  <Layout>
    <div className="container mx-auto px-6 lg:px-8 py-20 lg:py-32 max-w-4xl">
      {/* En-tête minimaliste */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-black pb-12 mb-20 text-center"
      >
        <h1 className="text-[10px] tracking-[0.5em] uppercase text-gray-400 mb-4">Informations Légales</h1>
        <h2 className="font-display text-4xl lg:text-6xl font-light tracking-tighter italic uppercase">
          Conditions Générales
        </h2>
      </motion.div>

      {/* Corps du texte en grille pour un aspect plus "Editorial/Magazine" */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 font-body">
        
        {/* Section 1 & 2 */}
        <div className="md:col-span-4 text-[10px] tracking-widest uppercase font-bold text-black border-t pt-4">
          01. Objet & Produits
        </div>
        <div className="md:col-span-8 space-y-6 text-sm text-gray-500 leading-relaxed pb-12 border-b border-gray-100">
          <p>
            Les présentes conditions générales de vente régissent l'ensemble des transactions effectuées sur le site <span className="text-black font-medium">KBON</span>. 
            En passant commande, vous acceptez sans réserve les présentes conditions.
          </p>
          <p>
            Nos produits sont décrits avec la plus grande exactitude. Toutefois, KBON ne saurait être tenu responsable des variations de couleurs dues aux réglages de votre écran.
          </p>
        </div>

        {/* Section 3 & 4 */}
        <div className="md:col-span-4 text-[10px] tracking-widest uppercase font-bold text-black border-t pt-4">
          02. Prix & Commandes
        </div>
        <div className="md:col-span-8 space-y-6 text-sm text-gray-500 leading-relaxed pb-12 border-b border-gray-100">
          <p>
            Les prix sont indiqués en <span className="text-black">TND</span> (Dinar Tunisien), toutes taxes comprises. 
            KBON se réserve le droit de modifier ses prix à tout moment.
          </p>
          <p>
            La validation de la commande vaut acceptation des prix. Une confirmation vous sera envoyée instantanément par email après validation.
          </p>
        </div>

        {/* Section 5 & 6 */}
        <div className="md:col-span-4 text-[10px] tracking-widest uppercase font-bold text-black border-t pt-4">
          03. Livraison & Retours
        </div>
        <div className="md:col-span-8 space-y-6 text-sm text-gray-500 leading-relaxed">
          <p>
            Les livraisons sont effectuées à l'adresse indiquée. Les délais sont donnés à titre indicatif selon les zones géographiques desservies.
          </p>
          <p>
            Vous disposez d'un délai légal pour retourner un article. L'article doit être retourné <span className="italic">strictement</span> dans son état d'origine, non porté et avec ses étiquettes.
          </p>
        </div>

      </div>

      {/* Footer de page */}
      <div className="mt-32 pt-8 border-t border-black flex justify-between items-center">
        <span className="text-[9px] tracking-[0.3em] uppercase text-gray-400">KBON © 2026</span>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-[9px] tracking-[0.3em] uppercase hover:italic transition-all"
        >
          Retour en haut ↑
        </button>
      </div>
    </div>
  </Layout>
);

export default Terms;
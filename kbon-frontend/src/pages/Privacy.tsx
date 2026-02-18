import Layout from "@/components/Layout";
import { motion } from "framer-motion";

const Privacy = () => (
  <Layout>
    <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-20 max-w-3xl">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-4xl lg:text-5xl font-light tracking-wide text-center mb-12"
      >
        Politique de Confidentialité
      </motion.h1>
      <div className="space-y-8 font-body text-sm text-muted-foreground leading-relaxed">
        <section>
          <h2 className="font-display text-xl text-foreground mb-3">Collecte des données</h2>
          <p>Nous collectons uniquement les données nécessaires au traitement de vos commandes : nom, prénom, adresse email, numéro de téléphone et adresse de livraison.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-3">Utilisation des données</h2>
          <p>Vos données personnelles sont utilisées exclusivement pour le traitement de vos commandes, la communication relative à vos achats, et l'amélioration de nos services.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-3">Protection des données</h2>
          <p>Nous mettons en œuvre toutes les mesures techniques et organisationnelles pour protéger vos données personnelles contre tout accès non autorisé, modification ou destruction.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-3">Cookies</h2>
          <p>Notre site utilise des cookies pour améliorer votre expérience de navigation. Vous pouvez configurer votre navigateur pour refuser les cookies.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-foreground mb-3">Vos droits</h2>
          <p>Conformément à la réglementation en vigueur, vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles. Pour exercer ces droits, contactez-nous à koussaygmt@gmail.com.</p>
        </section>
      </div>
    </div>
  </Layout>
);

export default Privacy;

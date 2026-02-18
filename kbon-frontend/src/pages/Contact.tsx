import { useState } from "react";
import Layout from "@/components/Layout";
import { Mail, Phone, Facebook, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import axios from "axios";

const Contact = () => {
  // 1. État pour gérer les données du formulaire
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // 2. Fonction d'envoi vers ton backend Flask
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // On envoie les données à ton API
      await axios.post("http://127.0.0.1:5000/contact", formData);
      
      toast.success("Message envoyé ! Nous vous répondrons rapidement.");
      
      // On vide le formulaire après succès
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Erreur envoi message:", error);
      toast.error("Erreur lors de l'envoi. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl lg:text-5xl font-light tracking-wide text-center mb-16"
        >
          Contact
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-4xl mx-auto">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-display text-2xl font-light tracking-wide mb-6">
              Restons en contact
            </h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8">
              Une question, une suggestion ou besoin d'aide ? N'hésitez pas à nous écrire. 
              Notre équipe vous répondra dans les plus brefs délais.
            </p>
            <div className="space-y-4">
              <a
                href="mailto:koussaygmt@gmail.com"
                className="flex items-center gap-3 font-body text-sm text-foreground hover:text-muted-foreground transition-colors"
              >
                <Mail size={16} />
                koussaygmt@gmail.com
              </a>
              <a
                href="tel:+21623648915"
                className="flex items-center gap-3 font-body text-sm text-foreground hover:text-muted-foreground transition-colors"
              >
                <Phone size={16} />
                +216 23 648 915
              </a>
            </div>
            <div className="flex gap-4 mt-8">
              <a
                href="https://facebook.com/KBON"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Facebook size={18} />
                Facebook
              </a>
              <a
                href="https://instagram.com/KBON"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Instagram size={18} />
                Instagram
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              type="text"
              placeholder="Nom complet"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full font-body text-sm border border-border px-4 py-3 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
            />
            <input
              type="email"
              placeholder="Email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full font-body text-sm border border-border px-4 py-3 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
            />
            <input
              type="text"
              placeholder="Sujet"
              required
              value={formData.subject}
              onChange={(e) => setFormData({...formData, subject: e.target.value})}
              className="w-full font-body text-sm border border-border px-4 py-3 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
            />
            <textarea
              placeholder="Votre message"
              rows={5}
              required
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className="w-full font-body text-sm border border-border px-4 py-3 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors resize-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-foreground text-background font-body text-xs tracking-[0.2em] uppercase py-4 hover:bg-foreground/90 transition-colors disabled:opacity-50"
            >
              {loading ? "Envoi..." : "Envoyer"}
            </button>
          </motion.form>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
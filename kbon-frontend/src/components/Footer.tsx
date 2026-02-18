import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white"> {/* Forcé en noir et blanc */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl tracking-[0.2em] font-light mb-4">
              KBON
            </h3>
            <p className="font-body text-sm text-white/60 leading-relaxed">
              Mode contemporaine. Élégance intemporelle. Qualité sans compromis.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-body text-xs tracking-[0.15em] uppercase mb-4 text-white/80">
              Navigation
            </h4>
            <nav className="flex flex-col gap-2">
              {[
                { to: "/boutique", label: "Boutique" },
                { to: "/a-propos", label: "À propos" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-body text-sm text-white/50 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-body text-xs tracking-[0.15em] uppercase mb-4 text-white/80">
              Informations
            </h4>
            <nav className="flex flex-col gap-2">
              {[
                { to: "/conditions-generales", label: "Conditions générales" },
                { to: "/politique-confidentialite", label: "Politique de confidentialité" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-body text-sm text-white/50 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs tracking-[0.15em] uppercase mb-4 text-white/80">
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:koussaygmt@gmail.com"
                className="flex items-center gap-2 font-body text-sm text-white/50 hover:text-white transition-colors"
              >
                <Mail size={14} />
                koussaygmt@gmail.com
              </a>
              <a
                href="tel:+21623648915"
                className="flex items-center gap-2 font-body text-sm text-white/50 hover:text-white transition-colors"
              >
                <Phone size={14} />
                +216 23 648 915
              </a>
            </div>
            <div className="flex gap-4 mt-6">
              <a
                href="https://facebook.com/KBON"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com/KBON"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <p className="font-body text-xs text-white/30 text-center tracking-wider">
            © {new Date().getFullYear()} KBON. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
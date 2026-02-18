import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Menu, X, ShieldCheck, User, LogOut } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const { totalItems } = useCart();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Déconnecté avec succès");
  };

  const navLinks = [
    { to: "/", label: "Accueil" },
    { to: "/boutique", label: "Boutique" },
    { to: "/a-propos", label: "À propos" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 text-foreground">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link to="/" className="font-display text-2xl lg:text-3xl tracking-[0.2em] font-light text-foreground">
            KBON
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300">
                {link.label}
              </Link>
            ))}
            <Link to="/admin/login" className="font-body text-xs tracking-[0.15em] uppercase text-foreground/40 hover:text-foreground transition-colors duration-300 border-l border-border pl-8 flex items-center gap-2">
              <ShieldCheck size={14} /> Admin
            </Link>
          </nav>

          <div className="flex items-center gap-2 lg:gap-4">
            {/* ZONE UTILISATEUR MODIFIÉE */}
            {user ? (
              <div className="flex items-center gap-4 border-r border-border pr-4 mr-2">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <User size={18} strokeWidth={1.5} className="text-foreground" />
                    {/* LE POINT VERT */}
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 border-2 border-background rounded-full"></span>
                  </div>
                  <span className="hidden lg:block font-body text-[10px] tracking-[0.1em] uppercase font-medium text-foreground">
                    {/* Affiche le nom Google ou le début de l'email */}
                    {user.user_metadata?.full_name || user.email?.split('@')[0]}
                  </span>
                </div>
                {/* Bouton Déconnexion discret */}
                <button onClick={handleLogout} className="text-muted-foreground hover:text-red-500 transition-colors" title="Déconnexion">
                  <LogOut size={16} strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <Link to="/auth" className="p-2 text-foreground flex items-center gap-2 group">
                <User size={20} strokeWidth={1.5} />
                <span className="hidden lg:block font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground group-hover:text-foreground transition-colors">
                  Connexion
                </span>
              </Link>
            )}

            <Link to="/panier" className="relative p-2 text-foreground">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-foreground text-background text-[10px] flex items-center justify-center font-body rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-background border-t border-border overflow-hidden">
            <nav className="flex flex-col py-6 px-4">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)} className="font-body text-sm tracking-[0.15em] uppercase py-3 text-foreground">
                  {link.label}
                </Link>
              ))}
              
              <div className="border-t border-border mt-2 pt-4">
                {user ? (
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <User size={18} />
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 border-2 border-background rounded-full"></span>
                      </div>
                      <span className="font-body text-sm uppercase tracking-widest">{user.user_metadata?.full_name || user.email?.split('@')[0]}</span>
                    </div>
                    <button onClick={handleLogout} className="text-red-500 text-xs uppercase tracking-tighter">Déconnexion</button>
                  </div>
                ) : (
                  <Link to="/auth" onClick={() => setMenuOpen(false)} className="font-body text-sm tracking-[0.15em] uppercase py-3 text-foreground flex items-center gap-2">
                    <User size={16} /> Se connecter
                  </Link>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
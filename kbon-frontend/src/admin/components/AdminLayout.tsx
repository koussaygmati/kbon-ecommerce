import { Link, Outlet, useNavigate } from "react-router-dom";

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR STYLE ZARA PRO */}
      <nav className="fixed top-0 w-full bg-white border-b border-gray-100 z-50 px-6 lg:px-12 py-6 flex justify-between items-center">
        <div className="flex items-center gap-12">
          <Link to="/admin" className="font-display text-2xl tracking-[0.3em]">
            KBON <span className="text-[10px] tracking-widest text-gray-400">ADMIN</span>
          </Link>
          
          <div className="hidden md:flex gap-8 text-[10px] tracking-[0.2em] uppercase">
            <Link to="/admin/products" className="hover:text-gray-400 transition-colors">Produits</Link>
            <Link to="/admin/orders" className="hover:text-gray-400 transition-colors">Commandes</Link>
            <Link to="/admin/clients" className="hover:text-gray-400 transition-colors">Clients</Link>
            <Link to="/admin/statistiques" className="hover:text-gray-400 transition-colors">Stats</Link>
          </div>
        </div>

        <button 
          onClick={handleLogout}
          className="text-[10px] tracking-[0.2em] uppercase border border-black px-4 py-2 hover:bg-black hover:text-white transition-all"
        >
          Déconnexion
        </button>
      </nav>

      {/* CONTENU DES PAGES (Dashboard, Produits, etc.) */}
      <main className="pt-32 px-6 lg:px-12">
        <Outlet />
      </main>
    </div>
  );
}
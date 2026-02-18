import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Statistiques from "./pages/Statistiques"; 
import Products from "./pages/Products";
import Orders from "./pages/Orders";
// On importe AdminUsers.tsx et on le nomme Clients pour correspondre à ta route
import Clients from "./pages/AdminUsers"; 
import StatsDetails from "./pages/StatsDetails"; 
import RequireAuth from "./components/RequireAuth";
import Messages from "./pages/Messages";

export default function AdminRoutes() {
  return (
    <Routes>
      {/* Route publique au sein de l'admin (Connexion) */}
      <Route path="login" element={<Login />} />

      {/* --- ROUTES PROTÉGÉES (Nécessitent une connexion admin) --- */}
      <Route element={<RequireAuth />}>
        
        {/* L'index correspond à /admin (Tableau de bord principal) */}
        <Route index element={<Statistiques />} /> 
        
        {/* Gestion de l'inventaire */}
        <Route path="products" element={<Products />} />
        
        {/* Gestion des commandes clients */}
        <Route path="orders" element={<Orders />} />
        
        {/* Base de données des clients (Fichier AdminUsers.tsx) */}
        <Route path="clients" element={<Clients />} />
        
        {/* Détails des analyses et chiffres */}
        <Route path="statistiques" element={<StatsDetails />} />
        
        {/* Support client et messagerie */}
        <Route path="messages" element={<Messages />} />
        
      </Route>

      {/* --- SÉCURITÉ --- */}
      {/* Si l'URL ne correspond à rien dans /admin/*, on redirige vers le menu principal admin */}
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
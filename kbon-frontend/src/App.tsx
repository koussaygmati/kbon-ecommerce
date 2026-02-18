import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";

// --- PAGES PUBLIQUES (CLIENT) ---
import Index from "./pages/Index";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";

// --- AUTHENTIFICATION CLIENT ---
import AuthPage from "./pages/Auth"; 

// --- ROUTES ADMIN (BACKOFFICE) ---
import AdminRoutes from "./admin/AdminRoutes"; 

// Initialisation du client de requêtes (React Query)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {/* Le CartProvider englobe tout pour que le panier soit accessible partout */}
      <CartProvider>
        <Toaster />
        <Sonner position="top-center" />
        <BrowserRouter>
          <Routes>
            {/* --- ROUTES BOUTIQUE --- */}
            <Route path="/" element={<Index />} />
            <Route path="/boutique" element={<Shop />} />
            <Route path="/produit/:id" element={<ProductDetail />} />
            <Route path="/panier" element={<Cart />} />
            <Route path="/paiement" element={<Checkout />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/a-propos" element={<About />} />
            <Route path="/conditions-generales" element={<Terms />} />
            <Route path="/politique-confidentialite" element={<Privacy />} />
            
            {/* --- AUTHENTIFICATION --- */}
            <Route path="/auth" element={<AuthPage />} />
            
            {/* --- ESPACE ADMIN --- */}
            {/* Le "/*" est crucial ici pour que AdminRoutes puisse gérer ses propres sous-chemins */}
            <Route path="/admin/*" element={<AdminRoutes />} />

            {/* --- ERREUR 404 --- */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
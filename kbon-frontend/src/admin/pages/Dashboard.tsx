import { Link } from "react-router-dom";

export default function Statistiques() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Statistiques</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          to="/admin/products"
          className="bg-blue-100 p-6 rounded hover:bg-blue-200 transition-colors"
        >
          Produits
        </Link>
        <Link
          to="/admin/orders"
          className="bg-green-100 p-6 rounded hover:bg-green-200 transition-colors"
        >
          Commandes
        </Link>
        <Link
          to="/admin/clients"
          className="bg-yellow-100 p-6 rounded hover:bg-yellow-200 transition-colors"
        >
          Clients
        </Link>
        <Link
          to="/admin/statistiques"
          className="bg-purple-100 p-6 rounded hover:bg-purple-200 transition-colors"
        >
          Statistiques
        </Link>
      </div>
    </div>
  );
}


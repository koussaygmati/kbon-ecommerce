import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/admin/login", {
        username,
        password,
      });
      localStorage.setItem("admin_token", res.data.access_token);
      navigate("/admin");
    } catch (err: any) {
      setError(err.response?.data?.msg || "IDENTIFIANTS INCORRECTS");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      {/* Logo KBON */}
      <div className="mb-12">
        <h1 className="font-display text-4xl lg:text-5xl tracking-[0.3em] font-light">
          KBON
        </h1>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[400px]"
      >
        <h2 className="font-body text-[11px] tracking-[0.2em] uppercase mb-10 text-center text-gray-500">
          Accès Administrateur
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <p className="text-[10px] tracking-widest text-red-600 mb-4 text-center">
              {error}
            </p>
          )}

          <div className="space-y-1">
            <label className="text-[10px] tracking-[0.15em] uppercase text-gray-400">Identifiant</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors duration-300 text-sm font-light tracking-wide rounded-none bg-transparent"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] tracking-[0.15em] uppercase text-gray-400">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-gray-300 py-2 focus:border-black outline-none transition-colors duration-300 text-sm font-light tracking-wide rounded-none bg-transparent"
              required
            />
          </div>

          <div className="pt-6">
            <button
              type="submit"
              className="w-full bg-black text-white py-4 text-[11px] tracking-[0.25em] uppercase hover:bg-zinc-800 transition-colors duration-500 rounded-none shadow-none"
            >
              Se connecter
            </button>
          </div>
        </form>

        <div className="mt-12 text-center">
          <button 
            type="button"
            onClick={() => navigate("/")}
            className="text-[10px] tracking-[0.15em] uppercase text-gray-400 hover:text-black transition-colors"
          >
            Retour à la boutique
          </button>
        </div>
      </motion.div>
    </div>
  );
}
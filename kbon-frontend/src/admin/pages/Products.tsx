import { useState, useEffect } from "react";
import axios from "axios";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { ArrowLeft, Image as ImageIcon, Trash2, Edit2 } from "lucide-react";
import { Link } from "react-router-dom";

interface Product {
  id?: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  gender?: string;
  product_type?: string;
  featured?: boolean;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<Product>({
    name: "",
    description: "",
    price: 0,
    image: "",
    category: "Général",
    gender: "Homme",
    product_type: "Maillot",
    featured: false
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const API_URL = "http://127.0.0.1:5000/products";

  const fetchProducts = async () => {
    try {
      const res = await axios.get(API_URL);
      const formattedData = res.data.map((p: any) => ({
        ...p,
        // Correction : Priorité à l'URL propre pour l'affichage
        image: p.images && p.images.length > 0 ? p.images[0] : (p.image || "")
      }));
      setProducts(formattedData);
    } catch (err) {
      console.error("Erreur fetch:", err);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setForm({ ...form, [name]: name === "price" ? parseFloat(value) : val });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    setIsUploading(true);
    
    const file = e.target.files[0];
    
    // CORRECTION CRITIQUE : Nettoyage du nom de fichier (Canva ajoute souvent des espaces/parenthèses)
    // On garde uniquement lettres, chiffres et points pour éviter les URLs cassées.
    const fileExt = file.name.split('.').pop();
    const cleanFileName = file.name.split('.')[0].replace(/[^a-zA-Z0-9]/g, "_");
    const fileName = `${Date.now()}_${cleanFileName}.${fileExt}`;

    try {
      const { data, error } = await supabase.storage
        .from("products")
        .upload(fileName, file, { upsert: true });

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from("products")
        .getPublicUrl(fileName);

      setForm({ ...form, image: urlData.publicUrl });
      console.log("Image uploadée avec succès :", urlData.publicUrl);
    } catch (err) {
      console.error("Erreur upload Supabase:", err);
      alert("Erreur lors de l'import : vérifiez que le bucket 'products' est bien PUBLIC.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("admin_token");
    if (!token) return alert("Session expirée");

    if (!form.image) return alert("Veuillez importer un visuel avant d'enregistrer.");

    try {
      const config = { 
        headers: { 
          Authorization: `Bearer ${token.trim()}`, 
          "Content-Type": "application/json" 
        } 
      };

      const payload = {
        ...form,
        images: [form.image], // Backend attend souvent un tableau
        in_stock: true
      };

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, payload, config);
      } else {
        await axios.post(API_URL, payload, config);
      }

      // Reset
      setForm({ name: "", description: "", price: 0, image: "", category: "Général", gender: "Homme", product_type: "Maillot", featured: false });
      setEditingId(null);
      fetchProducts();
      alert("Article enregistré avec succès !");
    } catch (err: any) {
      console.error("Erreur Submit:", err);
      alert("Erreur lors de l'enregistrement sur le serveur.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer définitivement cet article ?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`, { 
        headers: { Authorization: `Bearer ${localStorage.getItem("admin_token")?.trim()}` } 
      });
      fetchProducts();
    } catch (err) { 
      console.error(err); 
    }
  };

  return (
    <div className="min-h-screen bg-white text-black font-body">
      {/* HEADER */}
      <div className="border-b border-gray-100 p-6 flex justify-between items-center sticky top-0 bg-white z-50">
        <Link to="/admin" className="group flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase transition-all">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Retour Dashboard
        </Link>
        <h1 className="text-[11px] tracking-[0.5em] uppercase font-light italic">KBON / Catalogue</h1>
        <div className="w-24"></div>
      </div>

      <div className="max-w-7xl mx-auto py-16 px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="mb-24 max-w-2xl mx-auto"
        >
          <h2 className="text-[10px] tracking-[0.4em] uppercase text-gray-400 mb-8 italic">
            {editingId ? "Modification de l'article" : "Nouvelle insertion"}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="space-y-6">
              <input 
                name="name" 
                placeholder="DÉSIGNATION DE L'ARTICLE" 
                value={form.name} 
                onChange={handleChange} 
                className="w-full border-b border-gray-200 py-4 outline-none text-[12px] tracking-widest uppercase focus:border-black transition-colors" 
                required 
              />
              <div className="grid grid-cols-2 gap-8">
                <input 
                  name="price" 
                  type="number" 
                  placeholder="VALEUR (TND)" 
                  value={form.price || ""} 
                  onChange={handleChange} 
                  className="border-b border-gray-200 py-4 outline-none text-[12px] tracking-widest focus:border-black transition-colors" 
                  required 
                />
                <input 
                  name="category" 
                  placeholder="COLLECTION" 
                  value={form.category} 
                  onChange={handleChange} 
                  className="border-b border-gray-200 py-4 outline-none text-[12px] tracking-widest uppercase focus:border-black transition-colors" 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <select name="gender" value={form.gender} onChange={handleChange} className="border-b border-gray-200 py-4 outline-none text-[10px] tracking-widest uppercase bg-transparent focus:border-black transition-colors">
                <option value="Homme">HOMME</option>
                <option value="Femme">FEMME</option>
                <option value="Unisexe">UNISEXE</option>
              </select>
              <select name="product_type" value={form.product_type} onChange={handleChange} className="border-b border-gray-200 py-4 outline-none text-[10px] tracking-widest uppercase bg-transparent focus:border-black transition-colors">
                <option value="Maillot">MAILLOT</option>
                <option value="Capuche">CAPUCHE</option>
                <option value="Accessoire">ACCESSOIRE</option>
              </select>
            </div>

            <textarea 
              name="description" 
              placeholder="NOTES TECHNIQUES & DÉTAILS" 
              value={form.description} 
              onChange={handleChange} 
              className="w-full border-b border-gray-200 py-4 outline-none text-[11px] tracking-wider h-24 focus:border-black transition-colors" 
              required 
            />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-6 border-b border-gray-100">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} className="w-3 h-3 accent-black" />
                <span className="text-[9px] tracking-[0.2em] uppercase text-gray-500 group-hover:text-black transition-colors">Édition Limitée / Vedette</span>
              </label>
              
              <div className="relative">
                <input type="file" id="img-upload" accept="image/*" onChange={handleImageUpload} className="hidden" />
                <label htmlFor="img-upload" className="flex items-center gap-2 text-[9px] tracking-widest uppercase cursor-pointer border border-black px-6 py-2 hover:bg-black hover:text-white transition-all">
                  <ImageIcon size={12} />
                  {isUploading ? "Chargement..." : form.image ? "Visuel Prêt" : "Importer Visuel"}
                </label>
              </div>
            </div>

            <button type="submit" disabled={isUploading} className="w-full bg-black text-white py-5 text-[10px] tracking-[0.4em] uppercase hover:bg-zinc-800 transition-all disabled:bg-gray-400">
              {editingId ? "Valider les modifications" : "Enregistrer l'article"}
            </button>
            
            {editingId && (
              <button type="button" onClick={() => {setEditingId(null); setForm({name:"", description:"", price:0, image:"", category:"Général", gender:"Homme", product_type:"Maillot", featured:false})}} className="w-full text-[9px] tracking-widest uppercase text-gray-400">Annuler</button>
            )}
          </form>
        </motion.div>

        {/* LISTE DES PRODUITS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
          {products.map((p, index) => (
            <motion.div 
              key={p.id || index} 
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="group"
            >
              <div className="aspect-[3/4] overflow-hidden bg-gray-50 mb-6 relative border border-gray-100">
                {p.image ? (
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[8px] uppercase text-gray-400">Aucun visuel</div>
                )}
                {p.featured && <span className="absolute top-4 left-4 border border-black bg-white text-black text-[7px] px-2 py-1 uppercase tracking-tighter italic">Featured</span>}
              </div>
              
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-[10px] tracking-[0.2em] uppercase font-bold">{p.name}</h3>
                  <p className="text-[9px] text-gray-400 mt-1 uppercase tracking-widest">{p.gender} / {p.product_type}</p>
                </div>
                <span className="text-[10px] tracking-tighter">{p.price} TND</span>
              </div>

              <div className="flex gap-6 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => { setForm(p); setEditingId(p.id!); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
                  className="flex items-center gap-1 text-[8px] uppercase tracking-widest border-b border-black pb-1"
                >
                  <Edit2 size={10} /> Éditer
                </button>
                <button 
                  onClick={() => p.id && handleDelete(p.id)} 
                  className="flex items-center gap-1 text-[8px] uppercase tracking-widest text-red-500 border-b border-red-500 pb-1"
                >
                  <Trash2 size={10} /> Supprimer
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
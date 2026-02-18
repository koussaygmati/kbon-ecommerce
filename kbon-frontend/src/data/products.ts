export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  description: string;
  images: string[];
  inStock: boolean;
  sizes?: string[];
  colors?: string[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
}

export const categories = [
  "Tous",
  "Femme",
  "Homme",
  "Accessoires",
  "Chaussures",
];

export const products: Product[] = [
  {
    id: "1",
    name: "Manteau Oversize en Laine",
    price: 189.0,
    originalPrice: 249.0,
    category: "Femme",
    description:
      "Manteau oversize en laine mélangée de haute qualité. Coupe droite et élégante, idéal pour les saisons froides. Doublure intérieure soyeuse pour un confort optimal.",
    images: [
      "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800",
      "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400",
    ],
    inStock: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Beige", "Noir", "Gris"],
    rating: 4.8,
    reviewCount: 124,
    isNew: true,
  },
  {
    id: "2",
    name: "Blazer Structuré",
    price: 129.0,
    category: "Femme",
    description:
      "Blazer structuré avec épaules marquées. Fermeture à un bouton. Tissu fluide et confortable pour un look professionnel.",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800",
    ],
    inStock: true,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Noir", "Beige"],
    rating: 4.6,
    reviewCount: 89,
  },
  {
    id: "3",
    name: "Pantalon Droit Classique",
    price: 79.0,
    category: "Homme",
    description:
      "Pantalon droit en tissu stretch confortable. Coupe classique intemporelle. Parfait pour toutes les occasions.",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800",
    ],
    inStock: true,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Noir", "Marine", "Gris"],
    rating: 4.5,
    reviewCount: 203,
  },
  {
    id: "4",
    name: "Pull en Cachemire",
    price: 149.0,
    category: "Femme",
    description:
      "Pull en pur cachemire d'une douceur incomparable. Col rond, coupe regular. Un essentiel du dressing.",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
    ],
    inStock: true,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Crème", "Noir", "Camel"],
    rating: 4.9,
    reviewCount: 67,
    isNew: true,
  },
  {
    id: "5",
    name: "Chemise en Lin",
    price: 69.0,
    category: "Homme",
    description:
      "Chemise en lin naturel, légère et respirante. Coupe décontractée, parfaite pour l'été.",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800",
    ],
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blanc", "Beige", "Bleu ciel"],
    rating: 4.4,
    reviewCount: 156,
  },
  {
    id: "6",
    name: "Sac Bandoulière Cuir",
    price: 199.0,
    category: "Accessoires",
    description:
      "Sac bandoulière en cuir véritable. Finitions soignées, compartiments multiples. L'accessoire parfait.",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
    ],
    inStock: true,
    colors: ["Noir", "Cognac", "Beige"],
    rating: 4.7,
    reviewCount: 92,
  },
  {
    id: "7",
    name: "Bottines Chelsea",
    price: 159.0,
    originalPrice: 199.0,
    category: "Chaussures",
    description:
      "Bottines Chelsea en cuir souple. Semelle en caoutchouc pour un confort optimal. Style intemporel.",
    images: [
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800",
    ],
    inStock: true,
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: ["Noir", "Marron"],
    rating: 4.6,
    reviewCount: 178,
  },
  {
    id: "8",
    name: "Robe Midi Fluide",
    price: 99.0,
    category: "Femme",
    description:
      "Robe midi en tissu fluide et léger. Coupe évasée flatteuse. Idéale pour les beaux jours.",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
    ],
    inStock: false,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Noir", "Vert olive"],
    rating: 4.3,
    reviewCount: 45,
  },
  {
    id: "9",
    name: "Écharpe en Laine",
    price: 49.0,
    category: "Accessoires",
    description: "Écharpe douce en laine mérinos. Grande taille pour s'envelopper chaleureusement.",
    images: [
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800",
    ],
    inStock: true,
    colors: ["Beige", "Gris", "Noir"],
    rating: 4.5,
    reviewCount: 134,
  },
  {
    id: "10",
    name: "Costume Slim Fit",
    price: 299.0,
    category: "Homme",
    description:
      "Costume slim fit en laine fine. Coupe moderne et élégante. Comprend veste et pantalon.",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    ],
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Noir", "Marine", "Anthracite"],
    rating: 4.8,
    reviewCount: 76,
    isNew: true,
  },
  {
    id: "11",
    name: "Sneakers Minimalistes",
    price: 119.0,
    category: "Chaussures",
    description: "Sneakers au design épuré en cuir blanc. Semelle plate confortable. Le basique parfait.",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
    ],
    inStock: true,
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
    colors: ["Blanc", "Noir"],
    rating: 4.7,
    reviewCount: 289,
  },
  {
    id: "12",
    name: "Ceinture en Cuir",
    price: 59.0,
    category: "Accessoires",
    description: "Ceinture en cuir véritable avec boucle métallique élégante. Finitions premium.",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    ],
    inStock: true,
    sizes: ["S", "M", "L"],
    colors: ["Noir", "Cognac"],
    rating: 4.4,
    reviewCount: 67,
  },
];

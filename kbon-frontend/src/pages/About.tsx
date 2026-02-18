import Layout from "@/components/Layout";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import logo from "@/assets/logo.png";

// Composant pour l'animation des chiffres (Counter)
const Counter = ({ value, duration = 2 }: { value: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true }); // Correction : true avec minuscule
  const numericValue = parseInt(value.replace(/\D/g, ""));
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = numericValue;
      const totalMiliseconds = duration * 1000;
      const incrementTime = totalMiliseconds / end;

      const timer = setInterval(() => {
        start += 1;
        setCount((prev) => {
          if (prev < end) return prev + 1;
          clearInterval(timer);
          return end;
        });
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, numericValue, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-24 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-[10px] tracking-[0.5em] text-gray-400 uppercase">Est. 2025</span>
          <h1 className="font-display text-4xl lg:text-6xl font-light tracking-widest mt-4 italic uppercase">
            L'Univers KBON
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Section Logo Haute Qualité */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square flex items-center justify-center bg-[#fcfcfc] overflow-hidden group border border-gray-50"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle,_#f0f0f0_0%,_transparent_70%)] opacity-50" />
            
            <img
              src={logo}
              alt="KBON Studio"
              className="relative w-4/5 h-4/5 object-contain transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* Section Texte Professionnel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="font-display text-[12px] tracking-[0.3em] uppercase font-bold mb-8 border-l-2 border-black pl-4">
              Fusion entre Art Digital & Textile
            </h2>
            
            <div className="space-y-6 font-body text-sm text-gray-500 leading-relaxed text-justify">
              <p>
                <span className="text-black font-semibold">KBON</span> n'est pas simplement une marque de vêtements, c'est un studio créatif né d'une vision hybride. Pour cette première année, nous avons fusionné l'expertise du <span className="text-black font-medium text-xs">graphic design</span> avec la précision de l'impression <span className="text-black font-medium text-xs">DTF</span>.
              </p>
              <p>
                Notre aventure débute avec une sélection rigoureuse de <span className="italic">Capuches</span> et <span className="italic">Maillots</span>, conçus comme des toiles vierges. Chaque pièce est le résultat d'un processus technique exigeant, où le design numérique rencontre la texture du textile pour un rendu visuel sans compromis.
              </p>
            </div>

            {/* Statistiques avec chiffres qui montent */}
            <div className="grid grid-cols-3 gap-4 mt-16 pt-8 border-t border-gray-100">
              {[
                { number: "50+", label: "Modèles" },
                { number: "2k+", label: "Clients" },
                { number: "98%", label: "Satisfaction" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-2xl lg:text-3xl font-light text-black">
                    <Counter value={stat.number} />
                  </p>
                  <p className="font-body text-[9px] text-gray-400 tracking-[0.2em] uppercase mt-2 font-bold">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
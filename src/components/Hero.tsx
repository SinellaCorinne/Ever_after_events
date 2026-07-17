import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart, ArrowDown, Sparkles } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section 
      ref={ref}
      id="hero" 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Image d'arrière-plan plein écran */}
      <div className="fixed inset-0 w-full h-full">
        <img 
          src="/hero-background.jpg"
          alt="Mariage élégant"
          className="w-full h-full object-cover"
        />
        {/* Overlay gradient luxueux */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
      </div>

      {/* Particules scintillantes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full opacity-60"
          animate={{ 
            scale: [0, 1, 0],
            opacity: [0, 0.8, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2
          }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/3 w-2 h-2 bg-rose-300 rounded-full opacity-60"
          animate={{ 
            scale: [0, 1, 0],
            opacity: [0, 0.8, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
            delay: 1
          }}
        />
        <motion.div 
          className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-amber-300 rounded-full opacity-60"
          animate={{ 
            scale: [0, 1, 0],
            opacity: [0, 0.8, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
            delay: 2
          }}
        />
      </div>

      <motion.div 
        style={{ opacity }}
        className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Badge Premium avec Shimmer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-sm font-semibold text-white shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            <Sparkles size={16} className="relative z-10 text-rose-300" />
            <span className="relative z-10 badge-luxe">Wedding Planners d'Excellence</span>
          </motion.div>

          {/* Main Title avec Typography Luxe */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-tight drop-shadow-2xl">
            <span className="block text-white font-bold tracking-tight">
              DITES OUI À
            </span>
            <span className="block mt-2 text-white font-bold tracking-tight">
              L'EXCELLENCE
            </span>
            <span className="block mt-6 text-4xl md:text-5xl lg:text-6xl text-gradient-rose-vibrant italic font-light">
              Vivez pleinement l'instant
            </span>
          </h1>

          {/* Subtitle élégante */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto leading-relaxed font-light tracking-wide drop-shadow-md"
          >
            Ever After Events prend tout en charge, avec cœur et attention, pour que vous ne viviez que l'émotion de ce jour unique.
          </motion.p>

          {/* CTA Buttons avec Hover Premium */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-full font-semibold text-lg hover-glow shadow-2xl hover:shadow-rose-500/50 relative overflow-hidden transition-all duration-300 hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-rose-600 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Heart size={22} className="relative z-10 animate-heartbeat" />
              <span className="relative z-10">Demander un Devis</span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-3 px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/40 hover:border-white/60 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-xl"
            >
              <span>Découvrir nos Services</span>
              <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
       
      </motion.div>
    </section>
  );
}

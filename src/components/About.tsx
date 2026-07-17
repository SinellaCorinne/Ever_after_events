import { motion } from 'framer-motion';
import { Heart, Users, Award, Calendar, Sparkles } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Heart, value: '200+', label: 'Mariages Organisés', color: 'from-rose-400 to-rose-600' },
    { icon: Users, value: '98%', label: 'Clients Satisfaits', color: 'from-pink-400 to-pink-600' },
    { icon: Award, value: '15+', label: 'Ans d\'Expérience', color: 'from-rose-500 to-pink-500' },
    { icon: Calendar, value: '100%', label: 'Sur Mesure', color: 'from-pink-500 to-rose-500' },
  ];

  return (
    <section id="about" className="relative py-32 overflow-hidden bg-gradient-to-b from-white via-rose-50/30 to-white">
      {/* Halos lumineux d'arrière-plan */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-rose-200/30 to-pink-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-pink-200/30 to-rose-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Layout 2 Colonnes Asymétrique */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Colonne Gauche - Image & Badge */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Image principale */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl hover-lift">
              <img 
                src="/about-team.jpg" 
                alt="L'équipe Ever After Events"
                className="w-full h-[600px] object-cover"
              />
              {/* Overlay subtil */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              {/* Badge flottant en glassmorphism */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute bottom-8 right-8 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 shadow-2xl"
              >
                <div className="flex items-center gap-3 text-white">
                  <div className="bg-gradient-to-br from-rose-400 to-rose-600 p-3 rounded-xl">
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-lg">Fondée en 2009</div>
                    <div className="text-sm text-white/90 font-light">Passion & Excellence</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Décoration - ligne dorée */}
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-l-4 border-b-4 border-rose-300/40 rounded-bl-3xl" />
          </motion.div>

          {/* Colonne Droite - Histoire & Vision */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Sur-titre chic */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block"
            >
              <span className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-full text-xs font-bold tracking-[0.2em] text-rose-700 uppercase">
                <Sparkles size={14} className="text-rose-500" />
                L'Esprit Ever After Events
              </span>
            </motion.div>

            {/* Titre principal */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight text-gray-900"
            >
              Créateurs de moments{' '}
              <span className="block mt-2 italic font-serif text-gradient-rose-vibrant">
                inoubliables
              </span>
            </motion.h2>

            {/* Paragraphe avec lettrine */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="space-y-6 text-lg text-gray-700 leading-relaxed"
            >
              <p className="first-letter:text-6xl first-letter:font-serif first-letter:text-rose-600 first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                Depuis 2009, Ever After Events accompagne les couples dans la préparation du plus beau jour de leur vie. Notre équipe passionnée et expérimentée met tout en œuvre pour créer des célébrations uniques qui reflètent parfaitement votre histoire d'amour.
              </p>
              
              <p className="font-light">
                De la sélection du lieu parfait à la coordination du jour J, en passant par la décoration et la gestion des prestataires, nous prenons en charge chaque détail avec professionnalisme et créativité. Votre sérénité est notre priorité absolue.
              </p>
            </motion.div>

            {/* Citation élégante comme carte de vœux */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="relative bg-gradient-to-br from-rose-50 to-pink-50 border-l-4 border-rose-400 rounded-2xl p-8 shadow-lg"
            >
              <div className="absolute top-4 left-4 text-rose-300 text-6xl font-serif leading-none">"</div>
              <p className="relative text-xl md:text-2xl font-serif italic text-gray-800 leading-relaxed pl-8">
                Chaque mariage est une histoire unique qui mérite une célébration exceptionnelle.
              </p>
              <div className="mt-4 text-right text-sm font-semibold text-rose-600 tracking-wider">
                — L'ÉQUIPE EVER AFTER EVENTS
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bannière Statistiques Élégante */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-rose-50/60 backdrop-blur-md rounded-3xl border border-rose-100 p-8 md:p-12 shadow-sm"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center group cursor-pointer"
              >
                {/* Icône avec effet glow */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-white to-rose-50 rounded-2xl mb-4 shadow-lg group-hover:shadow-rose-200/50 transition-all duration-300"
                >
                  <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-xl group-hover:animate-pulse-glow`}>
                    <stat.icon size={28} className="text-white" strokeWidth={2.5} />
                  </div>
                </motion.div>

                {/* Chiffre avec animation */}
                <motion.div
                  whileHover={{ scale: 1.15, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-4xl md:text-5xl font-bold text-gradient-rose-vibrant mb-2"
                >
                  {stat.value}
                </motion.div>

                {/* Label */}
                <div className="text-sm md:text-base text-gray-700 font-medium tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

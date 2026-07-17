import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sophie & Thomas',
      date: 'Juin 2024',
      location: 'Château de Santeny',
      rating: 5,
      text: 'Ever After Events a transformé notre mariage en un conte de fées ! Chaque détail était parfait, et nous avons pu profiter pleinement de notre journée sans stress. Un immense merci à toute l\'équipe pour leur professionnalisme et leur bienveillance.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    {
      name: 'Marie & Alexandre',
      date: 'Septembre 2024',
      location: 'Domaine de Chantilly',
      rating: 5,
      text: 'Organisation impeccable, créativité débordante et une équipe au petit soin. Notre mariage était exactement comme nous l\'avions imaginé, voire mieux ! Nous recommandons Ever After Events à 100%. Merci pour cette journée magique !',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    {
      name: 'Julie & Marc',
      date: 'Mai 2024',
      location: 'Jardin des Tuileries',
      rating: 5,
      text: 'Un professionnalisme exemplaire et une écoute attentive de nos souhaits. Ever After Events a su créer une ambiance magique pour notre mariage champêtre. Chaque moment était parfait. Merci infiniment pour votre dévouement !',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    },
  ];

  return (
    <section id="testimonials" className="bg-gradient-to-b from-white via-rose-50/30 to-white py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête éditoriale */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Badge haut de page */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-block mb-6"
          >
            <span className="text-xs font-semibold tracking-[0.2em] text-rose-600 uppercase">
              ILS NOUS ONT FAIT CONFIANCE
            </span>
          </motion.div>

          {/* Titre H2 */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 mb-6 leading-tight"
          >
            Histoires de{' '}
            <span className="italic font-serif text-rose-600">
              bonheur
            </span>
          </motion.h2>

          {/* Sous-titre */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Ce sont nos mariés qui parlent le mieux de l'expérience Ever After Events.
          </motion.p>
        </motion.div>

        {/* Grille de témoignages avec photos réelles */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="bg-white/90 backdrop-blur-md rounded-3xl p-8 border border-rose-100 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between relative"
            >
              {/* Guillemets géants en fond de carte (opacité très légère) */}
              <Quote 
                className="absolute top-6 right-6 text-rose-100" 
                size={64} 
                strokeWidth={1.5}
              />
              
              {/* Contenu de la carte */}
              <div className="relative z-10">
                {/* Étoiles dorées bien visibles */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={18} 
                      className="fill-amber-400 text-amber-400" 
                    />
                  ))}
                </div>

                {/* Texte du témoignage - Gris foncé / Noir parfaitement lisible */}
                <p className="text-gray-800 leading-relaxed mb-8 text-base">
                  "{testimonial.text}"
                </p>

                {/* Photo réelle et informations mariés */}
                <div className="flex items-center gap-4 pt-6 border-t border-rose-100">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full border-2 border-rose-200 object-cover shadow-md"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-gray-900 text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs text-rose-600 font-medium">
                      {testimonial.location} • {testimonial.date}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bannière de réassurance globale */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-50 to-rose-50 border border-amber-200 rounded-full shadow-lg">
            <span className="text-base text-gray-800">
              ⭐ <span className="font-semibold">Note moyenne : 4.9 / 5</span> sur Google & Mariages.net{' '}
              <span className="text-sm text-gray-600">(Basé sur 210+ avis vérifiés)</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

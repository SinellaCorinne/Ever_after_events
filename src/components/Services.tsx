import { motion } from 'framer-motion';
import { Check, Sparkles, Crown, Palette } from 'lucide-react';

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1] as const,
      },
    },
  };

  const services = [
    {
      icon: Sparkles,
      title: 'Formule Essentielle',
      price: '2 500€',
      priceLabel: 'À partir de',
      description: 'L\'essentiel pour un mariage réussi avec notre accompagnement de qualité',
      features: [
        'Consultation initiale et conseil personnalisé',
        'Aide à la sélection du lieu idéal',
        'Coordination avec 3 prestataires clés',
        'Coordination complète du jour J (8h)',
        'Planning et rétroplanning détaillés',
        'Assistance téléphonique prioritaire',
      ],
      iconGradient: 'from-blue-400 to-cyan-500',
    },
    {
      icon: Crown,
      title: 'Formule Prestige',
      price: '5 500€',
      priceLabel: 'À partir de',
      description: 'Organisation complète et personnalisée pour un mariage d\'exception',
      features: [
        'Tous les services de la Formule Essentielle',
        'Coordination illimitée de tous vos prestataires',
        'Conception et design entièrement personnalisés',
        'Gestion du budget et négociations avantageuses',
        'Coordination complète (jour J + répétitions)',
        'Book de mariage personnalisé de luxe',
        'Accompagnement VIP jusqu\'au jour J',
        'Service conciergerie dédié',
      ],
      featured: true,
      iconGradient: 'from-rose-400 to-pink-500',
    },
    {
      icon: Palette,
      title: 'Service Décoration',
      price: 'Sur devis',
      priceLabel: 'Personnalisé',
      description: 'Créez l\'ambiance de vos rêves avec notre expertise artistique',
      features: [
        'Consultation approfondie et moodboard',
        'Design floral sur-mesure et créatif',
        'Décoration complète de la cérémonie',
        'Décoration élégante de la réception',
        'Création d\'ambiance lumineuse',
        'Installation et démontage professionnels',
      ],
      iconGradient: 'from-purple-400 to-fuchsia-500',
    },
  ];

  return (
    <section 
      id="services" 
      className="relative py-32 overflow-hidden bg-gradient-to-b from-rose-50/40 via-white to-pink-50/30"
    >
      {/* Halos lumineux d'arrière-plan */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-rose-200/20 to-pink-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-pink-200/20 to-rose-200/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* En-tête de section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-full text-xs font-bold tracking-[0.2em] text-rose-700 uppercase mb-6"
          >
            <Sparkles size={14} className="text-rose-500" />
            Nos Prestations
          </motion.span>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 mb-6 leading-tight">
            Nos Formules{' '}
            <span className="block mt-2 italic text-gradient-rose-vibrant">
              d'Excellence
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
            Des prestations sur-mesure adaptées à tous vos besoins et à votre budget
          </p>
        </motion.div>

        {/* Grille de cartes */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 items-start"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className={`relative flex flex-col justify-between h-full bg-white/80 backdrop-blur-xl border rounded-3xl p-8 shadow-xl transition-all duration-300 ${
                service.featured 
                  ? 'md:scale-105 border-2 border-rose-400/80 shadow-2xl shadow-rose-200/50 hover:-translate-y-3' 
                  : 'border-rose-100 hover:shadow-2xl hover:-translate-y-2'
              }`}
            >
              {/* Badge Recommandé pour la carte centrale */}
              {service.featured && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                >
                  <div className="relative px-6 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-lg uppercase tracking-widest overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    <span className="relative z-10 flex items-center gap-2">
                      ✨ Le Choix des Mariés
                    </span>
                  </div>
                </motion.div>
              )}

              {/* Contenu de la carte */}
              <div>
                {/* Icône avec cercle élégant */}
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.iconGradient} rounded-2xl mb-6 shadow-lg`}>
                  <service.icon size={28} className="text-white" strokeWidth={2.5} />
                </div>

                {/* Titre */}
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                {/* Prix */}
                <div className="mb-4">
                  <div className="text-xs uppercase tracking-widest text-rose-600 font-bold mb-1">
                    {service.priceLabel}
                  </div>
                  <div className="text-4xl font-serif font-bold text-gray-900">
                    {service.price}
                    {service.price !== 'Sur devis' && (
                      <span className="text-lg text-gray-500 font-light"> / mariage</span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-8 leading-relaxed font-light">
                  {service.description}
                </p>

                {/* Liste des fonctionnalités avec puces premium */}
                <ul className="space-y-4 mb-8">
                  {service.features.map((feature, idx) => (
                    <motion.li 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + idx * 0.05, duration: 0.3 }}
                      className="flex items-start gap-3 group cursor-default"
                    >
                      <div className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="text-gray-700 font-light group-hover:text-rose-600 transition-colors">
                        {feature}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Bouton CTA */}
              {service.featured ? (
                <a
                  href="#contact"
                  className="relative block w-full text-center px-8 py-4 bg-gradient-to-r from-rose-600 to-pink-600 text-white font-serif text-sm tracking-wider rounded-full shadow-lg hover:shadow-rose-300 transition-all duration-300 hover:scale-105 overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer opacity-0 group-hover:opacity-100" />
                  <span className="relative z-10 uppercase font-bold">Réserver cette formule</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  className="block w-full text-center px-8 py-3.5 bg-gray-900 text-white hover:bg-rose-600 transition-colors rounded-full text-xs uppercase tracking-widest font-bold"
                >
                  Demander un Devis
                </a>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Note de bas de page élégante */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16 text-sm text-gray-500 font-light"
        >
          <p>
            Tous nos tarifs sont personnalisables selon vos besoins.{' '}
            <a href="#contact" className="text-rose-600 hover:text-rose-700 font-medium underline underline-offset-4">
              Contactez-nous
            </a>
            {' '}pour un devis sur-mesure.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

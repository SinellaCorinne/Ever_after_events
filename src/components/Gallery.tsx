import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Eye, Sparkles } from 'lucide-react';

type Category = 'Tous' | 'Châteaux & Domaines' | 'Cérémonies' | 'Décoration & Fleurs' | 'Réceptions';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Tous');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      title: 'Emma & Thomas',
      location: 'Château de Chantilly',
      category: 'Châteaux & Domaines' as Category,
    },
    {
      url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
      title: 'Clara & Alexandre',
      location: 'Domaine de Santeny',
      category: 'Décoration & Fleurs' as Category,
    },
    {
      url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      title: 'Sophie & Pierre',
      location: 'Table d\'honneur',
      category: 'Décoration & Fleurs' as Category,
    },
    {
      url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
      title: 'Léa & Julien',
      location: 'Jardin de Versailles',
      category: 'Cérémonies' as Category,
    },
    {
      url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
      title: 'Marie & Antoine',
      location: 'Bouquet de mariée',
      category: 'Décoration & Fleurs' as Category,
    },
    {
      url: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=800&q=80',
      title: 'Charlotte & Louis',
      location: 'Château de Fontainebleau',
      category: 'Châteaux & Domaines' as Category,
    },
    {
      url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
      title: 'Camille & Hugo',
      location: 'Salle de réception',
      category: 'Réceptions' as Category,
    },
    {
      url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      title: 'Amélie & Nicolas',
      location: 'Dîner de gala',
      category: 'Réceptions' as Category,
    },
    {
      url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
      title: 'Laura & Maxime',
      location: 'Cérémonie sur la plage',
      category: 'Cérémonies' as Category,
    },
  ];

  const categories: Category[] = ['Tous', 'Châteaux & Domaines', 'Cérémonies', 'Décoration & Fleurs', 'Réceptions'];

  const filteredImages = selectedCategory === 'Tous' 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  const handlePrevious = () => {
    if (selectedImage === null) return;
    setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
  };

  const handleNext = () => {
    if (selectedImage === null) return;
    setSelectedImage(selectedImage === filteredImages.length - 1 ? 0 : selectedImage + 1);
  };

  return (
    <section id="gallery" className="relative py-32 bg-gradient-to-b from-white via-rose-50/20 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête éditoriale */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-full text-xs font-semibold tracking-[0.2em] text-rose-600 uppercase mb-6"
          >
            <Sparkles size={14} className="text-rose-500" />
            Galerie d'Inspiration
          </motion.span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 mb-6 leading-tight">
            Nos plus belles{' '}
            <span className="block mt-2 italic text-gradient-rose-vibrant">
              célébrations
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
            Découvrez les univers uniques créés sur-mesure pour nos mariés.
          </p>
        </motion.div>

        {/* Filtres Haute Couture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 rounded-full text-xs font-serif uppercase tracking-widest transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-gray-900 text-white shadow-lg shadow-gray-200'
                  : 'bg-white/80 border border-rose-100 text-gray-600 hover:border-rose-400'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Grille de photos */}
        <motion.div
          layout
          className="grid md:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.url}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-500 aspect-[4/5]"
                onClick={() => setSelectedImage(index)}
              >
                {/* Image */}
                <img
                  src={image.url}
                  alt={`${image.title} - ${image.location}`}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Overlay au survol */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {/* Icône Loupe */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                    <Eye size={20} className="text-white" />
                  </div>

                  {/* Informations */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-serif font-bold mb-1">
                      {image.title}
                    </h3>
                    <p className="text-sm text-white/90 font-light">
                      {image.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Message si aucun résultat */}
        {filteredImages.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-500 text-lg font-light">Aucune image dans cette catégorie</p>
          </motion.div>
        )}

        {/* Lightbox Premium avec Navigation */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              {/* Image principale */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", damping: 25 }}
                className="relative max-w-5xl max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredImages[selectedImage].url}
                  alt={`${filteredImages[selectedImage].title} - ${filteredImages[selectedImage].location}`}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                />
                
                {/* Informations */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 rounded-b-lg">
                  <h3 className="text-2xl font-serif font-bold text-white mb-1">
                    {filteredImages[selectedImage].title}
                  </h3>
                  <p className="text-white/90 mb-2">
                    {filteredImages[selectedImage].location}
                  </p>
                  <p className="text-sm text-white/70">
                    {selectedImage + 1} / {filteredImages.length}
                  </p>
                </div>
              </motion.div>

              {/* Bouton Fermer */}
              <motion.button
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 transition-colors flex items-center justify-center group"
                onClick={() => setSelectedImage(null)}
              >
                <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
              </motion.button>

              {/* Navigation Précédent */}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevious();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 transition-colors flex items-center justify-center"
              >
                <ChevronLeft size={24} />
              </motion.button>

              {/* Navigation Suivant */}
              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 transition-colors flex items-center justify-center"
              >
                <ChevronRight size={24} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

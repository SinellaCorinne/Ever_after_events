import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Palette, Music, Loader2, Wand2 } from 'lucide-react';
import { useState } from 'react';

interface ThemeResult {
  themeName: string;
  style: string;
  colorPalette: string[];
  ambiance: string;
  decorElements: string[];
  musicSuggestion: string;
  budgetRange: string;
  seasonRecommendation: string;
  icon: string;
}

export default function AIThemeGenerator() {
  const [story, setStory] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ThemeResult | null>(null);

  const analyzeStory = (text: string): ThemeResult => {
    const lowerText = text.toLowerCase();
    
    // Analyse des mots-clés pour déterminer le thème
    const keywords = {
      plage: ['plage', 'mer', 'océan', 'sable', 'côte', 'maritime', 'bord de mer'],
      nature: ['nature', 'forêt', 'montagne', 'jardin', 'parc', 'arbre', 'fleurs', 'campagne'],
      ville: ['ville', 'urbain', 'café', 'restaurant', 'métro', 'paris', 'lyon'],
      voyage: ['voyage', 'avion', 'train', 'découverte', 'étranger', 'vacances'],
      romantique: ['romantique', 'amour', 'coeur', 'passion', 'doux', 'tendre'],
      elegant: ['élégant', 'chic', 'luxe', 'classe', 'sophistiqué', 'raffiné'],
      boheme: ['bohème', 'libre', 'artiste', 'créatif', 'original', 'unique'],
      vintage: ['ancien', 'rétro', 'vintage', 'classique', 'nostalgie'],
    };

    // Comptage des occurrences
    const scores: Record<string, number> = {};
    Object.entries(keywords).forEach(([theme, words]) => {
      scores[theme] = words.filter(word => lowerText.includes(word)).length;
    });

    // Détermination du thème principal
    const maxScore = Math.max(...Object.values(scores));
    const dominantTheme = Object.keys(scores).find(k => scores[k] === maxScore) || 'romantique';

    // Génération des thèmes selon l'analyse
    const themes: Record<string, ThemeResult> = {
      plage: {
        themeName: 'Évasion Océanique',
        style: 'Mariage en bord de mer',
        colorPalette: ['#4A90E2', '#87CEEB', '#F0E68C', '#FFFFFF', '#D4AF37'],
        ambiance: 'Décontractée et rafraîchissante avec une touche maritime',
        decorElements: ['Coquillages et étoiles de mer', 'Voiles blancs légers', 'Lanternes suspendues', 'Centres de table avec sable et bougies'],
        musicSuggestion: 'Musique acoustique douce, guitare et steel drum',
        budgetRange: '12 000€ - 18 000€',
        seasonRecommendation: 'Juin à Septembre',
        icon: '🏖️',
      },
      nature: {
        themeName: 'Romance Champêtre',
        style: 'Mariage rustique en pleine nature',
        colorPalette: ['#8B7355', '#E8DCC4', '#9CAF88', '#FFFFFF', '#DAA520'],
        ambiance: 'Chaleureuse et authentique avec une touche bucolique',
        decorElements: ['Compositions florales sauvages', 'Bois flotté et jute', 'Guirlandes lumineuses', 'Tables en bois brut'],
        musicSuggestion: 'Folk acoustique, violon et accordéon',
        budgetRange: '10 000€ - 16 000€',
        seasonRecommendation: 'Mai à Octobre',
        icon: '🌾',
      },
      ville: {
        themeName: 'Élégance Urbaine',
        style: 'Mariage moderne et sophistiqué',
        colorPalette: ['#2C3E50', '#ECF0F1', '#E74C3C', '#BDC3C7', '#34495E'],
        ambiance: 'Chic et contemporaine avec des touches industrielles',
        decorElements: ['Éclairage architectural', 'Lignes épurées', 'Fleurs exotiques', 'Mobilier design'],
        musicSuggestion: 'Jazz moderne, DJ pour soirée dansante',
        budgetRange: '15 000€ - 25 000€',
        seasonRecommendation: 'Toute l\'année',
        icon: '🏙️',
      },
      voyage: {
        themeName: 'Aventure à Deux',
        style: 'Mariage inspiré des voyages',
        colorPalette: ['#D4A574', '#4A90A4', '#E8B4A8', '#FFFFFF', '#8B4513'],
        ambiance: 'Éclectique et cosmopolite avec des souvenirs de voyage',
        decorElements: ['Cartes vintage', 'Valises anciennes', 'Photos de destinations', 'Centres de table globe terrestre'],
        musicSuggestion: 'Playlist internationale, musiques du monde',
        budgetRange: '13 000€ - 20 000€',
        seasonRecommendation: 'Avril à Octobre',
        icon: '✈️',
      },
      romantique: {
        themeName: 'Conte de Fées Romantique',
        style: 'Mariage classique et enchanteur',
        colorPalette: ['#FFC0CB', '#FFFFFF', '#FFD700', '#E6E6FA', '#C71585'],
        ambiance: 'Féérique et intemporelle avec une atmosphère de rêve',
        decorElements: ['Roses et pivoines en abondance', 'Drapés de soie', 'Candélabres dorés', 'Arche florale majestueuse'],
        musicSuggestion: 'Musique classique, quatuor à cordes',
        budgetRange: '14 000€ - 22 000€',
        seasonRecommendation: 'Mai à Septembre',
        icon: '💕',
      },
      elegant: {
        themeName: 'Luxe & Raffinement',
        style: 'Mariage prestigieux et élégant',
        colorPalette: ['#1C1C1C', '#FFFFFF', '#D4AF37', '#C0C0C0', '#800020'],
        ambiance: 'Sophistiquée et glamour avec une touche de prestige',
        decorElements: ['Cristal et argenterie', 'Orchidées blanches', 'Nappes en satin', 'Éclairage tamisé'],
        musicSuggestion: 'Orchestre live, piano jazz',
        budgetRange: '20 000€ - 35 000€',
        seasonRecommendation: 'Toute l\'année',
        icon: '✨',
      },
      boheme: {
        themeName: 'Bohème Libre',
        style: 'Mariage artistique et décontracté',
        colorPalette: ['#D4A574', '#E8DCC4', '#8B7D6B', '#FFFFFF', '#BC8F8F'],
        ambiance: 'Créative et décontractée avec une âme bohème',
        decorElements: ['Macramé et tissus ethniques', 'Plumes et attrape-rêves', 'Fleurs séchées', 'Tapis orientaux'],
        musicSuggestion: 'Musique indie folk, guitare acoustique',
        budgetRange: '9 000€ - 15 000€',
        seasonRecommendation: 'Mai à Octobre',
        icon: '🌸',
      },
      vintage: {
        themeName: 'Nostalgie d\'Antan',
        style: 'Mariage rétro et nostalgique',
        colorPalette: ['#8B4513', '#F5E6D3', '#DC143C', '#FFFFFF', '#4B0082'],
        ambiance: 'Charmante et nostalgique avec des touches d\'époque',
        decorElements: ['Dentelle et porcelaine', 'Livres anciens', 'Machine à écrire déco', 'Cadres photo vintage'],
        musicSuggestion: 'Swing et jazz des années 30-50',
        budgetRange: '11 000€ - 17 000€',
        seasonRecommendation: 'Toute l\'année',
        icon: '📻',
      },
    };

    return themes[dominantTheme] || themes.romantique;
  };

  const handleGenerate = () => {
    if (!story.trim()) return;
    
    setLoading(true);
    setResult(null);

    // Simulation d'analyse IA (délai pour l'effet)
    setTimeout(() => {
      const generatedTheme = analyzeStory(story);
      setResult(generatedTheme);
      setLoading(false);
    }, 2500);
  };

  return (
    <section id="ai-theme" className="relative py-24 bg-gradient-to-br from-rose-50 via-white to-purple-50 overflow-hidden">
      {/* Halos lumineux animés */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-rose-300/40 to-pink-300/40 rounded-full blur-3xl opacity-40 animate-blob" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-purple-300/40 to-rose-300/40 rounded-full blur-3xl opacity-40 animate-blob animation-delay-2000" />
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-pink-300/30 to-purple-300/30 rounded-full blur-3xl opacity-30 animate-blob animation-delay-4000" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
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
            className="inline-flex items-center gap-2 px-6 py-2 bg-white border border-rose-200 rounded-full text-xs font-bold tracking-[0.2em] uppercase mb-6 shadow-sm"
          >
            <Sparkles size={14} className="text-rose-500" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600">
              ✨ Innovation Exclusivité Ever After
            </span>
          </motion.span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 mb-6 leading-tight">
            Créateur de Thème & Budget par{' '}
            <span className="block mt-2 italic text-gradient-rose-vibrant">
              Intelligence Artificielle
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
            Confiez-nous vos précieux souvenirs, notre IA conçoit le concept unique de votre grand jour.
          </p>
        </motion.div>

        {/* Grid 2 colonnes */}
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          {/* Colonne Gauche - Formulaire */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/90 backdrop-blur-xl border border-rose-100 rounded-3xl p-8 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Heart className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900">
                  Votre Histoire d'Amour
                </h3>
              </div>

              <p className="text-gray-600 mb-4 font-light">
                Parlez-nous de comment vous vous êtes rencontrés, de vos moments préférés ensemble, 
                des lieux qui comptent pour vous...
              </p>

              <textarea
                value={story}
                onChange={(e) => setStory(e.target.value)}
                placeholder="Exemple : Nous nous sommes rencontrés sur une plage en Bretagne pendant les vacances d'été. Le coucher de soleil sur l'océan, le bruit des vagues... C'était magique. Depuis, nous aimons voyager ensemble et découvrir de nouveaux horizons..."
                rows={8}
                className="w-full p-4 rounded-2xl bg-rose-50/30 border border-rose-200 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-100 focus:outline-none transition-all text-sm leading-relaxed resize-none"
              />

              <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                <Sparkles size={16} className="text-rose-500" />
                <span>Plus de détails = recommandations plus précises</span>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!story.trim() || loading}
              className={`w-full mt-6 py-4 rounded-full font-serif font-semibold tracking-wider text-white shadow-lg flex items-center justify-center gap-3 transition-all duration-300 ${
                story.trim() && !loading
                  ? 'bg-gradient-to-r from-rose-600 via-rose-500 to-purple-600 hover:shadow-rose-200 hover:scale-[1.02]'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Analyse IA en cours...
                </>
              ) : (
                <>
                  <Wand2 size={20} />
                  Générer Mon Thème Magique
                </>
              )}
            </button>
          </motion.div>

          {/* Colonne Droite - Résultat */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 border border-rose-200 shadow-2xl space-y-6"
                >
                  {/* Nom du thème */}
                  <div className="text-center">
                    <div className="text-6xl mb-4">{result.icon}</div>
                    <h3 className="text-3xl font-serif font-bold text-gray-900 mb-2">
                      {result.themeName}
                    </h3>
                    <p className="text-lg text-rose-600 font-semibold">
                      {result.style}
                    </p>
                  </div>

                  {/* Color Palette */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Palette size={20} className="text-purple-600" />
                      <h4 className="font-bold text-gray-900">Palette de Couleurs</h4>
                    </div>
                    <div className="flex gap-2">
                      {result.colorPalette.map((color, index) => (
                        <div
                          key={index}
                          className="flex-1 h-16 rounded-lg shadow-md border-2 border-white"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Ambiance */}
                  <div className="bg-white/60 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles size={20} className="text-purple-600" />
                      <h4 className="font-bold text-gray-900">Ambiance</h4>
                    </div>
                    <p className="text-gray-700">{result.ambiance}</p>
                  </div>

                  {/* Decor Elements */}
                  <div className="bg-white/60 rounded-xl p-4">
                    <h4 className="font-bold text-gray-900 mb-3">Éléments de Décoration</h4>
                    <ul className="space-y-2">
                      {result.decorElements.map((element, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <span className="text-purple-600">✓</span>
                          {element}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Music */}
                  <div className="bg-white/60 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Music size={20} className="text-purple-600" />
                      <h4 className="font-bold text-gray-900">Ambiance Musicale</h4>
                    </div>
                    <p className="text-gray-700">{result.musicSuggestion}</p>
                  </div>

                  {/* Budget & Season */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2 text-sm">Budget Estimé</h4>
                      <p className="text-purple-700 font-bold">{result.budgetRange}</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2 text-sm">Saison Idéale</h4>
                      <p className="text-purple-700 font-bold">{result.seasonRecommendation}</p>
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className="block w-full text-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    Demander un Devis pour ce Thème
                  </a>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 border-2 border-dashed border-purple-300 flex flex-col items-center justify-center min-h-[600px] text-center"
                >
                  <Wand2 size={64} className="text-purple-300 mb-4" />
                  <h3 className="text-2xl font-serif text-gray-600 mb-2">
                    En attente de votre histoire...
                  </h3>
                  <p className="text-gray-500">
                    Partagez votre récit pour découvrir votre thème de mariage idéal
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

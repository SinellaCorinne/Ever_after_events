import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Users, Sparkles, Check } from 'lucide-react';
import { useState } from 'react';

export default function BudgetCalculator() {
  const [guests, setGuests] = useState(50);
  const [style, setStyle] = useState<'champetre' | 'luxe' | 'plage'>('champetre');
  const [formula, setFormula] = useState<'essentielle' | 'prestige' | 'complete'>('prestige');
  const [showResult, setShowResult] = useState(false);

  const styles = [
    { id: 'champetre', name: 'Champêtre', icon: '🌾', multiplier: 1.0 },
    { id: 'luxe', name: 'Luxe', icon: '✨', multiplier: 1.5 },
    { id: 'plage', name: 'Plage', icon: '🏖️', multiplier: 1.2 },
  ];

  const formulas = [
    { id: 'essentielle', name: 'Essentielle', base: 2500 },
    { id: 'prestige', name: 'Prestige', base: 5500 },
    { id: 'complete', name: 'Complète', base: 8500 },
  ];

  const calculateBudget = () => {
    const formulaBase = formulas.find(f => f.id === formula)?.base || 0;
    const styleMultiplier = styles.find(s => s.id === style)?.multiplier || 1;
    const guestCost = guests * 85; // Coût moyen par invité
    
    const total = Math.round((formulaBase + guestCost) * styleMultiplier);
    return total;
  };

  const handleCalculate = () => {
    setShowResult(true);
  };

  const budget = calculateBudget();

  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-4">
            <Sparkles size={16} />
            Fonctionnalité Innovante
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
            Calculateur de <span className="text-purple-600">Budget</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estimez rapidement le budget de votre mariage selon vos préférences
          </p>
        </motion.div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl max-w-4xl mx-auto">
          <div className="space-y-8">
            {/* Number of Guests */}
            <div>
              <label className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4">
                <Users size={24} className="text-purple-600" />
                Nombre d'Invités : <span className="text-purple-600">{guests}</span>
              </label>
              <input
                type="range"
                min="20"
                max="300"
                step="10"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full h-3 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>20</span>
                <span>300</span>
              </div>
            </div>

            {/* Style Selection */}
            <div>
              <label className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4">
                <Sparkles size={24} className="text-purple-600" />
                Style de Mariage
              </label>
              <div className="grid grid-cols-3 gap-4">
                {styles.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id as any)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      style === s.id
                        ? 'border-purple-600 bg-purple-50 shadow-lg'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="text-4xl mb-2">{s.icon}</div>
                    <div className="font-semibold text-gray-900">{s.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Formula Selection */}
            <div>
              <label className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4">
                <Calculator size={24} className="text-purple-600" />
                Formule
              </label>
              <div className="grid grid-cols-3 gap-4">
                {formulas.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFormula(f.id as any)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formula === f.id
                        ? 'border-purple-600 bg-purple-50 shadow-lg'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="font-semibold text-gray-900 mb-1">{f.name}</div>
                    <div className="text-sm text-gray-600">Dès {f.base.toLocaleString()}€</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Calculate Button */}
            <button
              onClick={handleCalculate}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <Calculator size={24} />
              Calculer mon Budget
            </button>

            {/* Result */}
            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 text-center overflow-hidden"
                >
                  <div className="text-sm text-purple-700 font-semibold mb-2">
                    Budget Estimé
                  </div>
                  <div className="text-5xl md:text-6xl font-bold text-purple-900 mb-4">
                    {budget.toLocaleString()} €
                  </div>
                  <p className="text-gray-700 mb-6">
                    Pour {guests} invités - Style {styles.find(s => s.id === style)?.name} - Formule {formulas.find(f => f.id === formula)?.name}
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div className="bg-white/60 rounded-xl p-3">
                      <div className="flex items-center justify-center gap-2 text-purple-700">
                        <Check size={16} />
                        <span className="font-semibold">Lieu & Décoration</span>
                      </div>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <div className="flex items-center justify-center gap-2 text-purple-700">
                        <Check size={16} />
                        <span className="font-semibold">Repas & Boissons</span>
                      </div>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <div className="flex items-center justify-center gap-2 text-purple-700">
                        <Check size={16} />
                        <span className="font-semibold">Coordination</span>
                      </div>
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="inline-block mt-6 px-8 py-3 bg-purple-600 text-white rounded-full font-semibold hover:bg-purple-700 transition-colors"
                  >
                    Demander un Devis Détaillé
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

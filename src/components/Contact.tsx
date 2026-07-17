import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, Sparkles, Heart } from 'lucide-react';
import { useState, type FormEvent } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name1: '',
    name2: '',
    email: '',
    phone: '',
    date: '',
    guests: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="bg-gradient-to-br from-rose-50 via-white to-purple-50 py-24 relative overflow-hidden">
      {/* Halos lumineux animés en fond */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-rose-200 rounded-full blur-3xl opacity-30 animate-blob" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête éditoriale */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-block mb-6"
          >
            <span className="text-xs font-semibold tracking-[0.2em] text-rose-600 uppercase">
              COMMENCER L'AVENTURE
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
            Concrétisons votre{' '}
            <span className="italic font-serif text-rose-600">
              projet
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
            Prenez rendez-vous pour une première consultation offerte autour d'un café ou en visio.
          </motion.p>
        </motion.div>

        {/* Grid 2 Colonnes */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Colonne de Gauche : Coordonnées & Réassurance */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-rose-100 shadow-xl space-y-8"
          >
            <div>
              <h3 className="text-2xl font-serif fc % git remote add origin https://github.com/SinellaCorinne/Ever_after_events.git
error: remote origin already exists.
macbook@MacBook-Pro-de-macbook public % git remote remove -v
error: unknown switch `v'
usage: git remote remove <name>

macbook@MacBook-Pro-de-macbook public % git remote remove   
usage: git remote remove <name>

macbook@MacBook-Pro-de-macbook public % ont-bold text-gray-900 mb-6">
                L'Agence Ever After Events
              </h3>

              {/* Informations de Contact Chics */}
              <div className="space-y-5">
                {/* Téléphone */}
                <a
                  href="tel:+33142685500"
                  className="flex items-center gap-4 group hover:translate-x-1 transition-transform duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center group-hover:bg-rose-600 group-hover:text-white transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Téléphone</p>
                    <p className="text-gray-900 font-semibold">+33 1 42 68 55 00</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:contact@everafter-events.fr"
                  className="flex items-center gap-4 group hover:translate-x-1 transition-transform duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center group-hover:bg-rose-600 group-hover:text-white transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Email</p>
                    <p className="text-gray-900 font-semibold">contact@everafter-events.fr</p>
                  </div>
                </a>

                {/* Adresse */}
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Adresse</p>
                    <p className="text-gray-900 font-semibold">12 Place Vendôme, 75001 Paris</p>
                  </div>
                </div>

                {/* Horaires */}
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Horaires</p>
                    <p className="text-gray-900 font-semibold">Du Lundi au Samedi • 9h - 19h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Encadré "Engagement Sérénité" */}
            <div className="bg-rose-50/60 p-5 rounded-2xl border border-rose-100/80">
              <div className="flex items-start gap-3 mb-3">
                <Sparkles className="text-rose-600 flex-shrink-0 mt-0.5" size={20} />
                <h4 className="font-serif font-bold text-gray-900 text-lg">
                  Engagement Sérénité
                </h4>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed italic">
                "Première consultation de 45 min sans engagement. Nous étudions la faisabilité de votre projet et votre budget."
              </p>
            </div>
          </motion.div>

          {/* Colonne de Droite : Le Formulaire Interactif */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-8 border border-rose-100 shadow-2xl space-y-6"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Prénoms des Mariés */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Prénom Marié(e) 1 *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name1}
                    onChange={(e) => setFormData({ ...formData, name1: e.target.value })}
                    className="w-full bg-rose-50/20 border border-rose-100 rounded-xl p-3.5 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-50 focus:outline-none transition-all text-sm"
                    placeholder="Sophie"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Prénom Marié(e) 2 *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name2}
                    onChange={(e) => setFormData({ ...formData, name2: e.target.value })}
                    className="w-full bg-rose-50/20 border border-rose-100 rounded-xl p-3.5 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-50 focus:outline-none transition-all text-sm"
                    placeholder="Thomas"
                  />
                </div>
              </div>

              {/* Email & Téléphone */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-rose-50/20 border border-rose-100 rounded-xl p-3.5 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-50 focus:outline-none transition-all text-sm"
                    placeholder="votre@email.fr"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-rose-50/20 border border-rose-100 rounded-xl p-3.5 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-50 focus:outline-none transition-all text-sm"
                    placeholder="06 12 34 56 78"
                  />
                </div>
              </div>

              {/* Date estimée & Nombre d'invités */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Date Estimée
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-rose-50/20 border border-rose-100 rounded-xl p-3.5 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-50 focus:outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre d'Invités
                  </label>
                  <input
                    type="number"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full bg-rose-50/20 border border-rose-100 rounded-xl p-3.5 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-50 focus:outline-none transition-all text-sm"
                    placeholder="Ex: 80"
                  />
                </div>
              </div>

              {/* Budget estimé */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Budget Estimé
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full bg-rose-50/20 border border-rose-100 rounded-xl p-3.5 text-gray-900 focus:bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-50 focus:outline-none transition-all text-sm"
                >
                  <option value="">Sélectionnez une fourchette</option>
                  <option value="moins-15k">Moins de 15 000€</option>
                  <option value="15k-30k">15 000€ - 30 000€</option>
                  <option value="30k-50k">30 000€ - 50 000€</option>
                  <option value="50k-plus">50 000€+</option>
                </select>
              </div>

              {/* Message / Détails */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Parlez-nous de vos envies
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full bg-rose-50/20 border border-rose-100 rounded-xl p-3.5 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-50 focus:outline-none transition-all text-sm resize-none"
                  placeholder="Dites-nous en plus sur vos envies : style, ambiance, lieu rêvé, inspiration..."
                />
              </div>

              {/* Message de confirmation */}
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 text-green-800 px-5 py-4 rounded-xl text-center font-semibold flex items-center justify-center gap-2"
                >
                  <Heart size={18} className="text-green-600 fill-green-600" />
                  <span>Demande envoyée ! Nous vous recontacterons sous 24h.</span>
                </motion.div>
              )}

              {/* Bouton de Soumission Premium */}
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-purple-600 text-white font-serif font-semibold tracking-wider shadow-lg hover:shadow-rose-200 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Envoyer ma demande 
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

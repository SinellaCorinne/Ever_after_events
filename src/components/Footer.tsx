import { Heart, Mail, Phone, MapPin, ArrowUp, Download, CheckCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleGuideSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gray-950">
      {/* Bannière Guide de Mariage - Intégrée en haut du footer */}
      <div className="bg-gradient-to-r from-rose-600 via-rose-500 to-purple-600 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-white">
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-2">
                Téléchargez notre Guide de Mariage 2026
              </h3>
              <p className="text-white/90 text-sm md:text-base">
                Les 10 secrets pour planifier un mariage d'exception sans stress.
              </p>
            </div>
            <div className="w-full md:w-auto md:min-w-[400px]">
              {submitted ? (
                <div className="flex items-center justify-center gap-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 px-4 md:px-6 py-3 md:py-4 text-sm md:text-base">
                  <CheckCircle size={18} className="flex-shrink-0" />
                  <span className="font-semibold">Guide envoyé !</span>
                </div>
              ) : (
                <form onSubmit={handleGuideSubmit} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Votre email"
                    className="flex-1 bg-white/20 backdrop-blur-md rounded-full border border-white/30 px-4 md:px-6 py-3 text-white placeholder-white/70 focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all text-sm md:text-base"
                  />
                  <button
                    type="submit"
                    className="bg-white text-rose-600 px-4 md:px-6 py-3 rounded-full font-semibold hover:bg-rose-50 transition-all flex items-center justify-center gap-2 whitespace-nowrap text-sm md:text-base"
                  >
                    <Download size={16} className="md:w-[18px] md:h-[18px]" />
                    <span className="hidden sm:inline">Obtenir le guide</span>
                    <span className="sm:hidden">Télécharger</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Principal (Luxe Anthracite) */}
      <div className="bg-gray-950 text-gray-300 pt-16 pb-12 border-t border-rose-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Grid 4 Colonnes */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
            {/* Colonne 1 - La Marque */}
            <div className="lg:col-span-1">
              <h3 className="text-2xl md:text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-400 mb-4">
                Ever After Events
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                L'excellence au service de votre plus belle histoire d'amour. Organisation sur-mesure & scénographie d'exception.
              </p>
              
              {/* Réseaux Sociaux Luxe */}
              <div className="flex gap-3">
                <a 
                  href="#" 
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-rose-300 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all duration-300 flex items-center justify-center"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-rose-300 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all duration-300 flex items-center justify-center"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  aria-label="Pinterest"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-rose-300 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all duration-300 flex items-center justify-center"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Colonne 2 - Navigation */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                Navigation
              </h4>
              <ul className="space-y-3">
                <li>
                  <a href="#about" className="text-gray-400 hover:text-rose-400 transition-colors text-sm">
                    À Propos
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-gray-400 hover:text-rose-400 transition-colors text-sm">
                    Services & Formules
                  </a>
                </li>
                <li>
                  <a href="#ai-theme" className="text-gray-400 hover:text-rose-400 transition-colors text-sm">
                    Générateur IA
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="text-gray-400 hover:text-rose-400 transition-colors text-sm">
                    Galerie
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="text-gray-400 hover:text-rose-400 transition-colors text-sm">
                    Avis Clients
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-gray-400 hover:text-rose-400 transition-colors text-sm">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Colonne 3 - Nos Engagements */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                Nos Engagements
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-gray-400 text-sm">
                  <span className="text-rose-400 mt-0.5">✓</span>
                  <span>100% Sur-Mesure</span>
                </li>
                <li className="flex items-start gap-2 text-gray-400 text-sm">
                  <span className="text-rose-400 mt-0.5">✓</span>
                  <span>Prestataires Triés sur le Volet</span>
                </li>
                <li className="flex items-start gap-2 text-gray-400 text-sm">
                  <span className="text-rose-400 mt-0.5">✓</span>
                  <span>Sérénité Garantie</span>
                </li>
                <li className="flex items-start gap-2 text-gray-400 text-sm">
                  <span className="text-rose-400 mt-0.5">✓</span>
                  <span>Accompagnement Dédié</span>
                </li>
                <li className="flex items-start gap-2 text-gray-400 text-sm">
                  <span className="text-rose-400 mt-0.5">✓</span>
                  <span>Confidentialité Absolue</span>
                </li>
              </ul>
            </div>

            {/* Colonne 4 - Contact Maison */}
            <div>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                Contact Maison
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="text-rose-400 mt-1 flex-shrink-0" />
                  <div className="text-gray-400 text-sm">
                    <div className="font-medium text-gray-300">Adresse</div>
                    12 Place Vendôme<br />
                    75001 Paris
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={16} className="text-rose-400 mt-1 flex-shrink-0" />
                  <div className="text-gray-400 text-sm">
                    <div className="font-medium text-gray-300">Téléphone</div>
                    <a href="tel:+33142685500" className="hover:text-rose-400 transition-colors">
                      +33 1 42 68 55 00
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={16} className="text-rose-400 mt-1 flex-shrink-0" />
                  <div className="text-gray-400 text-sm">
                    <div className="font-medium text-gray-300">Email</div>
                    <a href="mailto:contact@everafter-events.fr" className="hover:text-rose-400 transition-colors">
                      contact@everafter-events.fr
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar - Mentions & Back-to-Top */}
          <div className="border-t border-white/10 pt-8 mt-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
              <div className="flex flex-col md:flex-row items-center gap-4">
                <p>© 2026 Ever After Events. Tous droits réservés.</p>
                <span className="hidden md:inline">•</span>
                <div className="flex items-center gap-2">
                  <span>Fait avec</span>
                  <Heart size={14} className="text-rose-500 fill-rose-500 inline" />
                  <span>pour célébrer l'amour</span>
                </div>
              </div>
              
              {/* Bouton Retour en Haut */}
              <button
                onClick={scrollToTop}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-rose-400 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all duration-300 flex items-center justify-center group"
                aria-label="Retour en haut"
              >
                <ArrowUp size={18} className="group-hover:transform group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

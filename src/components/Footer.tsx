import { Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0A1F44] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#147AFF] to-[#7A2CF0] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="text-white font-bold text-lg">HAMZI GROUPE</span>
            </div>
            <p className="text-white/70 text-sm">
              {t(
                "L'innovation au service de la performance",
                'Innovation for performance'
              )}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">{t('Nos Pôles', 'Our Divisions')}</h3>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><a href="#lab" className="hover:text-[#147AFF] transition-colors">HAMZI LAB</a></li>
              <li><a href="#academy" className="hover:text-[#147AFF] transition-colors">HAMZI ACADEMY</a></li>
              <li><a href="#consulting" className="hover:text-[#147AFF] transition-colors">HAMZI CONSULTING</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">{t('Liens Rapides', 'Quick Links')}</h3>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><a href="#about" className="hover:text-[#147AFF] transition-colors">{t('À propos', 'About')}</a></li>
              <li><a href="#projects" className="hover:text-[#147AFF] transition-colors">{t('Réalisations', 'Projects')}</a></li>
              <li><a href="#blog" className="hover:text-[#147AFF] transition-colors">{t('Actualités', 'News')}</a></li>
              <li><a href="#contact" className="hover:text-[#147AFF] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-white/70 text-sm">
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Douala, Cameroun</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+237" className="hover:text-[#147AFF] transition-colors">+237 XXX XXX XXX</a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:contact@hamzi.com" className="hover:text-[#147AFF] transition-colors">contact@hamzi.com</a>
              </li>
              <li className="flex items-center space-x-2">
                <Linkedin className="w-4 h-4" />
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#147AFF] transition-colors">LinkedIn</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-white/60 text-sm">
          <p>&copy; {new Date().getFullYear()} HAMZI GROUPE SARL. {t('Tous droits réservés.', 'All rights reserved.')}</p>
        </div>
      </div>
    </footer>
  );
}

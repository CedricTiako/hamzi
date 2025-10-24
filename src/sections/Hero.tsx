import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1F44] via-[#0D2855] to-[#0A1F44]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#147AFF]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7A2CF0]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-8">
          <Sparkles className="w-4 h-4 text-[#147AFF]" />
          <span className="text-white/90 text-sm font-medium">
            {t('Écosystème digital africain', 'African digital ecosystem')}
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          {t("L'innovation au service", 'Innovation for')}
          <br />
          <span className="bg-gradient-to-r from-[#147AFF] to-[#7A2CF0] bg-clip-text text-transparent">
            {t('de la performance', 'performance')}
          </span>
        </h1>

        <p className="text-xl text-white/70 mb-12 max-w-3xl mx-auto">
          {t(
            "HAMZI GROUPE accompagne la transformation digitale en Afrique à travers l'innovation technologique, la formation d'excellence et le conseil stratégique.",
            'HAMZI GROUPE supports digital transformation in Africa through technological innovation, excellence in training, and strategic consulting.'
          )}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#about"
            className="group inline-flex items-center space-x-2 bg-gradient-to-r from-[#147AFF] to-[#7A2CF0] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#147AFF]/50 transition-all duration-300"
          >
            <span>{t('Découvrir nos pôles', 'Discover our divisions')}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300"
          >
            <span>{t('Nous contacter', 'Contact us')}</span>
          </a>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">50+</div>
            <div className="text-white/60 text-sm">{t('Projets réalisés', 'Completed projects')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">200+</div>
            <div className="text-white/60 text-sm">{t('Apprenants formés', 'Students trained')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">30+</div>
            <div className="text-white/60 text-sm">{t('Clients satisfaits', 'Satisfied clients')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">4+</div>
            <div className="text-white/60 text-sm">{t("Années d'expérience", 'Years of experience')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

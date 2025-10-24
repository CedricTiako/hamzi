import { Code, Palette, Smartphone, Brain, Zap, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Lab() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Palette,
      title: t('Design UI/UX', 'UI/UX Design'),
      description: t(
        'Création d\'interfaces intuitives et esthétiques pour une expérience utilisateur optimale.',
        'Creating intuitive and aesthetic interfaces for optimal user experience.'
      ),
    },
    {
      icon: Code,
      title: t('Développement Web', 'Web Development'),
      description: t(
        'Sites web et applications web modernes, performants et évolutifs.',
        'Modern, high-performing, and scalable websites and web applications.'
      ),
    },
    {
      icon: Smartphone,
      title: t('Applications Mobile', 'Mobile Applications'),
      description: t(
        'Applications iOS et Android natives ou cross-platform pour tous vos besoins.',
        'Native or cross-platform iOS and Android applications for all your needs.'
      ),
    },
    {
      icon: Brain,
      title: t('Intelligence Artificielle', 'Artificial Intelligence'),
      description: t(
        'Solutions d\'IA pour automatiser, optimiser et innover dans vos processus.',
        'AI solutions to automate, optimize, and innovate in your processes.'
      ),
    },
    {
      icon: Zap,
      title: t('Automatisation', 'Automation'),
      description: t(
        'Automatisation des tâches répétitives pour gagner en productivité.',
        'Automating repetitive tasks to gain productivity.'
      ),
    },
  ];

  return (
    <section id="lab" className="py-20 bg-[#0A1F44] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-6">
            <Code className="w-4 h-4 text-[#147AFF]" />
            <span className="text-white/90 text-sm font-medium">Innovation & Développement</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">HAMZI LAB</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            {t(
              'Notre laboratoire d\'innovation technologique transforme vos idées en solutions digitales performantes.',
              'Our technology innovation lab transforms your ideas into high-performing digital solutions.'
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#147AFF] to-[#7A2CF0] rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-white/70">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#projects"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#147AFF] to-[#7A2CF0] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#147AFF]/50 transition-all duration-300"
          >
            <span>{t('Voir nos réalisations', 'See our projects')}</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

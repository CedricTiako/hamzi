import { Briefcase, Target, LineChart, Megaphone, Users, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Consulting() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Target,
      title: t('Audit Digital', 'Digital Audit'),
      description: t(
        'Analyse complète de votre présence digitale et identification des opportunités d\'amélioration.',
        'Complete analysis of your digital presence and identification of improvement opportunities.'
      ),
    },
    {
      icon: LineChart,
      title: t('Stratégie Digitale', 'Digital Strategy'),
      description: t(
        'Élaboration d\'une feuille de route digitale alignée avec vos objectifs business.',
        'Development of a digital roadmap aligned with your business objectives.'
      ),
    },
    {
      icon: Megaphone,
      title: t('Communication Digitale', 'Digital Communication'),
      description: t(
        'Gestion de votre communication en ligne et développement de votre notoriété.',
        'Management of your online communication and development of your brand awareness.'
      ),
    },
    {
      icon: Users,
      title: t('Transformation Digitale', 'Digital Transformation'),
      description: t(
        'Accompagnement dans la digitalisation de vos processus et la conduite du changement.',
        'Support in digitizing your processes and change management.'
      ),
    },
  ];

  const process = [
    {
      step: '01',
      title: t('Analyse', 'Analysis'),
      description: t('Diagnostic de votre situation actuelle', 'Diagnosis of your current situation'),
    },
    {
      step: '02',
      title: t('Stratégie', 'Strategy'),
      description: t('Élaboration d\'un plan d\'action sur mesure', 'Development of a custom action plan'),
    },
    {
      step: '03',
      title: t('Mise en œuvre', 'Implementation'),
      description: t('Exécution avec suivi régulier', 'Execution with regular monitoring'),
    },
    {
      step: '04',
      title: t('Optimisation', 'Optimization'),
      description: t('Amélioration continue des résultats', 'Continuous improvement of results'),
    },
  ];

  return (
    <section id="consulting" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#147AFF]/10 backdrop-blur-sm border border-[#147AFF]/20 rounded-full px-4 py-2 mb-6">
            <Briefcase className="w-4 h-4 text-[#147AFF]" />
            <span className="text-[#147AFF] text-sm font-medium">Conseil & Stratégie</span>
          </div>
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-4">HAMZI CONSULTING</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t(
              'Nous accompagnons votre organisation dans sa transformation digitale avec des stratégies sur mesure et des résultats mesurables.',
              'We support your organization in its digital transformation with custom strategies and measurable results.'
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 hover:shadow-xl transition-all duration-300 border border-gray-200 group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#147AFF] to-[#7A2CF0] rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-[#0A1F44] mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 mb-16 border border-gray-200">
          <h3 className="text-2xl font-bold text-[#0A1F44] mb-8 text-center">
            {t('Notre Méthodologie', 'Our Methodology')}
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {process.map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-gradient-to-br from-[#147AFF] to-[#7A2CF0] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{item.step}</span>
                </div>
                <h4 className="font-semibold text-[#0A1F44] mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.description}</p>
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[#147AFF] to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#0A1F44] to-[#0D2855] rounded-2xl p-8 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                {t('Prêt à transformer votre organisation ?', 'Ready to transform your organization?')}
              </h3>
              <p className="text-white/80 mb-6">
                {t(
                  'Demandez un audit gratuit et découvrez comment nous pouvons vous aider à atteindre vos objectifs digitaux.',
                  'Request a free audit and discover how we can help you achieve your digital goals.'
                )}
              </p>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-[#147AFF]" />
                  <span>{t('Audit digital gratuit', 'Free digital audit')}</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-[#147AFF]" />
                  <span>{t('Stratégie personnalisée', 'Personalized strategy')}</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-[#147AFF]" />
                  <span>{t('Accompagnement dédié', 'Dedicated support')}</span>
                </li>
              </ul>
            </div>
            <div className="text-center md:text-right">
              <a
                href="#contact"
                className="inline-flex items-center space-x-2 bg-white text-[#0A1F44] px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
              >
                <span>{t('Demander un devis', 'Request a quote')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

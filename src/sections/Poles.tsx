import { Code, GraduationCap, Briefcase, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Poles() {
  const { t } = useLanguage();

  const poles = [
    {
      id: 'lab',
      icon: Code,
      name: 'HAMZI LAB',
      tagline: t('Innovation & Développement', 'Innovation & Development'),
      description: t(
        'Notre pôle d\'innovation technologique crée des solutions web, mobile et IA sur mesure pour transformer vos idées en produits digitaux performants.',
        'Our technology innovation division creates custom web, mobile, and AI solutions to transform your ideas into high-performing digital products.'
      ),
      services: [
        t('Design UI/UX', 'UI/UX Design'),
        t('Développement Web', 'Web Development'),
        t('Applications Mobile', 'Mobile Applications'),
        t('Intelligence Artificielle', 'Artificial Intelligence'),
        t('Automatisation', 'Automation'),
      ],
      color: 'from-[#147AFF] to-[#0D6EFD]',
    },
    {
      id: 'academy',
      icon: GraduationCap,
      name: 'HAMZI ACADEMY',
      tagline: t('Formation & Accompagnement', 'Training & Support'),
      description: t(
        'Notre académie forme la prochaine génération de talents digitaux africains avec des programmes pratiques et des mentors expérimentés.',
        'Our academy trains the next generation of African digital talent with practical programs and experienced mentors.'
      ),
      services: [
        t('Design graphique', 'Graphic Design'),
        t('Développement web', 'Web Development'),
        t('Marketing digital', 'Digital Marketing'),
        t('Montage vidéo', 'Video Editing'),
        t('Gestion de projet', 'Project Management'),
      ],
      color: 'from-[#7A2CF0] to-[#6A1BF0]',
    },
    {
      id: 'consulting',
      icon: Briefcase,
      name: 'HAMZI CONSULTING',
      tagline: t('Conseil & Stratégie', 'Consulting & Strategy'),
      description: t(
        'Nous accompagnons les organisations dans leur transformation digitale avec des stratégies sur mesure et un accompagnement de bout en bout.',
        'We support organizations in their digital transformation with custom strategies and end-to-end support.'
      ),
      services: [
        t('Audit digital', 'Digital Audit'),
        t('Stratégie digitale', 'Digital Strategy'),
        t('Communication', 'Communication'),
        t('Transformation digitale', 'Digital Transformation'),
        t('Accompagnement', 'Support'),
      ],
      color: 'from-[#147AFF] to-[#7A2CF0]',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-4">
            {t('Nos Trois Pôles d\'Excellence', 'Our Three Centers of Excellence')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t(
              'Un écosystème complet pour accompagner votre réussite digitale.',
              'A complete ecosystem to support your digital success.'
            )}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {poles.map((pole) => (
            <div
              key={pole.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <div className={`bg-gradient-to-br ${pole.color} p-8 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative">
                  <pole.icon className="w-12 h-12 mb-4" />
                  <h3 className="text-2xl font-bold mb-2">{pole.name}</h3>
                  <p className="text-white/90 text-sm">{pole.tagline}</p>
                </div>
              </div>

              <div className="p-8">
                <p className="text-gray-700 mb-6">{pole.description}</p>

                <div className="space-y-2 mb-6">
                  {pole.services.map((service, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#147AFF] rounded-full"></div>
                      <span className="text-gray-600 text-sm">{service}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={`#${pole.id}`}
                  className="inline-flex items-center space-x-2 text-[#147AFF] font-semibold group-hover:translate-x-1 transition-transform"
                >
                  <span>{t('En savoir plus', 'Learn more')}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Target, Eye, Heart, Globe2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const values = [
    {
      icon: Target,
      title: t('Innovation', 'Innovation'),
      description: t(
        'Nous repoussons constamment les limites du possible pour créer des solutions qui transforment.',
        'We constantly push the boundaries of what\'s possible to create transformative solutions.'
      ),
    },
    {
      icon: Eye,
      title: t('Excellence', 'Excellence'),
      description: t(
        'Nous visons l\'excellence dans chaque projet, formation et conseil que nous délivrons.',
        'We aim for excellence in every project, training, and consulting service we deliver.'
      ),
    },
    {
      icon: Heart,
      title: t('Impact', 'Impact'),
      description: t(
        'Nous créons un impact positif durable en Afrique par le digital et l\'éducation.',
        'We create lasting positive impact in Africa through digital and education.'
      ),
    },
    {
      icon: Globe2,
      title: t('Panafricanisme', 'Pan-Africanism'),
      description: t(
        'Notre vision s\'étend à travers tout le continent africain et au-delà.',
        'Our vision extends across the African continent and beyond.'
      ),
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-4">
            {t('À propos de HAMZI GROUPE', 'About HAMZI GROUPE')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t(
              'Un écosystème africain dédié à la transformation digitale, à la créativité et à la formation.',
              'An African ecosystem dedicated to digital transformation, creativity, and training.'
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-4">
              {t('Notre Histoire', 'Our Story')}
            </h3>
            <div className="space-y-4 text-gray-700">
              <p>
                {t(
                  'Fondé en 2021 sous le nom GraphiComm, HAMZI GROUPE SARL est né de la vision de deux entrepreneurs passionnés : Zita et Brayan. Notre ambition était claire dès le départ : devenir un acteur majeur de la transformation digitale en Afrique.',
                  'Founded in 2021 as GraphiComm, HAMZI GROUPE SARL was born from the vision of two passionate entrepreneurs: Zita and Brayan. Our ambition was clear from the start: to become a major player in digital transformation in Africa.'
                )}
              </p>
              <p>
                {t(
                  'En 2025, après plusieurs années d\'expérience et de croissance, nous nous sommes officiellement constitués en HAMZI GROUPE, structurant notre offre autour de trois pôles complémentaires pour mieux servir nos clients et notre communauté.',
                  'In 2025, after several years of experience and growth, we officially established ourselves as HAMZI GROUPE, structuring our offering around three complementary divisions to better serve our clients and community.'
                )}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-4">
              {t('Notre Vision', 'Our Vision')}
            </h3>
            <div className="space-y-4 text-gray-700">
              <p>
                {t(
                  'Devenir le leader panafricain de la transformation digitale en combinant innovation technologique, formation d\'excellence et conseil stratégique.',
                  'To become the pan-African leader in digital transformation by combining technological innovation, excellence in training, and strategic consulting.'
                )}
              </p>
              <p>
                {t(
                  'Avec une présence au Cameroun et au Canada, nous aspirons à créer des ponts entre l\'Afrique et le monde, en valorisant les talents africains et en accompagnant les organisations vers la réussite digitale.',
                  'With a presence in Cameroon and Canada, we aspire to create bridges between Africa and the world, showcasing African talent and supporting organizations toward digital success.'
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-[#0A1F44] mb-8 text-center">
            {t('Nos Valeurs', 'Our Values')}
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200 hover:border-[#147AFF] transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#147AFF] to-[#7A2CF0] rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-[#0A1F44] mb-2">{value.title}</h4>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#0A1F44] to-[#0D2855] rounded-2xl p-8 text-white text-center">
          <blockquote className="text-2xl font-light italic mb-4">
            "{t(
              'La logique vous mènera d\'un point A à un point B. L\'imagination vous mènera partout.',
              'Logic will get you from A to B. Imagination will take you everywhere.'
            )}"
          </blockquote>
          <cite className="text-[#147AFF] font-semibold">— Albert Einstein</cite>
        </div>
      </div>
    </section>
  );
}

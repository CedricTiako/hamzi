import { useState, useEffect } from 'react';
import { GraduationCap, Clock, Users, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';

interface Formation {
  id: string;
  title_fr: string;
  title_en: string;
  description_fr: string;
  description_en: string;
  duration: string;
  price: number;
  category: string;
  image_url: string;
}

export default function Academy() {
  const { t, language } = useLanguage();
  const [formations, setFormations] = useState<Formation[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    loadFormations();
  }, []);

  async function loadFormations() {
    const { data } = await supabase
      .from('formations')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (data) {
      setFormations(data);
    }
  }

  const categories = ['all', ...Array.from(new Set(formations.map(f => f.category)))];

  const filteredFormations = selectedCategory === 'all'
    ? formations
    : formations.filter(f => f.category === selectedCategory);

  const testimonials = [
    {
      name: 'Marie K.',
      role: t('Développeuse Web', 'Web Developer'),
      text: t(
        'HAMZI ACADEMY m\'a permis de développer des compétences concrètes et de décrocher mon premier emploi en tant que développeuse.',
        'HAMZI ACADEMY helped me develop concrete skills and land my first job as a developer.'
      ),
    },
    {
      name: 'Jean-Paul M.',
      role: t('Designer UI/UX', 'UI/UX Designer'),
      text: t(
        'Les formateurs sont excellents et les projets pratiques m\'ont vraiment préparé au monde professionnel.',
        'The instructors are excellent and the practical projects really prepared me for the professional world.'
      ),
    },
  ];

  return (
    <section id="academy" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#7A2CF0]/10 backdrop-blur-sm border border-[#7A2CF0]/20 rounded-full px-4 py-2 mb-6">
            <GraduationCap className="w-4 h-4 text-[#7A2CF0]" />
            <span className="text-[#7A2CF0] text-sm font-medium">Formation & Accompagnement</span>
          </div>
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-4">HAMZI ACADEMY</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t(
              'Formez-vous aux métiers du digital avec des experts et décrochez les compétences qui font la différence.',
              'Train in digital professions with experts and acquire the skills that make the difference.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#7A2CF0] to-[#6A1BF0] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat === 'all' ? t('Toutes', 'All') : cat}
            </button>
          ))}
        </div>

        {filteredFormations.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredFormations.map((formation) => (
              <div
                key={formation.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200"
              >
                <div className="h-48 bg-gradient-to-br from-[#7A2CF0] to-[#6A1BF0] flex items-center justify-center">
                  <GraduationCap className="w-16 h-16 text-white" />
                </div>
                <div className="p-6">
                  <div className="inline-block bg-[#7A2CF0]/10 text-[#7A2CF0] px-3 py-1 rounded-full text-xs font-semibold mb-3">
                    {formation.category}
                  </div>
                  <h3 className="text-xl font-bold text-[#0A1F44] mb-2">
                    {language === 'fr' ? formation.title_fr : formation.title_en}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {language === 'fr' ? formation.description_fr : formation.description_en}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{formation.duration}</span>
                    </div>
                    <div className="text-[#7A2CF0] font-bold">
                      {formation.price > 0 ? `${formation.price.toLocaleString()} FCFA` : t('Gratuit', 'Free')}
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="block w-full text-center bg-gradient-to-r from-[#7A2CF0] to-[#6A1BF0] text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    {t('S\'inscrire', 'Enroll')}
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 mb-16">
            <p className="text-gray-500">
              {t('Aucune formation disponible pour le moment.', 'No training available at the moment.')}
            </p>
          </div>
        )}

        <div className="bg-gradient-to-br from-[#7A2CF0]/10 to-[#6A1BF0]/10 rounded-2xl p-8 mb-16">
          <h3 className="text-2xl font-bold text-[#0A1F44] mb-8 text-center">
            {t('Pourquoi choisir HAMZI ACADEMY ?', 'Why choose HAMZI ACADEMY?')}
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#7A2CF0] rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-[#0A1F44] mb-2">
                {t('Formations pratiques', 'Practical training')}
              </h4>
              <p className="text-gray-600 text-sm">
                {t('Des projets réels pour apprendre par la pratique', 'Real projects to learn by doing')}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#7A2CF0] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-[#0A1F44] mb-2">
                {t('Mentors expérimentés', 'Experienced mentors')}
              </h4>
              <p className="text-gray-600 text-sm">
                {t('Apprenez auprès de professionnels actifs', 'Learn from active professionals')}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#7A2CF0] rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-[#0A1F44] mb-2">
                {t('Certification', 'Certification')}
              </h4>
              <p className="text-gray-600 text-sm">
                {t('Certificat reconnu à la fin de votre formation', 'Recognized certificate upon completion')}
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-[#0A1F44] mb-8 text-center">
            {t('Témoignages d\'apprenants', 'Student testimonials')}
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
              >
                <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-[#0A1F44]">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

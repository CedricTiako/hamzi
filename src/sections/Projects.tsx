import { useState, useEffect } from 'react';
import { ExternalLink, Code, Smartphone, Palette, Brain } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';

interface Project {
  id: string;
  title: string;
  description_fr: string;
  description_en: string;
  category: string;
  image_url: string;
  client: string;
  year: number;
  technologies: string[];
  is_featured: boolean;
}

export default function Projects() {
  const { t, language } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    const { data } = await supabase
      .from('projects')
      .select('*')
      .order('year', { ascending: false })
      .limit(12);

    if (data) {
      setProjects(data);
    }
  }

  const categoryIcons: Record<string, any> = {
    Web: Code,
    Mobile: Smartphone,
    Design: Palette,
    IA: Brain,
  };

  const categories = ['all', ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const featuredProjects = projects.filter(p => p.is_featured).slice(0, 3);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-4">
            {t('Nos Réalisations', 'Our Projects')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t(
              'Découvrez quelques-uns des projets que nous avons réalisés pour nos clients.',
              'Discover some of the projects we have completed for our clients.'
            )}
          </p>
        </div>

        {featuredProjects.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-8">
              {t('Projets Phares', 'Featured Projects')}
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {featuredProjects.map((project) => {
                const Icon = categoryIcons[project.category] || Code;
                return (
                  <div
                    key={project.id}
                    className="group bg-gradient-to-br from-[#0A1F44] to-[#0D2855] rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="h-48 bg-gradient-to-br from-[#147AFF] to-[#7A2CF0] flex items-center justify-center">
                      <Icon className="w-16 h-16 text-white" />
                    </div>
                    <div className="p-6 text-white">
                      <div className="inline-block bg-white/10 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                        {project.category}
                      </div>
                      <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                      <p className="text-white/70 text-sm mb-4">
                        {language === 'fr' ? project.description_fr : project.description_en}
                      </p>
                      {project.client && (
                        <p className="text-white/50 text-xs mb-2">Client: {project.client}</p>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-white/50 text-xs">{project.year}</span>
                        <ExternalLink className="w-4 h-4 text-[#147AFF] group-hover:scale-110 transition-transform" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#147AFF] to-[#7A2CF0] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat === 'all' ? t('Tous', 'All') : cat}
            </button>
          ))}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProjects.map((project) => {
              const Icon = categoryIcons[project.category] || Code;
              return (
                <div
                  key={project.id}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 group"
                >
                  <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <Icon className="w-10 h-10 text-[#147AFF]" />
                  </div>
                  <div className="p-4">
                    <div className="inline-block bg-[#147AFF]/10 text-[#147AFF] px-2 py-1 rounded text-xs font-semibold mb-2">
                      {project.category}
                    </div>
                    <h4 className="font-bold text-[#0A1F44] mb-1 line-clamp-1">{project.title}</h4>
                    <p className="text-gray-600 text-xs line-clamp-2 mb-2">
                      {language === 'fr' ? project.description_fr : project.description_en}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-xs">{project.year}</span>
                      <ExternalLink className="w-3 h-3 text-[#147AFF] group-hover:scale-110 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">
              {t('Aucun projet disponible pour le moment.', 'No projects available at the moment.')}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

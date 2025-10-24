import { useState, useEffect } from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';

interface BlogPost {
  id: string;
  title_fr: string;
  title_en: string;
  excerpt_fr: string;
  excerpt_en: string;
  category: string;
  author: string;
  image_url: string;
  published_at: string;
}

export default function Blog() {
  const { t, language } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    const { data } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false })
      .limit(6);

    if (data) {
      setPosts(data);
    }
  }

  const categories = ['all', ...Array.from(new Set(posts.map(p => p.category)))];

  const filteredPosts = selectedCategory === 'all'
    ? posts
    : posts.filter(p => p.category === selectedCategory);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-4">
            {t('Actualités & Blog', 'News & Blog')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t(
              'Restez informés de nos dernières actualités, tutoriels et réflexions sur le digital.',
              'Stay informed about our latest news, tutorials, and thoughts on digital.'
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
                  ? 'bg-gradient-to-r from-[#147AFF] to-[#7A2CF0] text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat === 'all' ? t('Tous', 'All') : cat}
            </button>
          ))}
        </div>

        {filteredPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 group"
              >
                <div className="h-48 bg-gradient-to-br from-[#147AFF] to-[#7A2CF0]"></div>
                <div className="p-6">
                  <div className="inline-block bg-[#147AFF]/10 text-[#147AFF] px-3 py-1 rounded-full text-xs font-semibold mb-3">
                    {post.category}
                  </div>
                  <h3 className="text-xl font-bold text-[#0A1F44] mb-3 line-clamp-2 group-hover:text-[#147AFF] transition-colors">
                    {language === 'fr' ? post.title_fr : post.title_en}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {language === 'fr' ? post.excerpt_fr : post.excerpt_en}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(post.published_at)}</span>
                    </div>
                  </div>
                  <button className="inline-flex items-center space-x-2 text-[#147AFF] font-semibold group-hover:translate-x-1 transition-transform">
                    <span>{t('Lire la suite', 'Read more')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">
              {t('Aucun article disponible pour le moment.', 'No articles available at the moment.')}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

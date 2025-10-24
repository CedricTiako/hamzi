import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    type: 'general',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([formData]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: '',
        type: 'general',
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A1F44] mb-4">
            {t('Contactez-nous', 'Contact Us')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t(
              'Une question, un projet ou une collaboration ? N\'hésitez pas à nous contacter.',
              'A question, project, or collaboration? Feel free to contact us.'
            )}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-6">
              {t('Informations de contact', 'Contact Information')}
            </h3>
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#147AFF] to-[#7A2CF0] rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0A1F44] mb-1">
                    {t('Adresse', 'Address')}
                  </h4>
                  <p className="text-gray-600">Douala, Cameroun</p>
                  <p className="text-gray-600">Montréal, Canada</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#147AFF] to-[#7A2CF0] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0A1F44] mb-1">
                    {t('Téléphone', 'Phone')}
                  </h4>
                  <p className="text-gray-600">+237 XXX XXX XXX</p>
                  <p className="text-gray-600">+1 XXX XXX XXXX</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#147AFF] to-[#7A2CF0] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0A1F44] mb-1">Email</h4>
                  <p className="text-gray-600">contact@hamzi.com</p>
                  <p className="text-gray-600">info@hamzi.com</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#0A1F44] to-[#0D2855] rounded-2xl p-8 text-white">
              <h4 className="text-xl font-bold mb-4">
                {t('Horaires d\'ouverture', 'Opening Hours')}
              </h4>
              <div className="space-y-2 text-white/80">
                <div className="flex justify-between">
                  <span>{t('Lundi - Vendredi', 'Monday - Friday')}</span>
                  <span>08:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('Samedi', 'Saturday')}</span>
                  <span>09:00 - 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('Dimanche', 'Sunday')}</span>
                  <span>{t('Fermé', 'Closed')}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Nom complet', 'Full name')} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#147AFF] focus:ring-2 focus:ring-[#147AFF]/20 outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#147AFF] focus:ring-2 focus:ring-[#147AFF]/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Téléphone', 'Phone')}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#147AFF] focus:ring-2 focus:ring-[#147AFF]/20 outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Entreprise', 'Company')}
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#147AFF] focus:ring-2 focus:ring-[#147AFF]/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                  {t('Type de demande', 'Request type')} *
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#147AFF] focus:ring-2 focus:ring-[#147AFF]/20 outline-none transition-all"
                >
                  <option value="general">{t('Demande générale', 'General inquiry')}</option>
                  <option value="consulting">{t('Conseil', 'Consulting')}</option>
                  <option value="partnership">{t('Partenariat', 'Partnership')}</option>
                </select>
              </div>

              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  {t('Sujet', 'Subject')} *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#147AFF] focus:ring-2 focus:ring-[#147AFF]/20 outline-none transition-all"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#147AFF] focus:ring-2 focus:ring-[#147AFF]/20 outline-none transition-all resize-none"
                ></textarea>
              </div>

              {submitStatus === 'success' && (
                <div className="mb-6 flex items-center space-x-2 text-green-600 bg-green-50 p-4 rounded-lg">
                  <CheckCircle className="w-5 h-5" />
                  <span>{t('Message envoyé avec succès !', 'Message sent successfully!')}</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 text-red-600 bg-red-50 p-4 rounded-lg">
                  {t('Une erreur est survenue. Veuillez réessayer.', 'An error occurred. Please try again.')}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#147AFF] to-[#7A2CF0] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#147AFF]/50 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? t('Envoi...', 'Sending...') : t('Envoyer le message', 'Send message')}</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

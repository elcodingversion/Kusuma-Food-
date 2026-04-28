import { motion } from "motion/react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  MessageSquare,
  Globe,
  Instagram,
  Linkedin,
  Twitter
} from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="pt-20 bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-on-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 text-brand-red font-black uppercase tracking-[0.2em] text-[10px] md:text-xs mb-6">
              <MessageSquare size={16} /> {t('contactPage.hero.tag')}
            </div>
            <h1 className="text-3xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
              {t('contactPage.hero.title')}
            </h1>
            <p className="text-white/70 text-sm md:text-xl font-medium leading-relaxed">
              {t('contactPage.hero.subtitle')}
            </p>
          </motion.div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-brand-red/5 skew-x-12 translate-x-20"></div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-16">
            
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-10 md:space-y-12">
              <div>
                <h3 className="text-2xl font-black text-on-background mb-8 tracking-tight">{t('contactPage.info.title')}</h3>
                <div className="space-y-8">
                  {[
                    { 
                      icon: Phone, 
                      label: t('contactPage.info.phone.label'), 
                      value: "+62 21 555 0123", 
                      sub: t('contactPage.info.phone.sub') 
                    },
                    { 
                      icon: Mail, 
                      label: t('contactPage.info.email.label'), 
                      value: "hello@kusumafood.com", 
                      sub: t('contactPage.info.email.sub') 
                    },
                    { 
                      icon: MapPin, 
                      label: t('contactPage.info.address.label'), 
                      value: "Jl. Industri Raya No. 42", 
                      sub: t('contactPage.info.address.sub') 
                    }
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-4 group"
                    >
                      <div className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center shrink-0 text-brand-red border border-gray-100 group-hover:bg-brand-red group-hover:text-white transition-all">
                        <item.icon size={22} className="group-hover:scale-110 transition-transform" />
                      </div>
                      <div>
                        <div className="text-[9px] md:text-[10px] font-black text-secondary/60 uppercase tracking-[0.2em] mb-1">{item.label}</div>
                        <div className="font-black text-on-background text-sm md:text-base">{item.value}</div>
                        <div className="text-[11px] text-secondary mt-0.5">{item.sub}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-secondary/60 mb-6">{t('contactPage.info.globalPresence')}</h4>
                <div className="flex flex-col sm:flex-row gap-4">
                  {[
                    { icon: Globe, label: t('contactPage.info.export') },
                    { icon: Clock, label: t('contactPage.info.logistics') }
                  ].map((feat, i) => (
                    <div key={i} className="flex-1 p-4 bg-surface-container-low rounded-2xl border border-gray-50 hover:border-brand-red/20 transition-all">
                      <feat.icon className="text-brand-red mb-3" size={20} />
                      <div className="text-[10px] md:text-[11px] font-black text-on-background leading-relaxed uppercase tracking-widest">{feat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-secondary/60 mb-4">{t('contactPage.info.followUs')}</h4>
                <div className="flex gap-3">
                  {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                    <button key={i} className="w-10 h-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center text-secondary hover:text-brand-red hover:border-brand-red hover:shadow-xl hover:shadow-brand-red/5 transition-all">
                      <Icon size={20} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 bg-white rounded-[32px] shadow-2xl shadow-gray-200/50 border border-gray-100 p-8 md:p-12"
            >
              <h3 className="text-2xl md:text-3xl font-black text-on-background mb-2 tracking-tight">{t('contactPage.form.title')}</h3>
              <p className="text-secondary text-sm md:text-base mb-10 leading-relaxed font-medium">{t('contactPage.form.subtitle')}</p>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-secondary/60 uppercase tracking-[0.2em] px-1">{t('contactPage.form.fullName')}</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-surface-container-lowest border border-gray-100 rounded-2xl px-4 py-3.5 text-sm focus:ring-4 focus:ring-brand-red/5 focus:border-brand-red transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-secondary/60 uppercase tracking-[0.2em] px-1">{t('contactPage.form.email')}</label>
                    <input 
                      type="email" 
                      placeholder="john@company.com"
                      className="w-full bg-surface-container-lowest border border-gray-100 rounded-2xl px-4 py-3.5 text-sm focus:ring-4 focus:ring-brand-red/5 focus:border-brand-red transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-secondary/60 uppercase tracking-[0.2em] px-1">{t('contactPage.form.company')}</label>
                    <input 
                      type="text" 
                      placeholder={t('contactPage.form.placeholderCompany')}
                      className="w-full bg-surface-container-lowest border border-gray-100 rounded-2xl px-4 py-3.5 text-sm focus:ring-4 focus:ring-brand-red/5 focus:border-brand-red transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-secondary/60 uppercase tracking-[0.2em] px-1">{t('contactPage.form.inquiry')}</label>
                    <div className="relative">
                      <select className="w-full bg-surface-container-lowest border border-gray-100 rounded-2xl px-4 py-3.5 text-sm focus:ring-4 focus:ring-brand-red/5 focus:border-brand-red transition-all appearance-none outline-none">
                        <option>{t('contactPage.form.types.industrial')}</option>
                        <option>{t('contactPage.form.types.baby')}</option>
                        <option>{t('contactPage.form.types.media')}</option>
                        <option>{t('contactPage.form.types.career')}</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-secondary/60 uppercase tracking-[0.2em] px-1">{t('contactPage.form.message')}</label>
                  <textarea 
                    rows={6}
                    placeholder={t('contactPage.form.placeholderMessage')}
                    className="w-full bg-surface-container-lowest border border-gray-100 rounded-2xl px-4 py-3.5 text-sm focus:ring-4 focus:ring-brand-red/5 focus:border-brand-red transition-all resize-none outline-none"
                  ></textarea>
                </div>

                <button className="w-full bg-on-background text-white py-4 md:py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-brand-red hover:shadow-2xl hover:shadow-brand-red/20 transition-all active:scale-95 shadow-xl text-sm uppercase tracking-widest leading-none">
                   {t('contactPage.form.send')} <Send size={18} />
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] bg-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-700">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126914.73351917734!2d106.74542368940801!3d-6.229728103362141!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x100c5e82dd4b820!2sJakarta%2C%20Indonesia!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="absolute top-8 left-8 bg-white p-6 rounded-2xl soft-shadow border border-gray-100 max-w-xs">
           <h4 className="font-bold text-on-background mb-2">{t('contactPage.map.visit')}</h4>
           <p className="text-[10px] text-secondary leading-relaxed mb-4">
             {t('contactPage.map.desc')}
           </p>
           <button className="text-brand-red font-bold text-[10px] uppercase tracking-widest hover:underline">{t('contactPage.map.schedule')}</button>
        </div>
      </section>
    </div>
  );
}

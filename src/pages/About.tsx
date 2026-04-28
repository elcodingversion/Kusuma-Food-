import { motion } from "motion/react";
import { 
  History, 
  Target, 
  Heart, 
  ShieldCheck, 
  Users, 
  Zap,
  ChevronRight,
  Briefcase,
  Layers,
  Truck,
  Palette,
  ExternalLink,
  Star
} from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();

  const milestones = [
    { year: "2014", title: t('aboutPage.milestones.m1.title'), desc: t('aboutPage.milestones.m1.desc') },
    { year: "2016", title: t('aboutPage.milestones.m2.title'), desc: t('aboutPage.milestones.m2.desc') },
    { year: "2019", title: t('aboutPage.milestones.m3.title'), desc: t('aboutPage.milestones.m3.desc') },
    { year: "2023", title: t('aboutPage.milestones.m4.title'), desc: t('aboutPage.milestones.m4.desc') },
    { year: "2024", title: t('aboutPage.milestones.m5.title'), desc: t('aboutPage.milestones.m5.desc') },
    { year: "2025", title: t('aboutPage.milestones.m6.title'), desc: t('aboutPage.milestones.m6.desc') },
    { year: "2026", title: t('aboutPage.milestones.m7.title'), desc: t('aboutPage.milestones.m7.desc') }
  ];

  const leadership = [
    {
      name: "Novan Kusuma",
      role: "Founder & Owner",
      image: "https://i.pinimg.com/736x/55/0d/3a/550d3ad39066b1df68a6ea16c11ba469.jpg",
      bio: "Visionary leader with 15+ years in food engineering and strategic management."
    },
    {
      name: "Davina Rosalia Kusuma",
      role: "Brand Director",
      image: "https://i.pinimg.com/736x/7b/db/58/7bdb58652e987c0d9cb3cb1693b68069.jpg",
      bio: "Expert in market positioning and sensory branding, driving Kusuma's global aesthetic."
    },
    {
      name: "Dipa Andika",
      role: "Supply Chain & Logistics",
      image: "https://media.themoviedb.org/t/p/w600_and_h900_face/1SKy36yAmdnAFUKJxJ29Pn99SID.jpg",
      bio: "Managing complex procurement and global distribution networks with precision."
    },
    {
      name: "Sena Ali Purnama",
      role: "R&D & Quality Control",
      image: "https://i.pinimg.com/736x/91/0a/6b/910a6bb65ad47b0fe5bc2537c69a2643.jpg",
      bio: "Scientist-led product development ensuring the 'Infant-Standard' across all lines."
    }
  ];

  const partners = [
    { name: "Global Grain Corp", role: "Primary Raw Material Supplier", desc: "Providing premium organic wheat and grains.", logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=200&h=100&auto=format&fit=crop" },
    { name: "Arise Logistics", role: "Cold Chain Distributor", desc: "Managing domestic and regional distribution routes.", logo: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?q=80&w=200&h=100&auto=format&fit=crop" },
    { name: "Culinaria Group", role: "Strategic Culinary Partner", desc: "Innovation consultant for our noodle fusion lines.", logo: "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?q=80&w=200&h=100&auto=format&fit=crop" }
  ];

  return (
    <div className="pt-20 bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-on-background overflow-hidden text-center">
        <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight"
          >
            {t('aboutPage.hero.title')} <br/>
            <span className="text-brand-red">{t('aboutPage.hero.span')}</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-sm md:text-xl font-medium max-w-2xl mx-auto leading-relaxed"
          >
            {t('aboutPage.hero.subtitle')}
          </motion.p>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/4 bg-brand-red/5 skew-x-12 translate-x-20"></div>
        <div className="absolute left-0 top-0 bottom-0 w-1/4 bg-white/5 -skew-x-12 -translate-x-20"></div>
      </section>

      {/* Story & Timeline Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mb-24 md:mb-32">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest text-[10px] md:text-xs mb-4">
                <History size={16} /> {t('aboutPage.history.tag')}
              </div>
              <h2 className="text-2xl md:text-4xl font-bold text-on-background mb-6 tracking-tight">
                {t('aboutPage.history.title')}
              </h2>
              <div className="space-y-6 text-secondary text-sm md:text-base leading-relaxed">
                <p>
                  {t('aboutPage.history.p1')}
                </p>
                <p>
                  {t('aboutPage.history.p2')}
                </p>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI8HeojW2-8R5XUR96MoIUTG0rktjihNtRrF-Dqm-855yMgYH9wfUqu0tGqoTwKHfQfdJHXrplMOKMQStUK5Wj1YUMg7RF-UYs1N9jIbauhvSw68k9orU5OjSF2xemD7T8d4UERIqxZPrQn7ZW2EXnEFL4T4xTxJYA8-MUeEqrlBgimTOftoEt78PjvWLBPc8lfNNyqBzBj6p4BeI6y6gfbgt4XHW2_GsFTytmmhkLkAzGDi7L-r4t0iHETMP37F4oYcI4J6DLd8s" 
                alt="Factory" 
                className="rounded-2xl soft-shadow grayscale hover:grayscale-0 transition-all duration-700 w-full h-[300px] md:h-[400px] object-cover"
              />
            </motion.div>
          </div>

          {/* Timeline Visualization */}
          <div className="relative pt-12">
            <div className="absolute top-[48px] left-0 w-full h-px bg-gray-200 hidden md:block"></div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {milestones.map((ms, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative md:text-center"
                >
                  <div className="flex md:flex-col items-center gap-6">
                    <div className="w-6 h-6 bg-white border-2 border-brand-red rounded-full relative z-10 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 bg-brand-red rounded-full"></div>
                    </div>
                    <div className="flex flex-col md:items-center">
                      <span className="text-xl font-black text-brand-red mb-1">{ms.year}</span>
                      <h4 className="font-bold text-on-background text-sm mb-2">{ms.title}</h4>
                      <p className="text-xs text-secondary leading-relaxed md:max-w-[160px]">{ms.desc}</p>
                    </div>
                  </div>
                  {/* Mobile connecting line */}
                  {i < milestones.length - 1 && (
                    <div className="absolute top-6 left-3 w-px h-full bg-gray-200 md:hidden -z-0"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 bg-surface-container-low border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-4">
               <Layers size={16} /> {t('aboutPage.leadership.tag')}
            </div>
            <h2 className="text-4xl font-bold text-on-background tracking-tight">{t('aboutPage.leadership.title')}</h2>
            <p className="text-secondary mt-4 max-w-2xl mx-auto">
              {t('aboutPage.leadership.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((person, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6 shadow-lg">
                  <img 
                    src={person.image} 
                    alt={person.name} 
                    className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white text-xs leading-relaxed italic">
                      {person.bio}
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-on-background mb-1">{person.name}</h4>
                  <div className="text-xs font-bold text-primary uppercase tracking-widest">{person.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration / Partner Companies Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-4">
                <Truck size={16} /> {t('aboutPage.partners.tag')}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-on-background tracking-tight">
                {t('aboutPage.partners.title')}
              </h2>
            </div>
            <Link to="/" className="text-brand-red font-bold text-sm flex items-center gap-2 hover:underline">
              {t('aboutPage.partners.btn')} <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {partners.map((partner, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl soft-shadow border border-gray-50 flex flex-col h-full"
              >
                <div className="h-16 mb-8 filter grayscale hover:grayscale-0 transition-all cursor-pointer overflow-hidden rounded-lg border border-gray-100 flex items-center justify-center p-4">
                   <img src={partner.logo} alt={partner.name} className="max-h-full object-contain" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-on-background mb-1 flex items-center justify-between">
                    {partner.name}
                    <ExternalLink size={14} className="text-gray-300" />
                  </h4>
                  <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-4">
                    {partner.role}
                  </div>
                  <p className="text-xs text-secondary leading-relaxed">
                    {partner.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision (Modified Layout) */}
      <section className="py-16 md:py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-surface-container-low p-8 md:p-12 rounded-3xl border border-gray-100 shadow-sm"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8">
                <Target className="text-brand-red" size={32} />
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-on-background mb-4">{t('aboutPage.mission.title')}</h3>
              <p className="text-secondary text-sm md:text-base leading-relaxed">
                {t('aboutPage.mission.desc')}
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-on-background p-8 md:p-12 rounded-3xl text-white shadow-xl relative overflow-hidden group"
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
                <Zap className="text-brand-red" size={32} />
              </div>
              <h3 className="text-2xl md:text-3xl font-black mb-4">{t('aboutPage.vision.title')}</h3>
              <p className="text-white/70 text-sm md:text-base leading-relaxed relative z-10">
                {t('aboutPage.vision.desc')}
              </p>
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-brand-red/10 rounded-full translate-x-10 translate-y-10 group-hover:scale-150 transition-transform duration-700"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-on-background mb-4">{t('aboutPage.values.title')}</h2>
            <div className="w-20 h-1 bg-brand-red mx-auto text-center rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                icon: ShieldCheck, 
                title: t('aboutPage.values.v1.title'), 
                desc: t('aboutPage.values.v1.desc') 
              },
              { 
                icon: Heart, 
                title: t('aboutPage.values.v2.title'), 
                desc: t('aboutPage.values.v2.desc') 
              },
              { 
                icon: Users, 
                title: t('aboutPage.values.v3.title'), 
                desc: t('aboutPage.values.v3.desc') 
              },
              { 
                icon: Star, 
                title: t('aboutPage.values.v4.title'), 
                desc: t('aboutPage.values.v4.desc') 
              }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-surface-container-lowest rounded-xl soft-shadow border border-transparent hover:border-gray-100 transition-all text-center group"
              >
                <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                  <value.icon size={28} />
                </div>
                <h4 className="font-bold text-on-background mb-3">{value.title}</h4>
                <p className="text-xs text-secondary leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-brand-red text-white relative overflow-hidden text-center">
        <div className="max-w-4xl mx-auto px-6 md:px-8 text-center text-white relative z-10">
          <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">{t('aboutPage.cta.title')}</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/catalog" className="bg-white text-brand-red font-black px-10 py-5 rounded-xl hover:shadow-2xl transition-all active:scale-95 shadow-lg">
              {t('aboutPage.cta.explore')}
            </Link>
            <Link to="/contact" className="border-2 border-white/30 text-white font-black px-10 py-5 rounded-xl hover:bg-white/10 transition-all active:scale-95">
              {t('aboutPage.cta.contact')}
            </Link>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full translate-y-32 -translate-x-32"></div>
      </section>
    </div>
  );
}

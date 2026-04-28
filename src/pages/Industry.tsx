import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { 
  Factory, 
  Globe, 
  ShieldCheck, 
  Truck, 
  FlaskConical, 
  BarChart3,
  ChevronRight,
  Zap,
  Leaf
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Industry() {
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
            <div className="flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest text-[10px] md:text-xs mb-6">
              <BarChart3 size={16} /> {t('industryPage.hero.tag')}
            </div>
            <h1 className="text-3xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
              {t('industryPage.hero.title')} <br/>
              <span className="text-brand-red">{t('industryPage.hero.titleSpan')}</span>
            </h1>
            <p className="text-white/70 text-sm md:text-xl font-medium leading-relaxed">
              {t('industryPage.hero.subtitle')}
            </p>
          </motion.div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-brand-red/10 skew-x-12 translate-x-20"></div>
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Industrial Background"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-surface-container-low border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { label: t('industryPage.stats.s1.label'), value: t('industryPage.stats.s1.value') },
              { label: t('industryPage.stats.s2.label'), value: t('industryPage.stats.s2.value') },
              { label: t('industryPage.stats.s3.label'), value: t('industryPage.stats.s3.value') },
              { label: t('industryPage.stats.s4.label'), value: t('industryPage.stats.s4.value') }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center md:text-left p-4 bg-white/50 rounded-xl md:bg-transparent"
              >
                <div className="text-xl md:text-3xl font-black text-on-background mb-1">{stat.value}</div>
                <div className="text-[9px] md:text-[10px] font-bold text-secondary uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Excellence */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest text-[10px] md:text-xs mb-4">
                <Factory size={16} /> {t('industryPage.manufacturing.tag')}
              </div>
              <h2 className="text-2xl md:text-4xl font-bold text-on-background mb-6 md:mb-8 tracking-tight">
                {t('industryPage.manufacturing.title')}
              </h2>
              <div className="space-y-6 text-secondary text-sm md:text-base leading-relaxed">
                <p>
                  {t('industryPage.manufacturing.desc')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 md:pt-6">
                  {[
                    ...t('industryPage.manufacturing.certs', { returnObjects: true }) as string[]
                  ].map((cert, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs md:text-sm font-bold bg-surface-container-low md:bg-transparent p-3 md:p-0 rounded-lg">
                      <ShieldCheck size={18} className="text-brand-red shrink-0" />
                      {cert}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden soft-shadow group h-[300px] md:h-[450px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?q=80&w=800&h=600&auto=format&fit=crop" 
                alt="Production Line" 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-brand-red/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logistics & Supply Chain */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-on-background mb-4">{t('industryPage.logistics.title')}</h2>
            <div className="w-20 h-1 bg-brand-red mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: Truck, 
                title: t('industryPage.logistics.l1.title'), 
                desc: t('industryPage.logistics.l1.desc') 
              },
              { 
                icon: Globe, 
                title: t('industryPage.logistics.l2.title'), 
                desc: t('industryPage.logistics.l2.desc') 
              },
              { 
                icon: Zap, 
                title: t('industryPage.logistics.l3.title'), 
                desc: t('industryPage.logistics.l3.desc') 
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-surface-container-lowest rounded-2xl border border-gray-100 text-center"
              >
                <div className="w-14 h-14 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  <item.icon size={28} />
                </div>
                <h4 className="font-bold text-on-background mb-3">{item.title}</h4>
                <p className="text-xs text-secondary leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* R&D and Sustainability */}
      <section className="py-24 bg-on-background text-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 p-12 rounded-3xl border border-white/10"
            >
              <FlaskConical className="text-brand-red mb-6" size={40} />
              <h3 className="text-2xl font-bold mb-4">{t('industryPage.rd.innovation.title')}</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                {t('industryPage.rd.innovation.desc')}
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-xs font-bold text-white/40 uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 bg-brand-red rounded-full"></div> {t('industryPage.rd.innovation.f1')}
                </li>
                <li className="flex items-center gap-2 text-xs font-bold text-white/40 uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 bg-brand-red rounded-full"></div> {t('industryPage.rd.innovation.f2')}
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-brand-red/10 p-12 rounded-3xl border border-brand-red/10"
            >
              <Leaf className="text-green-500 mb-6" size={40} />
              <h3 className="text-2xl font-bold mb-4">{t('industryPage.rd.sustainability.title')}</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                {t('industryPage.rd.sustainability.desc')}
              </p>
              <div className="flex gap-4">
                <div className="text-center flex-1 p-4 bg-white/5 rounded-xl">
                  <div className="text-xl font-bold">-20%</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest">{t('industryPage.rd.sustainability.s1')}</div>
                </div>
                <div className="text-center flex-1 p-4 bg-white/5 rounded-xl">
                  <div className="text-xl font-bold">100%</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-widest">{t('industryPage.rd.sustainability.s2')}</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-on-background mb-8">{t('industryPage.cta.title')}</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/catalog" className="bg-on-background text-white font-bold px-10 py-4 rounded-lg hover:brightness-110 transition-all">
              {t('industryPage.cta.viewPortfolio')}
            </Link>
            <button className="bg-brand-red text-white font-bold px-10 py-4 rounded-lg hover:brightness-110 transition-all">
              {t('industryPage.cta.inquire')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

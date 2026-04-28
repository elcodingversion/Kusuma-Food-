import { motion } from "motion/react";
import { 
  Baby, 
  ChefHat, 
  ShieldCheck, 
  FlaskConical, 
  Microscope, 
  Globe,
  Settings,
  Target,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function BusinessUnits() {
  const { t } = useTranslation();

  const units = [
    {
      id: "infant-nutrition",
      title: t('businessUnitsPage.units.infant.title'),
      subtitle: t('businessUnitsPage.units.infant.subtitle'),
      desc: t('businessUnitsPage.units.infant.desc'),
      icon: Baby,
      color: "bg-blue-50",
      textColor: "text-blue-600",
      features: [
        { title: t('businessUnitsPage.units.infant.f1.title'), desc: t('businessUnitsPage.units.infant.f1.desc') },
        { title: t('businessUnitsPage.units.infant.f2.title'), desc: t('businessUnitsPage.units.infant.f2.desc') },
        { title: t('businessUnitsPage.units.infant.f3.title'), desc: t('businessUnitsPage.units.infant.f3.desc') }
      ],
      image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=800&h=600&auto=format&fit=crop",
      link: "/product/baby-snacks"
    },
    {
      id: "culinary-innovation",
      title: t('businessUnitsPage.units.culinary.title'),
      subtitle: t('businessUnitsPage.units.culinary.subtitle'),
      desc: t('businessUnitsPage.units.culinary.desc'),
      icon: ChefHat,
      color: "bg-brand-red/5",
      textColor: "text-brand-red",
      features: [
        { title: t('businessUnitsPage.units.culinary.f1.title'), desc: t('businessUnitsPage.units.culinary.f1.desc') },
        { title: t('businessUnitsPage.units.culinary.f2.title'), desc: t('businessUnitsPage.units.culinary.f2.desc') },
        { title: t('businessUnitsPage.units.culinary.f3.title'), desc: t('businessUnitsPage.units.culinary.f3.desc') }
      ],
      image: "https://images.unsplash.com/photo-1612927601601-6638402228d8?q=80&w=800&h=600&auto=format&fit=crop",
      link: "/product/culinary-noodles"
    }
  ];

  return (
    <div className="pt-20 bg-background min-h-screen">
      {/* Header */}
      <section className="py-20 md:py-32 bg-on-background text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
              {t('businessUnitsPage.hero.title').split(' ').slice(0, -1).join(' ')} <span className="text-brand-red">{t('businessUnitsPage.hero.title').split(' ').slice(-1)}</span>
            </h1>
            <p className="text-white/60 text-sm md:text-xl max-w-2xl mx-auto leading-relaxed">
              {t('businessUnitsPage.hero.subtitle')}
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-20"></div>
      </section>

      {/* Units Detail */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-16 md:space-y-32">
          {units.map((unit, i) => (
            <div 
              key={unit.id} 
              id={unit.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={i % 2 !== 0 ? 'lg:order-2' : ''}
              >
                <div className={`w-12 h-12 md:w-14 md:h-14 ${unit.color} ${unit.textColor} rounded-2xl flex items-center justify-center mb-6`}>
                  <unit.icon size={24} className="md:w-8 md:h-8" />
                </div>
                <div className={`text-[10px] font-bold ${unit.textColor} uppercase tracking-[0.2em] mb-2`}>
                  {unit.subtitle}
                </div>
                <h2 className="text-2xl md:text-4xl font-bold text-on-background mb-6 tracking-tight">
                  {unit.title}
                </h2>
                <p className="text-secondary leading-relaxed mb-8 md:mb-10 text-sm md:text-base">
                  {unit.desc}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 md:mb-10">
                  {unit.features.map((feature, idx) => (
                    <div key={idx} className="bg-surface-container-low md:bg-transparent p-4 md:p-0 rounded-xl">
                      <h4 className="font-bold text-on-background text-[13px] md:text-sm mb-2">{feature.title}</h4>
                      <p className="text-[11px] text-secondary leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>
                <Link 
                  to={unit.link}
                  className="inline-flex items-center gap-2 bg-on-background text-white px-8 py-3 md:py-4 rounded-xl font-bold text-sm hover:translate-y-[-2px] hover:shadow-xl transition-all group w-full sm:w-auto justify-center"
                >
                  {t('businessUnitsPage.units.explore')} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`relative rounded-3xl overflow-hidden shadow-2xl aspect-video lg:aspect-square ${i % 2 !== 0 ? 'lg:order-1' : ''}`}
              >
                <img 
                  src={unit.image} 
                  alt={unit.title} 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Shared Quality Framework */}
      <section className="py-16 md:py-24 bg-surface-container-low border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-black text-on-background mb-4">{t('businessUnitsPage.standard.title')}</h2>
            <p className="text-secondary text-sm md:text-base max-w-xl mx-auto">{t('businessUnitsPage.standard.subtitle')}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { icon: ShieldCheck, title: t('businessUnitsPage.standard.s1.title'), desc: t('businessUnitsPage.standard.s1.desc') },
              { icon: Microscope, title: t('businessUnitsPage.standard.s2.title'), desc: t('businessUnitsPage.standard.s2.desc') },
              { icon: Settings, title: t('businessUnitsPage.standard.s3.title'), desc: t('businessUnitsPage.standard.s3.desc') },
              { icon: Globe, title: t('businessUnitsPage.standard.s4.title'), desc: t('businessUnitsPage.standard.s4.desc') }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-50 hover:border-brand-red/20 transition-all group text-center md:text-left"
              >
                <item.icon className="text-brand-red mb-4 mx-auto md:mx-0 group-hover:scale-110 transition-transform" size={24} />
                <h4 className="font-black text-[13px] md:text-sm mb-2 text-on-background">{item.title}</h4>
                <p className="text-[10px] md:text-[11px] text-secondary leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Unit Synergy */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 bg-brand-red/5 rounded-3xl flex items-center justify-center mx-auto mb-8">
               <Target className="text-brand-red" size={40} />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-on-background mb-6 tracking-tight">{t('businessUnitsPage.synergy.title')}</h2>
            <p className="text-secondary leading-relaxed mb-10 text-sm md:text-base">
              {t('businessUnitsPage.synergy.desc')}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/about" className="bg-brand-red text-white py-4 px-10 rounded-xl font-black text-sm hover:shadow-2xl hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-brand-red/20">
                {t('businessUnitsPage.synergy.storyBtn')}
              </Link>
              <Link to="/contact" className="border-2 border-on-background text-on-background py-4 px-10 rounded-xl font-black text-sm hover:bg-on-background hover:text-white transition-all active:scale-95">
                {t('businessUnitsPage.synergy.b2bBtn')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

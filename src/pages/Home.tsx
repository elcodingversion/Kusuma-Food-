import { motion } from "motion/react";
import { 
  ArrowRight, 
  ChevronRight, 
  Baby, 
  Utensils, 
  CheckCircle2, 
  Mail, 
  MapPin,
  ShieldCheck,
  Globe,
  Briefcase
} from "lucide-react";
import { Link } from "react-router-dom";

import { useTranslation } from "react-i18next";

const Hero = () => {
  const { t } = useTranslation();
  return (
    <section className="relative min-h-[600px] md:h-[921px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover" 
          src="https://i.pinimg.com/736x/ad/f9/81/adf9819c0ed225e60bffa6a5d2d08530.jpg" 
          alt="Premium food nutrition"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 md:via-white/80 to-transparent"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full py-20 md:py-0">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h1 className="text-3xl sm:text-4xl md:text-[48px] font-bold leading-tight md:leading-[1.1] tracking-[-0.02em] text-on-background mb-4 md:mb-6">
            {t('hero.title')}
          </h1>
          <p className="text-base md:text-[18px] leading-relaxed md:leading-[1.6] text-secondary mb-8 md:mb-10">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link to="/catalog" className="bg-brand-red text-white text-sm font-semibold px-8 py-4 rounded-lg shadow-lg hover:brightness-110 transition-all text-center">
              {t('hero.explore')}
            </Link>
            <Link to="/about" className="border border-gray-300 text-on-surface text-sm font-semibold px-8 py-4 rounded-lg hover:bg-surface-container-low transition-all text-center">
              {t('hero.story')}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  const { t } = useTranslation();
  return (
    <section className="py-16 md:py-20 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <span className="text-primary text-[10px] md:text-xs font-semibold uppercase tracking-widest mb-4 block">{t('home.about.tag')}</span>
            <h2 className="text-2xl md:text-[32px] font-bold tracking-tight text-on-background mb-6">{t('home.about.title')}</h2>
            <p className="text-sm md:text-base text-secondary mb-6 leading-relaxed">
              {t('home.about.p1')}
            </p>
            <p className="text-sm md:text-base text-secondary leading-relaxed">
              {t('home.about.p2')}
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden soft-shadow h-64 md:h-[400px]"
          >
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI8HeojW2-8R5XUR96MoIUTG0rktjihNtRrF-Dqm-855yMgYH9wfUqu0tGqoTwKHfQfdJHXrplMOKMQStUK5Wj1YUMg7RF-UYs1N9jIbauhvSw68k9orU5OjSF2xemD7T8d4UERIqxZPrQn7ZW2EXnEFL4T4xTxJYA8-MUeEqrlBgimTOftoEt78PjvWLBPc8lfNNyqBzBj6p4BeI6y6gfbgt4XHW2_GsFTytmmhkLkAzGDi7L-r4t0iHETMP37F4oYcI4J6DLd8s" 
              alt="Manufacturing Facility"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const BusinessUnits = () => {
  const { t } = useTranslation();
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6"
        >
          <div>
            <h2 className="text-2xl md:text-[32px] font-bold text-on-background tracking-tight">{t('home.business.title')}</h2>
            <p className="text-secondary text-sm mt-3">{t('home.business.subtitle')}</p>
          </div>
          <Link to="/business-units" className="text-brand-red font-bold text-sm flex items-center gap-2 hover:underline">
            {t('home.business.viewDetail')} <ChevronRight size={16} />
          </Link>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <Link to="/product/baby-snacks">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="group h-full bg-surface-container-lowest p-8 md:p-12 rounded-2xl soft-shadow border border-transparent hover:border-gray-200 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 md:mb-8 border border-primary/20">
                <Baby size={28} className="text-primary md:w-8 md:h-8" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-on-background mb-4">{t('home.business.baby.title')}</h3>
              <p className="text-sm md:text-base text-secondary mb-6 leading-relaxed">
                {t('home.business.baby.desc')}
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-secondary font-medium">
                  <CheckCircle2 size={16} className="text-primary" /> {t('home.business.baby.organic')}
                </li>
                <li className="flex items-center gap-2 text-sm text-secondary font-medium">
                  <CheckCircle2 size={16} className="text-primary" /> {t('home.business.baby.zero')}
                </li>
              </ul>
              <span className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                {t('home.business.baby.learnMore')} <ArrowRight size={20} />
              </span>
            </motion.div>
          </Link>

          <Link to="/product/culinary-noodles">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="group h-full bg-surface-container-lowest p-8 md:p-12 rounded-2xl soft-shadow border border-transparent hover:border-gray-200 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 md:mb-8 border border-primary/20">
                <Utensils size={28} className="text-primary md:w-8 md:h-8" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-on-background mb-4">{t('home.business.noodle.title')}</h3>
              <p className="text-sm md:text-base text-secondary mb-6 leading-relaxed">
                {t('home.business.noodle.desc')}
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-secondary font-medium">
                  <CheckCircle2 size={16} className="text-primary" /> {t('home.business.noodle.custom')}
                </li>
                <li className="flex items-center gap-2 text-sm text-secondary font-medium">
                  <CheckCircle2 size={16} className="text-primary" /> {t('home.business.noodle.bulk')}
                </li>
              </ul>
              <span className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                {t('home.business.noodle.viewSolutions')} <ArrowRight size={20} />
              </span>
            </motion.div>
          </Link>
        </div>
      </div>
    </section>
  );
};

const IndustryRole = () => {
  const { t } = useTranslation();
  return (
    <section className="py-16 md:py-24 bg-surface-container-low border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-[10px] font-bold text-brand-red uppercase tracking-[0.2em] mb-4">Value Chain</div>
          <h2 className="text-3xl md:text-[40px] font-black text-on-background tracking-tight">Our Strategic Industry Role</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative">
          <div className="hidden md:block absolute top-[28px] left-0 w-full h-[2px] bg-gray-200/50 -z-0"></div>
          {[
            { step: "01", title: "Manufacturer", desc: "Advanced production facilities with global quality certification and high-volume capacity." },
            { step: "02", title: "Distributor & Supplier", desc: "Reliable logistic networks ensuring product freshness and on-time delivery worldwide." },
            { step: "03", title: "Industry Contributor", desc: "Driving innovation through scientific R&D and sustainable food production practices." }
          ].map((role, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center bg-white p-8 md:p-10 rounded-2xl md:rounded-3xl shadow-sm border border-gray-50 relative z-10 hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 bg-on-background text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-sm font-black group-hover:bg-brand-red group-hover:rotate-[10deg] transition-all">
                {role.step}
              </div>
              <h4 className="text-base font-bold text-on-background mb-3">{role.title}</h4>
              <p className="text-sm text-secondary leading-relaxed">{role.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const { t } = useTranslation();
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
             <div className="text-[10px] font-bold text-brand-red uppercase tracking-[0.2em] mb-4">{t('home.portfolio.tag')}</div>
             <h2 className="text-3xl md:text-[40px] font-black text-on-background tracking-tight leading-tight">{t('home.portfolio.title')}</h2>
          </div>
          <Link to="/catalog" className="text-brand-red text-sm font-black hover:underline flex items-center gap-2 group">
            {t('home.portfolio.viewAll')} <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="col-span-12 md:col-span-12 lg:col-span-6"
          >
            <Link to="/product/culinary-noodles" className="group relative block overflow-hidden rounded-3xl h-[400px] md:h-[500px] shadow-lg">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdswIh9BAm-0hHK4sNF6TUj-AfAjaZ5PgmfroKbJ8CZdfs5HNRgKjww61Ii1BeiStRrmw8rfmKYumJxqEJSx7l81nEFguaDy5kBv8aELATCU4SgLqYjFgGebmBE3T05uACYFCiuE6KpXQW66T-zEGYFr1CQMrlLvRYTPSimq3UwOHWkJjYoGu_wFOWtQyo4X1OsRi5Ddr5h97ctMbeHsqrCd7oUu6NOmgGJBa8rvru0rImy0R7hcPebSI1ULBA5oNbsHMhazbLWSU" 
                alt="Signature noodles"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                <span className="bg-brand-red text-white text-[10px] px-3 py-1.5 rounded-lg uppercase tracking-widest mb-3 inline-block font-black w-fit">Culinary Industry</span>
                <h4 className="text-white text-2xl md:text-3xl font-black tracking-tight">{t('home.portfolio.noodleTitle')}</h4>
              </div>
            </Link>
          </motion.div>
          {/* Small 1 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="col-span-12 md:col-span-6 lg:col-span-3"
          >
            <Link to="/product/baby-snacks" className="group relative block overflow-hidden rounded-3xl h-[400px] md:h-[500px] shadow-lg">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPWAbPivdPeegCQuEQKi4etCaiNWOh76rXUp7K0FE7FuPmI39AmjGY4Ol2nlZSWwgRL1bcggCG1x5dVrx-YIrYH8q0gkgDIeBRFMo_qHRlrJpvYRmZMF1o9s4rJ-MOROGH_wvhRtJiSekhCr6rZ8XrSxZgUPM2edWVORBWXCtR4G7GDDxeQIZW3mIcW1prE9ZPxvl1vYuln9zvqxUSkvEpJ6hbmrZ_MJTru0ywdFKF8KArFGmgSKK_yiyNW_y7QAox8qWf9-Xps00" 
                alt="Nutri-Bites Series"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                <span className="bg-brand-red text-white text-[10px] px-3 py-1.5 rounded-lg uppercase tracking-widest mb-3 inline-block font-black w-fit">Infant Nutrition</span>
                <h4 className="text-white text-xl font-black tracking-tight">{t('home.portfolio.babyTitle')}</h4>
              </div>
            </Link>
          </motion.div>
          {/* Small 2 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="col-span-12 md:col-span-6 lg:col-span-3"
          >
            <Link to="/product/city-mie-ketoprak" className="group relative block overflow-hidden rounded-3xl h-[400px] md:h-[500px] shadow-lg">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9cQplJ-uDXShtbxy3CMBtPkgBwqDfwgEiZPxm8ZjF23Hzmc36fzixqVrJeWc6Eai_aeAALIOTEanHUkQTXvxeTfrVr9X3RgoGKf1Fb48kaseyREvOBRg2eVl_uk1ZxoR_VqTqKtGxVzHgQAWLvAahkmGSUod0zw-Jt2GicKH3g61dtBn3jHHemE5dkfeAVWDk5s5UHhVw0peH_D-v-iu-h-kGQPlWhZujQyy3ZEuY_ugBsHd8AdiPtD2OrrCwGAtzdgPgttvh06E" 
                alt="City Mie Ketoprak"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                <div className="flex flex-col gap-2 mb-3">
                  <span className="bg-yellow-400 text-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-widest font-black w-fit shadow-sm">Retail Best Seller</span>
                  <span className="bg-brand-red text-white text-[10px] px-3 py-1.5 rounded-lg uppercase tracking-widest inline-block font-black w-fit">B2B Ready</span>
                </div>
                <h4 className="text-white text-xl font-black tracking-tight">{t('home.portfolio.retailTitle')}</h4>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Credibility = () => {
  const { t } = useTranslation();
  return (
    <section className="py-16 md:py-20 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {[
            { icon: ShieldCheck, title: t('home.credibility.qTitle'), desc: t('home.credibility.qDesc') },
            { icon: Globe, title: t('home.credibility.iTitle'), desc: t('home.credibility.iDesc') },
            { icon: Briefcase, title: t('home.credibility.pTitle'), desc: t('home.credibility.pDesc') }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-5 p-6 rounded-2xl transition-all"
            >
              <div className="bg-brand-red/5 p-4 rounded-xl shrink-0 group-hover:bg-brand-red/10 transition-all">
                <item.icon className="text-brand-red" size={32} />
              </div>
              <div>
                <h5 className="text-base font-black text-on-background mb-2">{item.title}</h5>
                <p className="text-sm text-secondary leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const { t } = useTranslation();
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-[40px] font-black text-on-background mb-6 leading-tight">{t('home.contact.title')}</h2>
            <p className="text-base md:text-lg text-secondary mb-10 leading-relaxed">
              {t('home.contact.subtitle')}
            </p>
            <div className="space-y-8">
              <div className="flex items-start gap-5 text-on-surface">
                <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-secondary uppercase tracking-widest mb-1">{t('home.contact.emailLabel')}</div>
                  <div className="font-bold text-sm md:text-lg">corporate@kusumafood.com</div>
                </div>
              </div>
              <div className="flex items-start gap-5 text-on-surface">
                <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-secondary uppercase tracking-widest mb-1">{t('home.contact.hqLabel')}</div>
                  <div className="font-bold text-sm md:text-lg leading-snug">HQ Industrial District,  Jakarta, Indonesia</div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface-container-low p-6 md:p-10 rounded-3xl border border-gray-100 soft-shadow"
          >
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-secondary uppercase px-1">{t('home.contact.firstName')}</label>
                  <input 
                    className="w-full bg-white border border-gray-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-brand-red outline-none transition-all" 
                    placeholder="e.g. John" 
                    type="text"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-secondary uppercase px-1">{t('home.contact.lastName')}</label>
                  <input 
                    className="w-full bg-white border border-gray-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-brand-red outline-none transition-all" 
                    placeholder="e.g. Doe" 
                    type="text"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-secondary uppercase px-1">{t('home.contact.businessEmail')}</label>
                <input 
                  className="w-full bg-white border border-gray-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-brand-red outline-none transition-all" 
                  placeholder="john@company.com" 
                  type="email"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-secondary uppercase px-1">{t('home.contact.inquiryType')}</label>
                <select className="w-full bg-white border border-gray-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-brand-red outline-none transition-all appearance-none cursor-pointer">
                  <option>Distribution Inquiry</option>
                  <option>Industrial Partnerships</option>
                  <option>Packaging Solutions</option>
                  <option>Vendor Registration</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-secondary uppercase px-1">{t('home.contact.message')}</label>
                <textarea 
                  className="w-full bg-white border border-gray-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 focus:border-brand-red outline-none transition-all resize-none" 
                  placeholder="How can we help your business?" 
                  rows={4}
                ></textarea>
              </div>
              <button 
                className="w-full bg-on-background text-white text-sm font-bold py-4 rounded-xl hover:bg-brand-red transition-all shadow-xl active:scale-[0.98]" 
                type="submit"
              >
                {t('home.contact.send')}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="pt-20">
      <Hero />
      <AboutSection />
      <BusinessUnits />
      <IndustryRole />
      <Portfolio />
      <Credibility />
      <section className="py-12 bg-background italic">
        <div className="max-w-7xl mx-auto px-8 border-l-4 border-brand-red/10">
          <p className="text-secondary text-sm">
            The name Kusuma Food has also appeared in entertainment/media contexts, reflecting its cultural resonance within the food industry landscape.
          </p>
        </div>
      </section>
      <Contact />
    </div>
  );
}

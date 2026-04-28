import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Menu,
  X,
  ChevronRight,
  Globe
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const navLinks = [
    { path: "/", label: t('nav.home') },
    { path: "/business-units", label: t('nav.businessUnits') },
    { path: "/catalog", label: t('nav.products') },
    { path: "/industry", label: t('nav.industry') },
    { path: "/about", label: t('nav.about') },
    { path: "/careers", label: t('nav.careers') },
    { path: "/contact", label: t('nav.contact') },
  ];

  const toggleLanguage = () => {
    const nextLang = i18n.language.startsWith('en') ? 'id' : 'en';
    i18n.changeLanguage(nextLang);
  };

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-[0_16px_24px_rgba(0,0,0,0.04)] h-20">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-4 md:px-8 h-full">
        <Link to="/" className="text-xl md:text-2xl font-black tracking-tighter text-brand-red uppercase shrink-0">
          Kusuma Food
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 h-full">
          {navLinks.map((link) => (
            <NavLink 
              key={link.path}
              to={link.path} 
              className={({ isActive }) => 
                `h-full flex items-center text-sm tracking-tight transition-all border-b-2 ${
                  isActive 
                    ? "text-brand-red font-bold border-brand-red" 
                    : "text-gray-600 font-medium border-transparent hover:text-brand-red"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center space-x-3 md:space-x-6">
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-secondary hover:text-brand-red transition-all px-3 py-2 rounded-full hover:bg-gray-50 border border-transparent hover:border-gray-100"
            title={i18n.language.startsWith('en') ? 'Switch to Indonesian' : 'Ganti ke Bahasa Inggris'}
          >
            <Globe size={18} />
            <span className="text-xs font-bold uppercase">{i18n.language.substring(0, 2)}</span>
          </button>
          
          <button className="text-secondary hover:text-brand-red transition-colors p-2">
            <Search size={22} className="md:w-6 md:h-6" />
          </button>
          <button className="hidden sm:block bg-brand-red text-white text-[12px] md:text-sm font-semibold px-4 md:px-6 py-2.5 rounded-lg hover:brightness-110 transition-all">
            {t('nav.partner')}
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-on-background hover:text-brand-red transition-all"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link) => (
                <NavLink 
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => 
                    `flex items-center justify-between p-4 rounded-xl text-sm font-bold tracking-tight transition-all ${
                      isActive 
                        ? "bg-brand-red/5 text-brand-red" 
                        : "bg-gray-50 text-on-background hover:bg-gray-100"
                    }`
                  }
                >
                  {link.label}
                  <ChevronRight size={16} />
                </NavLink>
              ))}
              <div className="pt-4 px-2 flex flex-col gap-4">
                 <button 
                   onClick={toggleLanguage}
                   className="w-full flex items-center justify-center gap-3 bg-gray-50 py-4 rounded-xl font-bold text-sm text-on-background border border-gray-100"
                 >
                    <Globe size={18} />
                    {i18n.language.startsWith('en') ? 'Switch to Indonesia' : 'Ganti ke Bahasa Inggris'}
                 </button>
                 <button className="w-full bg-brand-red text-white py-4 rounded-xl font-bold text-sm shadow-lg shadow-brand-red/20 active:scale-95 transition-all">
                    {t('nav.partner')}
                 </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  const { t } = useTranslation();
  
  const footNav = [
    { path: "/", label: t('nav.home') },
    { path: "/business-units", label: t('nav.businessUnits') },
    { path: "/catalog", label: t('nav.products') },
    { path: "/industry", label: t('nav.industry') },
  ];

  return (
    <footer className="w-full py-12 md:py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col items-center gap-12 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-12 md:gap-8 items-start text-center md:text-left">
             <div className="space-y-4">
                <div className="text-2xl font-black text-brand-red uppercase tracking-tighter">Kusuma Food</div>
                <p className="text-secondary text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
                  {t('footer.tagline')}
                </p>
             </div>
             
             <div className="space-y-6">
                <h4 className="text-xs font-black uppercase tracking-widest text-on-background">{t('footer.quickLinks')}</h4>
                <nav className="flex flex-col gap-3">
                   {footNav.map(link => (
                     <Link key={link.path} to={link.path} className="text-sm font-medium text-secondary hover:text-brand-red transition-all">{link.label}</Link>
                   ))}
                </nav>
             </div>

             <div className="space-y-6">
                <h4 className="text-xs font-black uppercase tracking-widest text-on-background">{t('footer.sustainability')}</h4>
                <p className="text-secondary text-sm italic">
                  {t('footer.sustainabilityQuote')}
                </p>
                <div className="flex justify-center md:justify-start gap-4">
                   {["IG", "LN", "TW"].map(soc => (
                     <button key={soc} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-[10px] font-bold hover:bg-brand-red hover:text-white transition-all">{soc}</button>
                   ))}
                </div>
             </div>
          </div>

          <div className="w-full pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-[10px] font-medium tracking-widest uppercase text-gray-400">
              {t('footer.rights')}
            </div>
            <div className="flex gap-6">
              {["Investor Relations", "Privacy Policy", "Quality Standards"].map((link, i) => (
                <a key={i} className="text-[10px] font-bold tracking-widest uppercase text-gray-400 hover:text-brand-red transition-all" href="#">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

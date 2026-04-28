import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { products } from "../data";
import { ChevronRight, ArrowRight, Search, Filter, X } from "lucide-react";
import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";

export default function Catalog() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const cats = ["All", ...new Set(Object.values(products).map(p => p.category))];
    return cats;
  }, []);

  const getCategoryTranslation = (cat: string) => {
    if (cat === "All") return t('products.categories.all');
    if (cat === "Baby Food") return t('products.categories.baby');
    if (cat === "Culinary") return t('products.categories.culinary');
    return cat;
  };

  const filteredProducts = useMemo(() => {
    return Object.values(products).filter(product => {
      const productName = t(`products.${product.id}.name`);
      const productDesc = t(`products.${product.id}.description`);
      
      const matchesSearch = productName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           productDesc.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory, t]);

  return (
    <div className="pt-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 md:py-12">
        <header className="mb-10 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <h1 className="text-3xl md:text-5xl font-black text-on-background mb-4 tracking-tight leading-tight">
              {t('catalog.title')}
            </h1>
            <p className="text-secondary text-sm md:text-lg max-w-2xl leading-relaxed">
              {t('catalog.subtitle')}
            </p>
          </motion.div>

          <div className="flex flex-col xl:flex-row gap-6 items-start xl:items-center justify-between bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50">
            {/* Search */}
            <div className="relative w-full xl:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder={t('catalog.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border border-transparent rounded-2xl px-12 py-3.5 text-sm focus:ring-4 focus:ring-brand-red/5 focus:bg-white focus:border-brand-red/10 transition-all outline-none"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-red"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 text-[10px] font-black text-secondary uppercase tracking-[0.2em] mr-2">
                 <Filter size={14} /> {t('catalog.filterLabel')}
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-[11px] font-black transition-all border ${
                      activeCategory === cat 
                        ? "bg-brand-red border-brand-red text-white shadow-lg shadow-brand-red/20 scale-105" 
                        : "bg-surface-container-low border-transparent text-secondary hover:border-brand-red/30"
                    }`}
                  >
                    {getCategoryTranslation(cat)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 h-full flex flex-col"
                >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.heroImage} 
                  alt={t(`products.${product.id}.name`)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-brand-red text-white text-[10px] px-2 py-1 rounded uppercase tracking-[0.1em] font-bold">
                    {getCategoryTranslation(product.category)}
                  </span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-on-background mb-3 group-hover:text-brand-red transition-colors">
                  {t(`products.${product.id}.name`)}
                </h3>
                <p className="text-secondary text-sm mb-6 line-clamp-3">
                  {t(`products.${product.id}.description`)}
                </p>
                <div className="mt-auto pt-6 border-t border-gray-50 flex justify-between items-center">
                  <Link 
                    to={`/product/${product.id}`}
                    className="text-primary font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all"
                  >
                    {t('catalog.viewDetails')} <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
               <Search size={32} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-on-background mb-2">{t('catalog.noProducts.title')}</h3>
            <p className="text-secondary text-sm">{t('catalog.noProducts.desc')}</p>
            <button 
              onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
              className="mt-6 text-brand-red font-bold text-sm hover:underline"
            >
              {t('catalog.noProducts.clear')}
            </button>
          </div>
        )}
        </AnimatePresence>
        </div>

        {/* Categories Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 md:mt-32"
        >
           <div className="bg-on-background rounded-3xl p-8 md:p-16 text-white overflow-hidden relative shadow-2xl">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative z-10 max-w-2xl"
              >
                <div className="text-brand-red text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-4">{t('catalog.partnerSection.tag')}</div>
                <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight leading-tight">{t('catalog.partnerSection.title')}</h2>
                <p className="text-white/60 mb-10 text-sm md:text-base leading-relaxed">
                  {t('catalog.partnerSection.desc')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact" className="bg-brand-red text-white font-black px-8 py-4 rounded-xl hover:shadow-xl hover:brightness-110 transition-all text-center">
                    {t('catalog.partnerSection.bulkBtn')}
                  </Link>
                  <Link to="/contact" className="border-2 border-white/20 hover:bg-white/10 text-white font-black px-8 py-4 rounded-xl transition-all text-center">
                    {t('catalog.partnerSection.sampleBtn')}
                  </Link>
                </div>
              </motion.div>
              <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-brand-red/10 skew-x-12 translate-x-20 hidden md:block"></div>
           </div>
        </motion.section>
      </div>
    </div>
  );
}

import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { products } from "../data";
import { 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight,
  Star, 
  Info, 
  Flame, 
  Scale,
  Quote,
  Eye,
  Loader2,
  MessageSquare,
  Send
} from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const SkeletonLoader = ({ t }: { t: any }) => (
  <div className="pt-20 bg-background min-h-screen">
    {/* Skeleton Hero */}
    <div className="h-[400px] md:h-[600px] w-full bg-on-background/5 animate-pulse relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]" />
      <div className="absolute inset-0 flex flex-col justify-center items-center gap-6 px-8">
        <div className="h-4 w-48 bg-white/10 rounded-full" />
        <div className="h-16 w-full max-w-2xl bg-white/10 rounded-xl" />
        <div className="h-6 w-full max-w-md bg-white/10 rounded-full" />
      </div>
      <div className="absolute bottom-8 left-8 right-8 overflow-hidden items-end">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {[1, 2, 3].map(i => <div key={i} className="w-16 h-16 md:w-20 md:h-20 shrink-0 bg-white/10 rounded-lg" />)}
        </div>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-16">
        <div className="space-y-6">
          <div className="h-8 w-48 bg-gray-100 rounded animate-pulse" />
          <div className="h-32 w-full bg-gray-50 rounded-xl animate-pulse" />
          <div className="h-48 w-full bg-gray-50 rounded-xl animate-pulse" />
        </div>
        <div className="space-y-6">
          <div className="h-8 w-48 bg-gray-100 rounded animate-pulse" />
          <div className="space-y-4">
             {[1, 2, 3].map(i => <div key={i} className="h-20 w-full bg-gray-50 rounded-xl animate-pulse" />)}
          </div>
        </div>
      </div>
      <div className="lg:col-span-1 space-y-8">
        <div className="h-[500px] w-full bg-on-background/5 rounded-xl animate-pulse" />
      </div>
    </div>
  </div>
);

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const product = id ? products[id] : null;
  const [activeImage, setActiveImage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [userRating, setUserRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const gallery = product?.gallery || [product?.heroImage || ""];

  useEffect(() => {
    window.scrollTo(0, 0);
    // Simulate loading delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [id]);

  if (isLoading) {
    return <SkeletonLoader t={t} />;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20">
        <h2 className="text-2xl font-bold mb-4">{t('productDetail.notFound')}</h2>
        <Link to="/" className="text-primary font-semibold flex items-center gap-2">
          <ChevronLeft size={20} /> {t('productDetail.backToHome')}
        </Link>
      </div>
    );
  }

  const translatedName = t(`products.${product.id}.name`);
  const translatedTitle = t(`products.${product.id}.title`);
  const translatedDesc = t(`products.${product.id}.description`);
  const translatedIngredients = t(`products.${product.id}.ingredients`, { returnObjects: true }) as string[];
  const translatedUsage = t(`products.${product.id}.usageInstructions`, { returnObjects: true }) as string[];
  const translatedFacts = t(`products.${product.id}.nutritionalFacts`, { returnObjects: true }) as { label: string, value: string }[];

  const getCategoryTranslation = (cat: string) => {
    if (cat === "Baby Food") return t('products.categories.baby');
    if (cat === "Culinary") return t('products.categories.culinary');
    return cat;
  };

  return (
    <div className="pt-20 bg-background min-h-screen">
      {/* Hero Section / Gallery */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden bg-on-background">
        <AnimatePresence mode="wait">
          <motion.img 
            key={activeImage}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            src={gallery[activeImage]} 
            alt={translatedName}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-60 cursor-grab active:cursor-grabbing touch-none"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = Math.abs(offset.x) > 50 || Math.abs(velocity.x) > 500;
              if (swipe) {
                if (offset.x > 0) {
                  setActiveImage((prev) => (prev > 0 ? prev - 1 : gallery.length - 1));
                } else {
                  setActiveImage((prev) => (prev < gallery.length - 1 ? prev + 1 : 0));
                }
              }
            }}
          />
        </AnimatePresence>
        
        {/* Gallery Overlay Content */}
        <div className="absolute inset-0 flex flex-col justify-between pt-10 pb-8 px-4 md:px-8 max-w-7xl mx-auto z-10">
          <div className="text-center px-4">
            {/* Breadcrumbs */}
            <motion.nav 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap items-center justify-center gap-2 text-white/60 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6 md:mb-8"
            >
              <Link to="/" className="hover:text-white transition-colors">{t('nav.home')}</Link>
              <ChevronRight size={12} className="text-white/30" />
              <Link to="/catalog" className="hover:text-white transition-colors">Catalog</Link>
              <ChevronRight size={12} className="text-white/30" />
              <span className="text-white/90 truncate max-w-[150px] md:max-w-none">{translatedName}</span>
            </motion.nav>
            
            <Link to="/catalog" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 md:mb-6 transition-colors font-medium text-xs md:text-sm">
              <ChevronLeft size={16} /> {t('productDetail.backToCatalog')}
            </Link>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-6xl font-black text-white mb-2 md:mb-4 tracking-tight leading-tight"
            >
              {translatedTitle}
            </motion.h1>
            <p className="text-white/90 text-sm md:text-xl font-medium max-w-2xl mx-auto px-4 mb-6">
              {translatedName}
            </p>

            {/* Carousel Indicators (Dots) */}
            <div className="flex justify-center gap-2">
              {gallery.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeImage === i 
                      ? "w-8 bg-brand-red" 
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Gallery Thumbnails & Controls */}
          <div className="flex flex-col md:flex-row justify-between items-end gap-4 md:gap-6 mt-auto">
            <div className="w-full md:w-auto flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {gallery.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImage === i ? "border-brand-red scale-105 shadow-xl" : "border-white/20 hover:border-white/50"
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" alt={`Thumb ${i}`} />
                  {activeImage === i && (
                    <div className="absolute inset-0 bg-brand-red/10 flex items-center justify-center">
                       <Eye size={16} className="text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
            
            <div className="flex gap-2 self-center md:self-end">
              <button 
                onClick={() => setActiveImage((prev) => (prev > 0 ? prev - 1 : gallery.length - 1))}
                className="w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all border border-white/10 active:scale-95"
              >
                <ChevronLeft size={20} className="md:w-6 md:h-6" />
              </button>
              <button 
                onClick={() => setActiveImage((prev) => (prev < gallery.length - 1 ? prev + 1 : 0))}
                className="w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all border border-white/10 active:scale-95"
              >
                <ChevronRight size={20} className="md:w-6 md:h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12 md:space-y-16">
          {/* Overview */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl md:text-2xl font-bold text-on-background mb-6 flex items-center gap-2">
              <Info className="text-brand-red" size={24} /> {t('productDetail.overview')}
            </h2>
            <p className="text-secondary text-sm md:text-lg leading-relaxed mb-8">
              {translatedDesc}
            </p>
            <div className="bg-surface-container-low p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="font-black mb-6 text-on-background text-sm md:text-base uppercase tracking-widest">{t('productDetail.keyIngredients')}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {translatedIngredients.map((ingredient, i) => (
                  <div key={i} className="flex items-center gap-3 text-secondary text-[13px] md:text-sm">
                    <CheckCircle2 size={18} className="text-brand-red shrink-0" />
                    {ingredient}
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Usage Instructions */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl md:text-2xl font-bold text-on-background mb-6 flex items-center gap-2">
              <Flame className="text-brand-red" size={24} /> {t('productDetail.usageInstructions')}
            </h2>
            <div className="space-y-4">
              {translatedUsage.map((instruction, i) => (
                <div key={i} className="flex gap-4 p-5 md:p-6 bg-white rounded-2xl shadow-sm border border-gray-50 group hover:bg-surface-container-low transition-colors">
                  <span className="text-2xl md:text-3xl font-black text-brand-red/10 group-hover:text-brand-red/20 transition-colors">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-secondary font-medium leading-relaxed text-[13px] md:text-base">
                    {instruction}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Testimonials */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl md:text-2xl font-bold text-on-background mb-8 flex items-center gap-2">
              <Quote className="text-brand-red" size={24} /> {t('productDetail.partnerStories')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {product.testimonials.map((testimonial, i) => (
                <div key={i} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-50 flex flex-col h-full hover:shadow-xl transition-all">
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map(n => <Star key={n} size={14} className="fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-secondary italic mb-8 flex-grow leading-relaxed text-[13px] md:text-base">
                    "{t(`products.${product.id}.testimonials.${i}`, testimonial.content)}"
                  </p>
                  <div className="flex items-center gap-4 pt-6 border-t border-gray-100 mt-auto">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-10 h-10 md:w-12 md:h-12 rounded-full grayscale hover:grayscale-0 transition-all cursor-pointer border border-gray-100" />
                    <div>
                      <div className="font-bold text-[13px] md:text-sm text-on-background">{testimonial.name}</div>
                      <div className="text-[9px] md:text-[10px] uppercase tracking-widest font-black text-brand-red">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Customer Reviews Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="pt-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <h2 className="text-xl md:text-2xl font-bold text-on-background flex items-center gap-2">
                <MessageSquare className="text-brand-red" size={24} /> {t('productDetail.customerReviews')}
              </h2>
              <div className="flex items-center gap-2 bg-brand-red/5 px-4 py-2 rounded-full w-fit">
                  <Star className="fill-yellow-400 text-yellow-400" size={14} />
                  <span className="font-black text-sm">4.9 / 5.0</span>
                  <span className="text-secondary text-[10px] px-1">(24 reviews)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-12">
              {/* Review Form */}
              <div className="md:col-span-2">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm md:sticky md:top-32">
                  <h3 className="font-black text-on-background mb-4 uppercase text-xs tracking-widest">{t('productDetail.shareExperience')}</h3>
                  <p className="text-[11px] text-secondary mb-6 leading-relaxed">{t('productDetail.feedbackHelper')}</p>
                  
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-secondary uppercase tracking-widest px-1">{t('productDetail.rating')}</label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                           <button 
                            key={star} 
                            type="button"
                            onClick={() => setUserRating(star)}
                            className={`${star <= userRating ? "text-yellow-400" : "text-gray-200"} hover:scale-110 transition-transform`}
                           >
                             <Star size={24} fill={star <= userRating ? "currentColor" : "none"} />
                           </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-secondary uppercase tracking-widest px-1 text-left block">{t('productDetail.displayName')}</label>
                      <input 
                        type="text" 
                        placeholder={t('productDetail.namePlaceholder')}
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-brand-red/5 transition-all outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-secondary uppercase tracking-widest px-1 text-left block">{t('productDetail.reviewComment')}</label>
                      <textarea 
                        rows={4}
                        placeholder={t('productDetail.reviewPlaceholder')}
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-4 focus:ring-brand-red/5 transition-all outline-none resize-none"
                      ></textarea>
                    </div>

                    <button className="w-full bg-on-background text-white py-4 rounded-xl font-black flex items-center justify-center gap-3 hover:bg-brand-red transition-all shadow-xl active:scale-95 text-sm uppercase tracking-widest">
                      {t('productDetail.submitReview')} <Send size={16} />
                    </button>
                  </form>
                </div>
              </div>

              {/* Reviews List */}
              <div className="md:col-span-3 space-y-4 md:space-y-6">
                {[
                  {
                    name: "Dr. Amanda Wick",
                    date: "2 days ago",
                    rating: 5,
                    comment: "As a pediatrician, I'm extremely picky about baby snacks. Kusuma Food's commitment to low sodium and organic ingredients is industry-leading. My own kids love the texture!",
                    verified: true
                  },
                  {
                    name: "Liam Henderson",
                    date: "1 week ago",
                    rating: 5,
                    comment: "The precision in their manufacturing is evident. Every pack delivers consistent taste and high nutritional value. Highly recommended for busy parents.",
                    verified: true
                  },
                  {
                    name: "Sophie Chen",
                    date: "2 weeks ago",
                    rating: 4,
                    comment: "Really impressed with the packaging quality and the prompt delivery. The ingredients list is clean, which is my top priority.",
                    verified: false
                  }
                ].map((review, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 bg-white rounded-2xl border border-gray-50 shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex gap-1 mb-2">
                          {Array.from({ length: review.rating }).map((_, idx) => (
                            <Star key={idx} size={14} className="fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-on-background">{review.name}</span>
                          {review.verified && (
                            <span className="text-[10px] bg-green-50 text-green-600 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                              <CheckCircle2 size={10} /> {t('productDetail.verified')}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">{review.date}</span>
                    </div>
                    <p className="text-secondary text-sm leading-relaxed">{review.comment}</p>
                  </motion.div>
                ))}
                
                <button className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-secondary text-sm font-bold hover:border-brand-red/30 hover:text-brand-red transition-all">
                  {t('productDetail.showMore')}
                </button>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Sidebar - Nutritional Facts */}
        <aside className="lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="sticky top-32 space-y-8"
          >
            <div className="bg-on-background text-white p-8 rounded-xl shadow-xl">
              <h2 className="text-xl font-bold mb-8 flex items-center gap-2 border-b border-white/20 pb-4">
                <Scale size={24} /> {t('productDetail.nutritionalFacts')}
              </h2>
              <div className="space-y-4">
                {translatedFacts.map((fact, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-white/10 last:border-0">
                    <span className="text-white/60 text-sm font-medium">{fact.label}</span>
                    <span className="font-bold">{fact.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-white/5 rounded-lg border border-white/10 italic text-[10px] text-white/40 text-center">
                {t('productDetail.dailyValueNote')}
              </div>
            </div>

            <div className="bg-brand-red text-white p-8 rounded-xl shadow-xl">
              <h3 className="text-lg font-bold mb-4">{t('productDetail.requestSampleTitle')}</h3>
              <p className="text-white/80 text-sm mb-6 leading-relaxed">
                {t('productDetail.requestSampleDesc')}
              </p>
              <button className="w-full bg-white text-brand-red font-bold py-3 rounded-lg hover:bg-gray-100 transition-colors">
                {t('productDetail.contactSales')}
              </button>
            </div>
          </motion.div>
        </aside>
      </div>
    </div>
  );
}

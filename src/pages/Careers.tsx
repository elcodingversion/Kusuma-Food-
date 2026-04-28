import { motion, AnimatePresence } from "motion/react";
import { 
  Briefcase, 
  Users, 
  Coffee, 
  Rocket, 
  Heart,
  Globe,
  ArrowRight,
  Search,
  MapPin,
  Clock,
  ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const jobs = [
  {
    id: 1,
    title: "Food Scientist (R&D)",
    type: "Full-time",
    location: "Jakarta HQ / Laboratory",
    desc: "Lead our sensory research lab to develop the next generation of 'Infant-Standard' snacks and industrial noodle profiles. Requires background in food engineering.",
    department: "R&D",
    requirements: ["Masters in Food Science", "3+ years in product development", "Expertise in sensory analysis"]
  },
  {
    id: 2,
    title: "Operations Manager",
    type: "Full-time",
    location: "Jakarta HQ / Industrial Site",
    desc: "Oversee global supply chain logistics and manufacturing efficiency at our primary production facility. Driving the scale-up of our industrial B2B lines.",
    department: "Operations",
    requirements: ["Operations Management degree", "Supply chain expertise", "Experience with ISO/HACCP"]
  },
  {
    id: 3,
    title: "Marketing Specialist",
    type: "Hybrid",
    location: "Jakarta / Remote",
    desc: "Drive brand positioning for our infant nutrition lines and manage strategic partnerships with regional F&B consultants.",
    department: "Marketing",
    requirements: ["Brand management experience", "Digital marketing proficiency", "Strong communication skills"]
  }
];

export default function Careers() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-20 bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-on-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 items-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
              Build the Future of <br/>
              <span className="text-brand-red">Sustainable Nutrition.</span>
            </h1>
            <p className="text-white/70 text-sm md:text-xl font-medium max-w-xl leading-relaxed">
              Join a team where industrial engineering meets artisanal culinary art. We're looking for thinkers, makers, and innovators.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="aspect-square bg-brand-red/10 rounded-3xl absolute -inset-4 -rotate-6"></div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop" 
              alt="Collaboration" 
              className="rounded-2xl soft-shadow relative z-10 object-cover aspect-square"
            />
          </motion.div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-brand-red/5 skew-x-12 translate-x-20"></div>
      </section>

      {/* Culture Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-black text-on-background mb-4">Our Culture</h2>
            <p className="text-secondary max-w-2xl mx-auto text-sm md:text-base">
              At Kusuma Food, we foster an environment of radical transparency, scientific curiosity, and culinary passion.
            </p>
          </div>
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          >
            {[
              { 
                icon: Rocket, 
                title: "Innovation-First", 
                desc: "We encourage 'safe-to-fail' experimentation in our labs to push the boundaries of texture and flavor." 
              },
              { 
                icon: Users, 
                title: "Radical Inclusion", 
                desc: "Great ideas can come from any department. We maintain a flat structure to promote open dialogue." 
              },
              { 
                icon: Heart, 
                title: "Purpose-Driven", 
                desc: "Everything we build supports global nutritional health, from early childhood to industrial kitchens." 
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
                }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="p-8 bg-white rounded-2xl soft-shadow border border-gray-50 text-center group hover:border-brand-red/30 transition-all cursor-default"
              >
                <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-red group-hover:text-white group-hover:rotate-12 transition-all duration-300">
                  <item.icon size={28} />
                </div>
                <h4 className="font-bold text-on-background mb-3 group-hover:text-brand-red transition-colors">{item.title}</h4>
                <p className="text-sm text-secondary leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-16 md:py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-xl w-full text-left">
              <div className="flex items-center gap-2 text-brand-red font-black uppercase tracking-widest text-[10px] md:text-xs mb-4">
                 <Briefcase size={16} /> Opportunity Nexus
              </div>
              <h2 className="text-2xl md:text-4xl font-black text-on-background tracking-tight">Open Positions</h2>
            </div>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search positions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-gray-100 rounded-xl px-12 py-3 md:py-4 text-sm focus:outline-none focus:border-brand-red focus:ring-4 focus:ring-brand-red/5 transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job, i) => (
                  <motion.div 
                    key={job.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ 
                      y: -8, 
                      borderColor: "rgba(220, 38, 38, 0.4)",
                      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                    }}
                    transition={{ 
                      layout: { duration: 0.3 },
                      y: { type: "spring", stiffness: 300, damping: 20 }
                    }}
                    className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 soft-shadow transition-colors group cursor-pointer">
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      <div className="flex-grow">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <span className="text-[10px] font-bold text-brand-red bg-brand-red/5 px-3 py-1 rounded-full uppercase tracking-wider">
                            {job.department}
                          </span>
                          <span className="text-[10px] font-bold text-secondary bg-gray-100 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                            <Clock size={10} /> {job.type}
                          </span>
                          <span className="text-[10px] font-bold text-secondary bg-gray-100 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                            <MapPin size={10} /> {job.location}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-on-background mb-3 group-hover:text-brand-red transition-colors">{job.title}</h3>
                        <p className="text-secondary text-sm mb-6 max-w-2xl leading-relaxed">{job.desc}</p>
                        
                        <div className="flex flex-wrap gap-x-6 gap-y-2">
                          {job.requirements.map((req, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-secondary/70">
                               <div className="w-1.5 h-1.5 bg-brand-red/40 rounded-full"></div>
                               {req}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col md:flex-row items-center shrink-0">
                        <button className="w-full md:w-auto bg-on-background text-white px-8 md:px-10 py-4 rounded-xl font-black text-sm flex items-center justify-center gap-3 hover:translate-y-[-2px] hover:shadow-xl transition-all shadow-lg active:scale-95 group-hover:bg-brand-red shadow-brand-red/5">
                          Apply Now <ArrowRight size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white p-16 rounded-3xl border border-dashed border-gray-200 text-center"
                >
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search className="text-gray-300" size={32} />
                  </div>
                  <h4 className="text-lg font-bold text-on-background mb-2">No matching positions found</h4>
                  <p className="text-secondary text-sm mb-8">Try adjusting your search criteria or join our talent pool for future updates.</p>
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="text-brand-red font-bold text-sm hover:underline"
                  >
                    Clear Search
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.div className="mt-12 text-center p-12 bg-white/50 backdrop-blur-sm rounded-3xl border border-gray-100 flex flex-col items-center">
             <div className="flex items-center gap-1 text-primary font-bold text-sm mb-4">
                <Coffee size={18} /> None of these fit?
             </div>
             <p className="text-secondary text-sm mb-8 max-w-md mx-auto">
               We're always looking for exceptional talent to join our industrial nutrition revolution. Join our talent pool to be notified of new openings.
             </p>
             <button className="bg-brand-red text-white py-3 px-12 rounded-lg font-bold text-sm hover:brightness-110 transition-all shadow-lg">
                Join our Talent Pool
             </button>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-4xl font-black text-on-background mb-8 tracking-tight">Beyond the Salary</h2>
            <div className="space-y-4 md:space-y-6">
              {[
                "Comprehensive Health & Wellness Coverage",
                "Professional Development & Education Stipends",
                "State-of-the-art Test Kitchen Access",
                "Flexible Working Hours & Hybrid Models",
                "Annual Team Innovation Retreats"
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 text-secondary text-sm md:text-base font-medium">
                  <div className="w-2 h-2 bg-brand-red rounded-full shrink-0"></div>
                  {benefit}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-on-background p-8 md:p-12 rounded-3xl text-white relative overflow-hidden shadow-2xl"
          >
            <div className="relative z-10">
              <h3 className="text-xl md:text-2xl font-black mb-6 italic leading-relaxed">"Working here is like being in a culinary rocket ship."</h3>
              <p className="text-white/50 text-sm mb-8 font-medium">
                - Senior Product Engineer, R&D Department
              </p>
              <Link to="/about" className="inline-flex items-center gap-2 text-brand-red font-black text-sm hover:translate-x-1 transition-transform">
                Meet the Leadership Team <ArrowRight size={18} />
              </Link>
            </div>
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-red/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}


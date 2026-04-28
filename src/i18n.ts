import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        businessUnits: 'Business Units',
        products: 'Products',
        industry: 'Industry',
        about: 'About Us',
        careers: 'Careers',
        contact: 'Contact',
        partner: 'Partner With Us'
      },
      hero: {
        title: 'Nutritional Engineering for the Next Generation.',
        subtitle: 'From medical-grade infant snacks to high-performance industrial culinary bases. We define the benchmark of safety and scale.',
        explore: 'Explore Products',
        story: 'Our Manufacturing Story'
      },
      footer: {
        tagline: 'Delivering "Infant-Standard" safety and premium culinary nutrition to the world since 2004.',
        quickLinks: 'Quick Links',
        sustainability: 'Sustainability',
        sustainabilityQuote: '"Our commitment to zero-waste and local sourcing is at the heart of our industrial chain."',
        rights: '© 2024 Kusuma Food. Delivering Excellence in Global Food Production.'
      },
      home: {
        about: {
          tag: 'Our Heritage',
          title: 'Professional Culinary Overview',
          p1: 'Kusuma Food is a food industry entity focusing on high-quality modern healthy snacks (CV Kusuma Food Indonesia) and flavorful noodle products for culinary businesses.',
          p2: 'Our dual expertise allows us to maintain the highest safety standards for infant nutrition while pushing the boundaries of flavor and texture in the professional F&B sector.'
        },
        business: {
          title: 'Our Specialized Business Units',
          subtitle: 'Scalable manufacturing precision for diverse consumer landscapes.',
          viewDetail: 'View Detail Units',
          baby: {
            title: 'Modern Healthy Snacks',
            desc: 'Safe, nutritious, and health-focused formulations designed for the most critical stages of early development.',
            organic: 'Organic Sourcing',
            zero: 'Zero Preservatives',
            learnMore: 'Learn More'
          },
          noodle: {
            title: 'Culinary Noodle Products',
            desc: 'A diverse variety of premium flavors and textures tailored specifically for F&B businesses and industrial kitchens.',
            custom: 'Custom Formulations',
            bulk: 'Bulk Supply Chains',
            viewSolutions: 'View Solutions'
          }
        },
        industry: {
          tag: 'Industry Benchmark',
          title: 'Securing the Global Supply Chain.',
          p1: 'We don\'t just manufacture food; we engineer culinary ecosystems. Our facilities are built on the backbone of "Infant-Standard" safety protocols, ensuring every gram of product meets rigorous global certifications.',
          stat1: 'Global Partners',
          stat2: 'Standard Compliance',
          stat3: 'Daily Capacity'
        },
        portfolio: {
          tag: 'Highlights',
          title: 'Featured Portfolio',
          viewAll: 'View Full Catalog',
          noodleTitle: 'Signature Craft Noodles',
          babyTitle: 'Modern Healthy Snack Series',
          retailTitle: 'Industrial City Mie Pack'
        },
        industryRole: {
          tag: 'Value Chain',
          title: 'Our Strategic Industry Role',
          roles: [
            { step: '01', title: 'Manufacturer', desc: 'Advanced production facilities with global quality certification and high-volume capacity.' },
            { step: '02', title: 'Distributor & Supplier', desc: 'Reliable logistic networks ensuring product freshness and on-time delivery worldwide.' },
            { step: '03', title: 'Industry Contributor', desc: 'Driving innovation through scientific R&D and sustainable food production practices.' }
          ]
        },
        credibility: {
          qTitle: 'Quality Standards',
          qDesc: 'Strict ISO 22000 & BPOM & Halal certifications across all manufacturing lines ensuring safety.',
          iTitle: 'Industry Presence',
          iDesc: 'A trusted distribution partner for regional and global food service enterprises for over 20 years.',
          pTitle: 'Professional Operations',
          pDesc: 'Scalable production logic for small startups to large franchises with high-efficiency automation.'
        },
        contact: {
          title: 'Partner With Us',
          subtitle: 'Interested in distributing our products or sourcing for your culinary business? Let\'s discuss a professional collaboration.',
          emailLabel: 'Corporate Email',
          hqLabel: 'Headquarters',
          firstName: 'First Name',
          lastName: 'Last Name',
          businessEmail: 'Business Email',
          inquiryType: 'Inquiry Type',
          message: 'Message',
          send: 'Send Inquiry'
        }
      },
      aboutPage: {
        hero: {
          title: 'Nourishing Growth,',
          span: 'Engineering Taste.',
          subtitle: 'Kusuma Food stands at the intersection of infant safety and industrial culinary performance.'
        },
        history: {
          tag: 'Our History',
          title: 'From Local Roots to Global Standards',
          p1: 'Kusuma Food began with a singular focus: to bridge the gap between high-volume food production and artisanal quality. We recognized that the industrial food sector often sacrificed flavor for scale, and the infant nutrition sector often lacked modern culinary innovation.',
          p2: 'By establishing CV Kusuma Food Indonesia, we pioneered safety-first manufacturing processes for baby and toddler snacks that don\'t compromise on nutritional integrity.'
        },
        milestones: {
          m1: { title: 'Inception', desc: 'Kusuma Food established as a local culinary research lab.' },
          m2: { title: 'Modern Healthy Snack Division', desc: 'Launched CV Kusuma Food Indonesia focusing on modern healthy snacks.' },
          m3: { title: 'Industrial Pivot', desc: 'Expanded production to industrial-grade noodle solutions for B2B.' },
          m4: { title: 'Regional Expansion', desc: 'First international export and specialized F&B partnerships.' },
          m5: { title: 'Innovation Hub', desc: 'Established current HQ with state-of-the-art R&D facilities.' },
          m6: { title: 'Global Automation', desc: 'Upgraded production lines with AI-driven manufacturing tech.' },
          m7: { title: 'Sustainable Leadership', desc: 'Achieved zero-waste operations and expanded to 20+ countries.' }
        },
        leadership: {
          tag: 'Organizational Structure',
          title: 'Management & Human Capitals',
          subtitle: 'Our growth is driven by a multidisciplinary team of experts dedicated to the highest standards of food engineering and brand integrity.'
        },
        partners: {
          tag: 'Partner Ecosystem',
          title: 'Strategic Collaborations',
          btn: 'Partner with us'
        },
        mission: {
          title: 'Our Mission',
          desc: 'To democratize high-quality nutrition by providing safe, scientifically-backed food products that support development in early childhood and enhance the creative capabilities of the professional culinary world.'
        },
        vision: {
          title: 'Our Vision',
          desc: 'To become the global benchmark for dual-purpose food manufacturing—where the rigor of medical-grade infant safety meets the imaginative speed of the modern industrial kitchen.'
        },
        values: {
          title: 'Core Values',
          v1: { title: 'Safety First', desc: 'Our "Infant-Standard" protocol applies to every product line, ensuring zero contaminants.' },
          v2: { title: 'Nutritional Integrity', desc: 'We prioritize whole-food sources and organic ingredients over synthetic shortcuts.' },
          v3: { title: 'Partner Prosperity', desc: 'Your growth is ours. We provide the consistency you need to scale your business.' },
          v4: { title: 'Innovation', desc: 'R&D is our engine. We constantly refine textures and flavor profiles for the modern palate.' }
        },
        cta: {
          title: 'Ready to grow with us?',
          explore: 'Explore Our Products',
          contact: 'Contact Our Team'
        }
      },
      catalog: {
        title: 'Full Product Catalog',
        subtitle: 'Explore our complete range of premium nutrition and culinary solutions, from modern healthy snacks to industrial-grade noodle products.',
        searchPlaceholder: 'Search products...',
        filterLabel: 'Filter:',
        noProducts: {
          title: 'No products found',
          desc: 'We couldn\'t find any products matching your criteria.',
          clear: 'Clear all filters'
        },
        partnerSection: {
          tag: 'Industrial Solutions',
          title: 'Partner with Kusuma.',
          desc: 'We provide scalable solutions for F&B businesses, from custom formulations to bulk supply chain management. Let\'s build the future of food together.',
          bulkBtn: 'Inquire for Bulk',
          sampleBtn: 'Request Samples'
        },
        viewDetails: 'View Details'
      },
      products: {
        categories: {
          all: 'All',
          baby: 'Snack Modern Sehat',
          culinary: 'Culinary'
        },
        'baby-snacks': {
                    testimonials: ['Kusuma\'s modern healthy snacks are a game-changer. The ingredient profile is exceptionally clean, and the texture is perfect for self-feeding development.', 'My toddler loves these! I feel so much better knowing there\'s no added sugar or artificial junk. Highly recommended.'],
          name: 'Modern Healthy Snacks',
          title: 'Modern Healthy Snack Series',
          description: 'Our Modern Healthy Snack series is meticulously crafted for the most delicate developmental stages. We prioritize clean labels, organic ingredients, and zero preservatives to ensure your little ones get only the best nutrition.',
          ingredients: [
            'Organic Brown Rice',
            'Organic Sweet Potato',
            'Organic Banana Puree',
            'Calcium Carbonate',
            'Iron (Ferrous Fumarate)',
            'Vitamin B1 (Thiamin Hydrochoride)'
          ],
          usageInstructions: [
            'Suitable for infants from 6 months onwards.',
            'Ensure your baby is seated in an upright position.',
            'Monitor your baby while they are eating.',
            'Store in a cool, dry place. Reseal after opening to maintain crunchiness.'
          ],
          nutritionalFacts: [
            { label: 'Calories', value: '60 kcal' },
            { label: 'Total Fat', value: '0.5g' },
            { label: 'Sodium', value: '5mg' },
            { label: 'Total Carbohydrate', value: '12g' },
            { label: 'Dietary Fiber', value: '1g' },
            { label: 'Total Sugars', value: '2g' },
            { label: 'Protein', value: '1g' }
          ]
        },
        'culinary-noodles': {
                    testimonials: ['Consistency is everything in a high-volume restaurant. Kusuma\'s noodles deliver the same perfect texture every single time. Remarkable quality control.', 'The broth absorption characteristics of these noodles are superior to any industrial brand I\'ve tested. A must-have for professional ramen shops.'],
          name: 'Culinary Noodle Products',
          title: 'Culinary Noodle Products',
          description: 'Designed for the demanding environment of professional kitchens, our noodles provide consistent bite, excellent broth retention, and high heat stability. We use premium flour blends to achieve the perfect "koshi" (chewiness).',
          ingredients: [
            'Premium High-Protein Wheat Flour',
            'Alkaline Water (Kansui)',
            'Sea Salt',
            'Fresh Eggs (for Egg Noodle variety)',
            'Tapioca Starch (for texture stability)'
          ],
          usageInstructions: [
            'Boil in high water volume (at least 1 liter per 100g of noodles).',
            'Boiling time: 1 minute 30 seconds for al dente, 2 minutes for soft.',
            'Rinse with cold water immediately after boiling to stop the cooking process (optional, depending on dish).',
            'Specifically formulated to hold up in hot broth for up to 20 minutes without becoming soggy.'
          ],
          nutritionalFacts: [
            { label: 'Calories', value: '190 kcal' },
            { label: 'Total Fat', value: '1.5g' },
            { label: 'Sodium', value: '320mg' },
            { label: 'Total Carbohydrate', value: '38g' },
            { label: 'Dietary Fiber', value: '2g' },
            { label: 'Protein', value: '7g' }
          ]
        },
        'city-mie-ketoprak': {
                    testimonials: ['The balance of the peanut reduction with the alkaline noodle bite is masterclass. It honors the Jakarta roots while meeting Tokyo standards. Truly an \'Approved Special\' creation.', 'A daring creation that actually works. City Mie Ketoprak has redefined what \'industrial\' food can taste like. It\'s high culinary art in a scalable format.'],
          name: 'City Mie Ketoprak',
          title: 'Best Seller: City Mie Ketoprak',
          description: 'Our #1 best-selling product. City Mie Ketoprak is a revolutionary dish that brings together the rich, earthy flavors of traditional Jakarta Ketoprak with the refined texture of artisanal Japanese-style noodles. Approved and highly recommended by elite culinary masters.',
          ingredients: [
            'Artisanal Semi-Thick Wheat Noodles',
            'Kusuma Signature Peanut Reduction',
            'Fermented Soy Cake (Tempeh) Extract',
            'Fried Tofu Essence',
            'Garlic-Infused Sweet Soy Glaze',
            'Crispy Shallot Garnish'
          ],
          usageInstructions: [
            'Flash-boil noodles for exactly 45 seconds.',
            'Toss immediately with the provided room-temperature peanut reduction.',
            'Garnish with fresh beansprouts and a squeeze of lime for maximum authenticity.',
            'Best served as a dry noodle dish with a side of clear vegetable broth.'
          ],
          nutritionalFacts: [
            { label: 'Calories', value: '310 kcal' },
            { label: 'Total Fat', value: '12g' },
            { label: 'Sodium', value: '480mg' },
            { label: 'Total Carbohydrate', value: '42g' },
            { label: 'Protein', value: '9g' }
          ]
        }
      },
      productDetail: {
        notFound: 'Product not found',
        backToHome: 'Back to Home',
        backToCatalog: 'Back to Catalog',
        overview: 'Overview',
        keyIngredients: 'Key Ingredients',
        usageInstructions: 'Usage Instructions',
        partnerStories: 'Partner & Customer Stories',
        customerReviews: 'Customer Reviews',
        shareExperience: 'Share Your Experience',
        feedbackHelper: 'Your feedback helps us maintain our "Infant-Standard" quality and supports other customers.',
        rating: 'Rating',
        displayName: 'Display Name',
        reviewPlaceholder: 'How was the taste and texture?',
        namePlaceholder: 'e.g. Sarah Miller',
        submitReview: 'Submit Review',
        verified: 'Verified',
        reviewsLabel: '(24 reviews)',
        verifiedLabel: 'Verified Partner',
        reviewsList: [
          { name: "Dr. Amanda Wick", date: "2 days ago", rating: 5, comment: "As a pediatrician, I'm extremely picky about baby snacks. Kusuma Food's commitment to low sodium and organic ingredients is industry-leading. My own kids love the texture!", verified: true },
          { name: "Liam Henderson", date: "1 week ago", rating: 5, comment: "The precision in their manufacturing is evident. Every pack delivers consistent taste and high nutritional value. Highly recommended for busy parents.", verified: true },
          { name: "Sophie Chen", date: "2 weeks ago", rating: 4, comment: "Really impressed with the packaging quality and the prompt delivery. The ingredients list is clean, which is my top priority.", verified: false }
        ],
        showMore: 'Show More Reviews',
        nutritionalFacts: 'Nutritional Facts',
        dailyValueNote: '* Daily values may vary based on your individual needs.',
        requestSampleTitle: 'Request a Sample',
        requestSampleDesc: 'For B2B partners and high-volume culinary businesses, we offer complimentary sample packs for initial testing.',
        contactSales: 'Contact Sales'
      },
      contactPage: {
        hero: {
          tag: 'Get In Touch',
          title: 'Let\'s Start a Conversation.',
          subtitle: 'Whether you\'re looking for B2B partnerships, industrial supply solutions, or have questions about our infant nutrition standards, our team is ready to assist.'
        },
        info: {
          title: 'Contact Information',
          phone: { label: 'Call Us', sub: 'Mon - Fri, 9am - 5pm' },
          email: { label: 'Email Support', sub: 'General Inquiries' },
          address: { label: 'Headquarters', sub: 'Jakarta Selatan, Indonesia' },
          globalPresence: 'Global Presence',
          export: 'International Export',
          logistics: '24/7 Logistics Monitoring',
          followUs: 'Follow Us'
        },
        form: {
          title: 'Send a Message',
          subtitle: 'Fill out the form below and our partnership team will reach out within 24 hours.',
          fullName: 'Full Name',
          email: 'Email Address',
          company: 'Company Name',
          inquiry: 'Inquiry Type',
          message: 'Your Message',
          placeholderCompany: 'Optional',
          placeholderMessage: 'Tell us about your project or inquiry...',
          types: {
            industrial: 'Industrial Partnership',
            baby: 'Modern Healthy Snacks Distribution',
            media: 'Media & PR',
            career: 'Career Inquiry'
          },
          send: 'Send Inquiry'
        },
        map: {
          placeholder: 'Interactive Map Placeholder',
          visit: 'Visit Our Factory',
          desc: 'Experience our \'Infant-Standard\' manufacturing process first-hand. Visits available via scheduled appointment only.',
          schedule: 'Schedule Tour'
        }
      },
      industryPage: {
        hero: {
          tag: 'Global Industrial Impact',
          title: 'Powering the Global',
          titleSpan: 'Food Supply Chain.',
          subtitle: 'Kusuma Food operates at the nexus of high-volume efficiency and rigorous safety standards, serving as a primary engine for regional and international food service.'
        },
        stats: {
          s1: { label: 'Daily Output', value: '50+ Tons' },
          s2: { label: 'Export Markets', value: '12 Countries' },
          s3: { label: 'B2B Partners', value: '200+' },
          s4: { label: 'Quality Pass Rate', value: '99.9%' }
        },
        manufacturing: {
          tag: 'Advanced Manufacturing',
          title: 'Scalable Production Logic',
          desc: 'Our facilities represent the pinnacle of modern food engineering. We utilize automated production lines that ensure consistency in every batch, whether it\'s organic puffs for infants or artisanal-style noodles for high-volume ramen shops.',
          certs: [
            'ISO 22000 Certified',
            'HACCP Safety Standards',
            'Halal Assurance System',
            'GMP (Good Manufacturing Practices)'
          ]
        },
        logistics: {
          title: 'The Global Distribution Nexus',
          l1: { title: 'Cold Chain Logistics', desc: 'Equipped with state-of-the-art temperature monitoring to ensure textural integrity from factory to kitchen.' },
          l2: { title: 'Domestic Network', desc: 'A wide-reaching distribution network covering all major industrial districts and culinary hubs.' },
          l3: { title: 'Rapid Response', desc: 'Just-in-time delivery systems designed for the fast-paced environment of professional F&B.' }
        },
        rd: {
          innovation: {
            title: 'Innovation & R&D',
            desc: 'Our food scientists constantly analyze moisture retention, protein binding, and sensory experience. This ensures that our industrial noodles stay \'al dente\' even in high-heat transport scenarios.',
            f1: 'Texture Engineering',
            f2: 'Flavor Encapsulation'
          },
          sustainability: {
            title: 'Sustainability Commitment',
            desc: 'We are transitioning our manufacturing plants to solar-hybrid systems and implementing zero-waste circular loops for our wheat processing by-products.',
            s1: 'Carbon Footprint',
            s2: 'Organic Sourcing'
          }
        },
        cta: {
          title: 'Elevate Your Food Business.',
          viewPortfolio: 'View Product Portfolio',
          inquire: 'Inquire for Partnership'
        }
      },
      careersPage: {
        jobs: [
          { id: 1, title: "Food Scientist (R&D)", type: "Full-time", location: "Jakarta HQ / Laboratory", desc: "Lead our sensory research lab to develop the next generation of 'Infant-Standard' snacks and industrial noodle profiles. Requires background in food engineering.", department: "R&D", requirements: ["Masters in Food Science", "3+ years in product development", "Expertise in sensory analysis"] },
          { id: 2, title: "Operations Manager", type: "Full-time", location: "Jakarta HQ / Industrial Site", desc: "Oversee global supply chain logistics and manufacturing efficiency at our primary production facility. Driving the scale-up of our industrial B2B lines.", department: "Operations", requirements: ["Operations Management degree", "Supply chain expertise", "Experience with ISO/HACCP"] },
          { id: 3, title: "Marketing Specialist", type: "Hybrid", location: "Jakarta / Remote", desc: "Drive brand positioning for our infant nutrition lines and manage strategic partnerships with regional F&B consultants.", department: "Marketing", requirements: ["Brand management experience", "Digital marketing proficiency", "Strong communication skills"] }
        ],
        hero: {
          title: 'Build the Future of',
          titleSpan: 'Sustainable Nutrition.',
          subtitle: 'Join a team where industrial engineering meets artisanal culinary art. We\'re looking for thinkers, makers, and innovators.'
        },
        culture: {
          title: 'Our Culture',
          subtitle: 'At Kusuma Food, we foster an environment of radical transparency, scientific curiosity, and culinary passion.',
          c1: { title: 'Innovation-First', desc: 'We encourage \'safe-to-fail\' experimentation in our labs to push the boundaries of texture and flavor.' },
          c2: { title: 'Radical Inclusion', desc: 'Great ideas can come from any department. We maintain a flat structure to promote open dialogue.' },
          c3: { title: 'Purpose-Driven', desc: 'Everything we build supports global nutritional health, from early childhood to industrial kitchens.' }
        },
        openings: {
          tag: 'Opportunity Nexus',
          title: 'Open Positions',
          searchPlaceholder: 'Search positions...',
          applyNow: 'Apply Now',
          noMatch: 'No matching positions found',
          noMatchDesc: 'Try adjusting your search criteria or join our talent pool for future updates.',
          clearSearch: 'Clear Search',
          noneFit: 'None of these fit?',
          poolDesc: 'We\'re always looking for exceptional talent to join our industrial nutrition revolution. Join our talent pool to be notified of new openings.',
          joinPool: 'Join our Talent Pool'
        },
        benefits: {
          title: 'Beyond the Salary',
          items: [
            'Comprehensive Health & Wellness Coverage',
            'Professional Development & Education Stipends',
            'State-of-the-art Test Kitchen Access',
            'Flexible Working Hours & Hybrid Models',
            'Annual Team Innovation Retreats'
          ],
          quote: '"Working here is like being in a culinary rocket ship."',
          quoteAuthor: '- Senior Product Engineer, R&D Department',
          meetTeam: 'Meet the Leadership Team'
        }
      },
      businessUnitsPage: {
        hero: {
          title: 'Our Core Specializations',
          subtitle: 'Dual manufacturing excellence catering to the delicate needs of early childhood and the high-speed demands of the culinary industry.'
        },
        units: {
          infant: {
            title: 'Healthy Modern Snack Division',
            subtitle: 'Safety-First Development',
            desc: 'CV Kusuma Food Indonesia specializes in the creation of organic, nutrient-dense snacks for infants and toddlers. Our approach is medical-grade, ensuring every bite supports healthy growth milestones.',
            f1: { title: 'Organic Sourcing', desc: '100% pesticide-free grains and fruits.' },
            f2: { title: 'Zero Contaminant', desc: 'Specialized clean-room manufacturing lines.' },
            f3: { title: 'Neuro-Support', desc: 'Formulas enriched with DHA and Iron.' }
          },
          culinary: {
            title: 'Culinary Innovation Division',
            subtitle: 'Professional-Grade Engineering',
            desc: 'Our industrial division partners with global F&B brands to engineer high-capacity noodle solutions. We focus on textural integrity, shelf-stability, and flavor-holding capabilities for commercial kitchens.',
            f1: { title: 'Bulk Efficiency', desc: 'Daily output exceeding 50 tons for large franchises.' },
            f2: { title: 'Texture R&D', desc: 'Proprietary \'Elastic-Bite\' hydration technology.' },
            f3: { title: 'Global Supply', desc: 'JIT delivery for international culinary networks.' }
          },
          explore: 'Explore Unit Catalog'
        },
        standard: {
          title: 'The Kusuma Standard',
          subtitle: 'Every business unit adheres to our universal Quality Assurance framework spanning medical-grade and industrial sectors.',
          s1: { title: 'Lab Verified', desc: 'Hourly testing for molecular consistency.' },
          s2: { title: 'Sensory R&D', desc: 'Scientific blind-tasting for palate optimization.' },
          s3: { title: 'Custom Logic', desc: 'Tailored manufacturing parameters per client.' },
          s4: { title: 'Traceability', desc: 'End-to-end batch tracking via IoT logs.' }
        },
        synergy: {
          title: 'Cross-Unit Synergy',
          desc: 'While our units serve vastly different audiences, they share a common R&D core. The safety protocols we develop for modern healthy snacks inform our industrial handling, while the culinary innovations in our noodle division allow us to create more flavorful, naturally-sourced snacks for children.',
          storyBtn: 'Our Manufacturing Story',
          b2bBtn: 'B2B Inquiry'
        }
      }
    }
  },
  id: {
    translation: {
      nav: {
        home: 'Beranda',
        businessUnits: 'Uni Bisnis',
        products: 'Produk',
        industry: 'Industri',
        about: 'Tentang Kami',
        careers: 'Karir',
        contact: 'Kontak',
        partner: 'Bekerja Sama'
      },
      hero: {
        title: 'Rekayasa Nutrisi untuk Generasi Mendatang.',
        subtitle: 'Dari snack modern sehat standar medis hingga basis kuliner industri performa tinggi. Kami mendefinisikan tolok ukur keamanan dan skala.',
        explore: 'Jelajahi Produk',
        story: 'Kisah Produksi Kami'
      },
      footer: {
        tagline: 'Menghadirkan keamanan "Standar-Bayi" dan nutrisi kuliner premium ke dunia sejak 2004.',
        quickLinks: 'Tautan Cepat',
        sustainability: 'Keberlanjutan',
        sustainabilityQuote: '"Komitmen kami terhadap nol limbah dan sumber daya lokal adalah inti dari rantai industri kami."',
        rights: '© 2024 Kusuma Food. Menghadirkan Keunggulan dalam Produksi Pangan Global.'
      },
      home: {
        about: {
          tag: 'Warisan Kami',
          title: 'Ikhtisar Kuliner Profesional',
          p1: 'Kusuma Food adalah entitas industri makanan yang berfokus pada snack modern sehat berkualitas tinggi (CV Kusuma Food Indonesia) dan produk mi yang kaya rasa untuk bisnis kuliner.',
          p2: 'Keahlian ganda kami memungkinkan kami mempertahankan standar keamanan tertinggi untuk nutrisi bayi sambil mendorong batasan rasa dan tekstur di sektor F&B profesional.'
        },
        business: {
          title: 'Unit Bisnis Spesialis Kami',
          subtitle: 'Presisi manufaktur yang dapat diskalakan untuk lanskap konsumen yang beragam.',
          viewDetail: 'Lihat Detail Unit',
          baby: {
            title: 'Snack Modern Sehat',
            desc: 'Formulasi yang aman, bergizi, dan fokus pada kesehatan yang dirancang untuk tahap paling kritis dalam perkembangan dini.',
            organic: 'Sumber Organik',
            zero: 'Tanpa Bahan Pengawet',
            learnMore: 'Pelajari Lebih Lanjut'
          },
          noodle: {
            title: 'Produk Mi Kuliner',
            desc: 'Berbagai variasi rasa dan tekstur premium yang dirancang khusus untuk bisnis F&B dan dapur industri.',
            custom: 'Formulasi Kustom',
            bulk: 'Rantai Pasokan Besar',
            viewSolutions: 'Lihat Solusi'
          }
        },
        industry: {
          tag: 'Tolok Ukur Industri',
          title: 'Mengamankan Rantai Pasokan Global.',
          p1: 'Kami tidak hanya memproduksi makanan; kami merekayasa ekosistem kuliner. Fasilitas kami dibangun di atas pilar protokol keamanan "Standar-Bayi", memastikan setiap gram produk memenuhi sertifikasi global yang ketat.',
          stat1: 'Mitra Global',
          stat2: 'Kepatuhan Standar',
          stat3: 'Kapasitas Harian'
        },
        testimonials: {
          title: 'Dipercayai oleh Para Pemimpin.',
          subtitle: 'Apa yang dikatakan mitra industri dan pemimpin kuliner kami tentang Kusuma Food.'
        },
        portfolio: {
          tag: 'Sorotan',
          title: 'Portofolio Pilihan',
          viewAll: 'Lihat Katalog Lengkap',
          noodleTitle: 'Mi Kriya Khas',
          babyTitle: 'Seri Snack Modern Sehat',
          retailTitle: 'Kemasan Mi Kota Industri'
        },
        industryRole: {
          tag: 'Rantai Nilai',
          title: 'Peran Strategis Industri Kami',
          roles: [
            { step: '01', title: 'Produsen', desc: 'Fasilitas produksi canggih dengan sertifikasi kualitas global dan kapasitas bervolume tinggi.' },
            { step: '02', title: 'Distributor & Pemasok', desc: 'Jaringan logistik andal yang memastikan kesegaran produk dan pengiriman tepat waktu di seluruh dunia.' },
            { step: '03', title: 'Kontributor Industri', desc: 'Mendorong inovasi melalui Litbang (R&D) ilmiah dan praktik produksi makanan berkelanjutan.' }
          ]
        },
        credibility: {
          qTitle: 'Standar Kualitas',
          qDesc: 'Sertifikasi ISO 22000 & BPOM & Halal yang ketat di semua jalur manufaktur memastikan keamanan.',
          iTitle: 'Kehadiran Industri',
          iDesc: 'Mitra distribusi tepercaya untuk perusahaan jasa makanan regional dan global selama lebih dari 20 tahun.',
          pTitle: 'Operasi Profesional',
          pDesc: 'Logika produksi yang dapat diskalakan untuk startup kecil hingga waralaba besar dengan otomasi efisiensi tinggi.'
        },
        contact: {
          title: 'Bekerja Sama dengan Kami',
          subtitle: 'Tertarik untuk mendistribusikan produk kami atau mencari sumber untuk bisnis kuliner Anda? Mari diskusikan kolaborasi profesional.',
          emailLabel: 'Email Korporat',
          hqLabel: 'Kantor Pusat',
          firstName: 'Nama Depan',
          lastName: 'Nama Belakang',
          businessEmail: 'Email Bisnis',
          inquiryType: 'Jenis Pertanyaan',
          message: 'Pesan',
          send: 'Kirim Pertanyaan'
        }
      },
      aboutPage: {
        hero: {
          title: 'Menumbuhkan Pertumbuhan,',
          span: 'Merekayasa Rasa.',
          subtitle: 'Kusuma Food berdiri di titik temu antara keamanan bayi dan kinerja kuliner industri.'
        },
        history: {
          tag: 'Sejarah Kami',
          title: 'Dari Akar Lokal ke Standar Global',
          p1: 'Kusuma Food bermula dengan satu fokus utama: menjembatani kesenjangan antara produksi pangan bervolume tinggi dan kualitas artisanal. Kami menyadari bahwa sektor pangan industri sering mengorbankan rasa demi skala, dan sektor snack modern sehat seringkali kurang dalam inovasi kuliner modern.',
          p2: 'Dengan mendirikan CV Kusuma Food Indonesia, kami memelopori proses manufaktur yang mengutamakan keselamatan untuk snack modern sehat yang tidak mengorbankan integritas nutrisi.'
        },
        milestones: {
          m1: { title: 'Awal Mula', desc: 'Kusuma Food didirikan sebagai laboratorium riset kuliner lokal.' },
          m2: { title: 'Divisi Snack Modern Sehat', desc: 'Meluncurkan CV Kusuma Food Indonesia yang berfokus pada snack modern sehat.' },
          m3: { title: 'Pivot Industri', desc: 'Memperluas produksi ke solusi mi tingkat industri untuk B2B.' },
          m4: { title: 'Ekspansi Regional', desc: 'Ekspor internasional pertama dan kemitraan F&B khusus.' },
          m5: { title: 'Pusat Inovasi', desc: 'Membangun kantor pusat saat ini dengan fasilitas R&D tercanggih.' },
          m6: { title: 'Otomatisasi Global', desc: 'Meningkatkan lini produksi dengan teknologi manufaktur berbasis AI.' },
          m7: { title: 'Kepemimpinan Berkelanjutan', desc: 'Mencapai operasi tanpa limbah dan berekspansi ke lebih dari 20 negara.' }
        },
        leadership: {
          tag: 'Struktur Organisasi',
          title: 'Manajemen & Modal Manusia',
          subtitle: 'Pertumbuhan kami didorong oleh tim ahli multidisiplin yang berdedikasi pada standar tertinggi teknik pangan dan integritas merek.'
        },
        partners: {
          tag: 'Ekosistem Mitra',
          title: 'Kolaborasi Strategis',
          btn: 'Bermitra dengan kami'
        },
        mission: {
          title: 'Misi Kami',
          desc: 'Demokratisasi nutrisi berkualitas tinggi dengan menyediakan produk pangan yang aman dan didukung secara ilmiah untuk mendukung perkembangan anak usia dini dan meningkatkan kemampuan kreatif dunia kuliner profesional.'
        },
        vision: {
          title: 'Visi Kami',
          desc: 'Menjadi tolok ukur global untuk manufaktur pangan multiguna—di mana ketatnya keamanan bayi standar medis bertemu dengan kecepatan imajinatif dapur industri modern.'
        },
        values: {
          title: 'Nilai-Nilai Utama',
          v1: { title: 'Keamanan Utama', desc: 'Protokol "Standar-Bayi" kami berlaku untuk setiap lini produk, memastikan nol kontaminan.' },
          v2: { title: 'Integritas Nutrisi', desc: 'Kami mengutamakan sumber makanan utuh dan bahan organik daripada jalan pintas sintetis.' },
          v3: { title: 'Kemakmuran Mitra', desc: 'Pertumbuhan Anda adalah milik kami. Kami menyediakan konsistensi yang Anda butuhkan untuk menskalakan bisnis Anda.' },
          v4: { title: 'Inovasi', desc: 'R&D adalah mesin kami. Kami terus menyempurnakan tekstur dan profil rasa untuk selera modern.' }
        },
        cta: {
          title: 'Siap berkembang bersama kami?',
          explore: 'Jelajahi Produk Kami',
          contact: 'Hubungi Tim Kami'
        }
      },
      catalog: {
        title: 'Katalog Produk Lengkap',
        subtitle: 'Jelajahi rangkaian lengkap nutrisi premium dan solusi kuliner kami, dari snack modern sehat hingga produk mi tingkat industri.',
        searchPlaceholder: 'Cari produk...',
        filterLabel: 'Filter:',
        noProducts: {
          title: 'Produk tidak ditemukan',
          desc: 'Kami tidak dapat menemukan produk yang sesuai dengan kriteria Anda.',
          clear: 'Hapus semua filter'
        },
        partnerSection: {
          tag: 'Solusi Industri',
          title: 'Bermitra dengan Kusuma.',
          desc: 'Kami menyediakan solusi terukur untuk bisnis F&B, dari formulasi khusus hingga manajemen rantai pasokan besar. Mari kita bangun masa depan pangan bersama.',
          bulkBtn: 'Pertanyaan untuk Grosir',
          sampleBtn: 'Minta Sampel'
        },
        viewDetails: 'Lihat Detail'
      },
      products: {
        categories: {
          all: 'Semua',
          baby: 'Snack Modern Sehat',
          culinary: 'Kuliner'
        },
        'baby-snacks': {
                    testimonials: ['Snack modern sehat Kusuma benar-benar luar biasa. Profil bahannya sangat bersih, dan teksturnya sempurna untuk perkembangan makan mandiri anak.', 'Anak balita saya sangat menyukai ini! Saya merasa jauh lebih tenang mengetahui tidak ada tambahan gula atau bahan buatan. Sangat direkomendasikan.'],
          name: 'Snack Modern Sehat',
          title: 'Seri Snack Modern Sehat',
          description: 'Seri Snack Modern Sehat kami dibuat dengan cermat untuk tahap perkembangan yang paling sensitif. Kami mengutamakan label bersih, bahan organik, dan nol pengawet untuk memastikan anak-anak mendapatkan nutrisi terbaik.',
          ingredients: [
            'Beras Merah Organik',
            'Ubi Manis Organik',
            'Pure Pisang Organik',
            'Kalsium Karbonat',
            'Zat Besi (Fero Fumarat)',
            'Vitamin B1 (Tiamin Hidroklorida)'
          ],
          usageInstructions: [
            'Cocok untuk bayi dari usia 6 bulan ke atas.',
            'Pastikan bayi Anda duduk dalam posisi tegak.',
            'Awasi bayi Anda saat mereka sedang makan.',
            'Simpan di tempat yang sejuk dan kering. Tutup kembali setelah dibuka untuk menjaga kerenyahan.'
          ],
          nutritionalFacts: [
            { label: 'Kalori', value: '60 kkal' },
            { label: 'Total Lemak', value: '0.5g' },
            { label: 'Natrium', value: '5mg' },
            { label: 'Total Karbohidrat', value: '12g' },
            { label: 'Serat Pangan', value: '1g' },
            { label: 'Gula Total', value: '2g' },
            { label: 'Protein', value: '1g' }
          ]
        },
        'culinary-noodles': {
                    testimonials: ['Konsistensi adalah segalanya di restoran berkapasitas tinggi. Mi Kusuma memberikan tekstur sempurna yang sama setiap saat. Kontrol kualitas yang luar biasa.', 'Karakteristik penyerapan kaldu dari mi ini lebih unggul dari merek industri mana pun yang pernah saya uji. Harus dimiliki oleh kedai ramen profesional.'],
          name: 'Produk Mi Kuliner',
          title: 'Produk Mi Kuliner',
          description: 'Dirancang untuk lingkungan dapur profesional yang menuntut, mi kami memberikan gigitan yang konsisten, retensi kaldu yang sangat baik, dan stabilitas panas yang tinggi. Kami menggunakan campuran tepung premium untuk mencapai "koshi" (kekenyalan) yang sempurna.',
          ingredients: [
            'Tepung Gandum Protein Tinggi Premium',
            'Air Alkali (Kansui)',
            'Garam Laut',
            'Telur Segar (untuk varian Mi Telur)',
            'Pati Tapioka (untuk stabilitas tekstur)'
          ],
          usageInstructions: [
            'Rebus dalam volume air tinggi (setidaknya 1 liter per 100g mi).',
            'Waktu rebus: 1 menit 30 detik untuk al dente, 2 menit untuk lembut.',
            'Bilas dengan air dingin segera setelah direbus untuk menghentikan proses memasak (opsional, tergantung hidangan).',
            'Diformulasikan khusus untuk bertahan dalam kaldu panas hingga 20 menit tanpa menjadi lembek.'
          ],
          nutritionalFacts: [
            { label: 'Kalori', value: '190 kkal' },
            { label: 'Total Lemak', value: '1.5g' },
            { label: 'Natrium', value: '320mg' },
            { label: 'Total Karbohidrat', value: '38g' },
            { label: 'Serat Pangan', value: '2g' },
            { label: 'Protein', value: '7g' }
          ]
        },
        'city-mie-ketoprak': {
                    testimonials: ['Keseimbangan saus kacang dengan gigitan mi alkali adalah kelas master. Ini menghormati akar Jakarta sekaligus memenuhi standar Tokyo. Benar-benar kreasi yang luar biasa.', 'Kreasi berani yang benar-benar berhasil. City Mie Ketoprak telah mendefinisikan ulang rasa makanan \'industri\'. Ini adalah seni kuliner tingkat tinggi dalam format yang dapat diskalakan.'],
          name: 'City Mie Ketoprak',
          title: 'Terlaris: City Mie Ketoprak',
          description: 'Produk terlaris nomor 1 kami. City Mie Ketoprak adalah perpaduan revolusioner yang menyatukan rasa tradisional Ketoprak Jakarta yang kaya dengan tekstur mi gaya Jepang artisanal yang halus. Disetujui dan sangat direkomendasikan oleh pakar kuliner elit.',
          ingredients: [
            'Mi Gandum Semi-Tebal Artisanal',
            'Reduksi Kacang Khas Kusuma',
            'Ekstrak Tempe Kedelai Fermentasi',
            'Esens Tahu Goreng',
            'Glaze Kecap Manis Beraroma Bawang Putih',
            'Garnish Bawang Merah Goreng'
          ],
          usageInstructions: [
            'Rebus cepat mi selama tepat 45 detik.',
            'Segera campur dengan reduksi kacang suhu ruangan yang disediakan.',
            'Hiasi dengan tauge segar dan perasan jeruk nipis untuk keaslian maksimal.',
            'Paling baik disajikan sebagai hidangan mi kering dengan pendamping kaldu sayur bening.'
          ],
          nutritionalFacts: [
            { label: 'Kalori', value: '310 kkal' },
            { label: 'Total Lemak', value: '12g' },
            { label: 'Natrium', value: '480mg' },
            { label: 'Total Karbohidrat', value: '42g' },
            { label: 'Protein', value: '9g' }
          ]
        }
      },
      productDetail: {
        notFound: 'Produk tidak ditemukan',
        backToHome: 'Kembali ke Beranda',
        backToCatalog: 'Kembali ke Katalog',
        overview: 'Ringkasan',
        keyIngredients: 'Bahan Utama',
        usageInstructions: 'Instruksi Penggunaan',
        partnerStories: 'Kisah Mitra & Pelanggan',
        customerReviews: 'Ulasan Pelanggan',
        shareExperience: 'Bagikan Pengalaman Anda',
        feedbackHelper: 'Masukan Anda membantu kami menjaga kualitas "Standar-Bayi" kami dan mendukung pelanggan lainnya.',
        rating: 'Penilaian',
        displayName: 'Nama Tampilan',
        reviewPlaceholder: 'Bagaimana rasa dan teksturnya?',
        namePlaceholder: 'mis. Sarah Miller',
        submitReview: 'Kirim Ulasan',
        verified: 'Terverifikasi',
        reviewsLabel: '(24 ulasan)',
        verifiedLabel: 'Mitra Terverifikasi',
        reviewsList: [
          { name: "Dr. Amanda Wick", date: "2 hari yang lalu", rating: 5, comment: "Sebagai dokter anak, saya sangat pemilih soal camilan. Komitmen Kusuma Food terhadap rendah natrium dan bahan organik adalah yang terdepan di industri. Anak-anak saya sendiri sangat menyukai teksturnya!", verified: true },
          { name: "Liam Henderson", date: "1 minggu yang lalu", rating: 5, comment: "Ketepatan dalam proses produksi mereka sangat jelas. Setiap kemasan memberikan rasa yang konsisten dan nilai gizi yang tinggi. Sangat direkomendasikan untuk orang tua yang sibuk.", verified: true },
          { name: "Sophie Chen", date: "2 minggu yang lalu", rating: 4, comment: "Sangat terkesan dengan kualitas kemasan dan pengiriman yang cepat. Daftar komposisinya bersih, yang merupakan prioritas utama saya.", verified: false }
        ],
        showMore: 'Lihat Lebih Banyak Ulasan',
        nutritionalFacts: 'Fakta Nutrisi',
        dailyValueNote: '* Angka kecukupan gizi harian dapat bervariasi berdasarkan kebutuhan individu Anda.',
        requestSampleTitle: 'Minta Sampel',
        requestSampleDesc: 'Untuk mitra B2B dan bisnis kuliner bervolume tinggi, kami menawarkan paket sampel gratis untuk pengujian awal.',
        contactSales: 'Hubungi Penjualan'
      },
      contactPage: {
        hero: {
          tag: 'Hubungi Kami',
          title: 'Mari Mulai Percakapan.',
          subtitle: 'Apakah Anda mencari kemitraan B2B, solusi pasokan industri, atau memiliki pertanyaan tentang standar nutrisi bayi kami, tim kami siap membantu.'
        },
        info: {
          title: 'Informasi Kontak',
          phone: { label: 'Telepon Kami', sub: 'Senin - Jumat, 09.00 - 17.00' },
          email: { label: 'Dukungan Email', sub: 'Pertanyaan Umum' },
          address: { label: 'Kantor Pusat', sub: 'Jakarta Selatan, Indonesia' },
          globalPresence: 'Kehadiran Global',
          export: 'Ekspor Internasional',
          logistics: 'Pemantauan Logistik 24/7',
          followUs: 'Ikuti Kami'
        },
        form: {
          title: 'Kirim Pesan',
          subtitle: 'Isi formulir di bawah ini dan tim kemitraan kami akan menghubungi Anda dalam waktu 24 jam.',
          fullName: 'Nama Lengkap',
          email: 'Alamat Email',
          company: 'Nama Perusahaan',
          inquiry: 'Jenis Pertanyaan',
          message: 'Pesan Anda',
          placeholderCompany: 'Opsional',
          placeholderMessage: 'Ceritakan kepada kami tentang proyek atau pertanyaan Anda...',
          types: {
            industrial: 'Kemitraan Industri',
            baby: 'Distribusi Snack Modern Sehat',
            media: 'Media & PR',
            career: 'Pertanyaan Karir'
          },
          send: 'Kirim Pertanyaan'
        },
        map: {
          placeholder: 'Placeholder Peta Interaktif',
          visit: 'Kunjungi Pabrik Kami',
          desc: 'Rasakan langsung proses manufaktur \'Standar-Bayi\' kami. Kunjungan hanya tersedia melalui janji temu yang dijadwalkal.',
          schedule: 'Jadwalkan Tur'
        }
      },
      industryPage: {
        hero: {
          tag: 'Dampak Industri Global',
          title: 'Menggerakkan',
          titleSpan: 'Rantai Pasok Pangan Global.',
          subtitle: 'Kusuma Food beroperasi pada titik temu antara efisiensi volume tinggi dan standar keselamatan yang ketat, berfungsi sebagai mesin utama untuk layanan makanan regional dan internasional.'
        },
        stats: {
          s1: { label: 'Output Harian', value: '50+ Ton' },
          s2: { label: 'Pasar Ekspor', value: '12 Negara' },
          s3: { label: 'Mitra B2B', value: '200+' },
          s4: { label: 'Tingkat Lulus Kualitas', value: '99.9%' }
        },
        manufacturing: {
          tag: 'Manufaktur Maju',
          title: 'Logika Produksi Terukur',
          desc: 'Fasilitas kami mewakili puncak rekayasa pangan modern. Kami menggunakan jalur produksi otomatis yang memastikan konsistensi dalam setiap batch, baik itu camilan organik untuk bayi maupun mi gaya artisanal untuk kedai ramen bervolume tinggi.',
          certs: [
            'Bersertifikat ISO 22000',
            'Standar Keamanan HACCP',
            'Sistem Jaminan Halal',
            'GMP (Praktik Manufaktur yang Baik)'
          ]
        },
        logistics: {
          title: 'Pusat Distribusi Global',
          l1: { title: 'Logistik Rantai Dingin', desc: 'Dilengkapi dengan pemantauan suhu tercanggih untuk memastikan integritas tekstur dari pabrik ke dapur.' },
          l2: { title: 'Jaringan Domestik', desc: 'Jaringan distribusi luas yang mencakup seluruh distrik industri utama dan pusat kuliner.' },
          l3: { title: 'Respon Cepat', desc: 'Sistem pengiriman tepat waktu yang dirancang untuk lingkungan F&B profesional yang serba cepat.' }
        },
        rd: {
          innovation: {
            title: 'Inovasi & R&D',
            desc: 'Ilmuwan pangan kami terus menganalisis retensi kelembapan, pengikatan protein, dan pengalaman sensorik. Ini memastikan mi industri kami tetap \'al dente\' bahkan dalam skenario transportasi suhu tinggi.',
            f1: 'Rekayasa Tekstur',
            f2: 'Enkapsulasi Rasa'
          },
          sustainability: {
            title: 'Komitmen Keberlanjutan',
            desc: 'Kami sedang mentransisikan pabrik kami ke sistem hibrida-surya dan mengimplementasikan putaran sirkular tanpa limbah untuk produk sampingan pemrosesan gandum kami.',
            s1: 'Jejak Karbon',
            s2: 'Sumber Organik'
          }
        },
        cta: {
          title: 'Tingkatkan Bisnis Makanan Anda.',
          viewPortfolio: 'Lihat Portofolio Produk',
          inquire: 'Pertanyaan untuk Kemitraan'
        }
      },
      careersPage: {
        jobs: [
          { id: 1, title: "Ilmuwan Pangan (R&D)", type: "Penuh Waktu", location: "Kantor Pusat Jakarta / Laboratorium", desc: "Pimpin lab penelitian sensorik kami untuk mengembangkan camilan 'Standar-Bayi' generasi berikutnya dan profil mi industri. Membutuhkan latar belakang di bidang teknik pangan.", department: "R&D", requirements: ["Magister Ilmu Pangan", "3+ tahun pengalaman pengembangan produk", "Keahlian dalam analisis sensorik"] },
          { id: 2, title: "Manajer Operasional", type: "Penuh Waktu", location: "Kantor Pusat Jakarta / Pabrik", desc: "Awasi logistik rantai pasokan global dan efisiensi manufaktur di fasilitas produksi utama kami. Mendorong peningkatan skala lini industri B2B kami.", department: "Operasional", requirements: ["Gelar Manajemen Operasional", "Keahlian rantai pasokan", "Pengalaman dengan ISO/HACCP"] },
          { id: 3, title: "Spesialis Pemasaran", type: "Hibrida", location: "Jakarta / Jarak Jauh", desc: "Dorong posisi merek untuk lini nutrisi bayi kami dan kelola kemitraan strategis dengan konsultan F&B regional.", department: "Pemasaran", requirements: ["Pengalaman manajemen merek", "Keahlian pemasaran digital", "Keterampilan komunikasi yang kuat"] }
        ],
        hero: {
          title: 'Bangun Masa Depan',
          titleSpan: 'Nutrisi Berkelanjutan.',
          subtitle: 'Bergabunglah dengan tim di mana rekayasa industri bertemu dengan seni kuliner artisanal. Kami mencari pemikir, pembuat, dan inovator.'
        },
        culture: {
          title: 'Budaya Kami',
          subtitle: 'Di Kusuma Food, kami menumbuhkan lingkungan dengan transparansi radikal, rasa ingin tahu ilmiah, dan hasrat kuliner.',
          c1: { title: 'Mengutamakan Inovasi', desc: 'Kami mendorong eksperimen \'aman untuk gagal\' di laboratorium kami untuk menembus batas tekstur dan rasa.' },
          c2: { title: 'Inklusi Radikal', desc: 'Ide hebat bisa datang dari departemen mana saja. Kami mempertahankan struktur datar untuk mempromosikan dialog terbuka.' },
          c3: { title: 'Digerakkan Tujuan', desc: 'Segala sesuatu yang kami bangun mendukung kesehatan gizi global, dari anak usia dini hingga dapur industri.' }
        },
        openings: {
          tag: 'Pusat Peluang',
          title: 'Posisi Terbuka',
          searchPlaceholder: 'Cari posisi...',
          applyNow: 'Lamar Sekarang',
          noMatch: 'Tidak ada posisi yang cocok ditemukan',
          noMatchDesc: 'Coba sesuaikan kriteria pencarian Anda atau bergabung dengan talent pool kami untuk pembaruan mendatang.',
          clearSearch: 'Hapus Pencarian',
          noneFit: 'Tidak ada yang cocok?',
          poolDesc: 'Kami selalu mencari talenta luar biasa untuk bergabung dengan revolusi nutrisi industri kami. Bergabunglah dengan talent pool kami untuk diberi tahu tentang lowongan baru.',
          joinPool: 'Bergabung dengan Talent Pool'
        },
        benefits: {
          title: 'Lebih dari Sekadar Gaji',
          items: [
            'Cakupan Kesehatan & Kesejahteraan Komprehensif',
            'Tunjangan Pengembangan Profesional & Pendidikan',
            'Akses Dapur Uji Tercanggih',
            'Jam Kerja Fleksibel & Model Hibrida',
            'Retret Inovasi Tim Tahunan'
          ],
          quote: '"Bekerja di sini seperti berada di dalam roket kuliner."',
          quoteAuthor: '- Insinyur Produk Senior, Departemen R&D',
          meetTeam: 'Temui Tim Kepemimpinan'
        }
      },
      businessUnitsPage: {
        hero: {
          title: 'Spesialisasi Utama Kami',
          subtitle: 'Keunggulan manufaktur ganda yang memenuhi kebutuhan sensitif anak usia dini dan tuntutan kecepatan tinggi dari industri kuliner.'
        },
        units: {
          infant: {
            title: 'Divisi Snack Modern Sehat',
            subtitle: 'Pengembangan Mengutamakan Keamanan',
            desc: 'CV Kusuma Food Indonesia berspesialisasi dalam pembuatan snack modern sehat organik padat nutrisi. Pendekatan kami setingkat medis, memastikan setiap gigitan mendukung tonggak pertumbuhan yang sehat.',
            f1: { title: 'Sumber Organik', desc: '100% biji-bijian dan buah-buahan bebas pestisida.' },
            f2: { title: 'Nol Kontaminan', desc: 'Lini manufaktur ruang bersih khusus.' },
            f3: { title: 'Dukungan Neuro', desc: 'Formula yang diperkaya dengan DHA dan Zat Besi.' }
          },
          culinary: {
            title: 'Divisi Inovasi Kuliner',
            subtitle: 'Rekayasa Tingkat Profesional',
            desc: 'Divisi industri kami bermitra dengan merek F&B global untuk merekayasa solusi mi berkapasitas tinggi. Kami fokus pada integritas tekstur, stabilitas penyimpanan, dan kemampuan menahan rasa untuk dapur komersial.',
            f1: { title: 'Efisiensi Besar', desc: 'Output harian melebihi 50 ton untuk waralaba besar.' },
            f2: { title: 'R&D Tekstur', desc: 'Teknologi hidrasi \'Elastic-Bite\' milik kami.' },
            f3: { title: 'Pasokan Global', desc: 'Pengiriman tepat waktu untuk jaringan kuliner internasional.' }
          },
          explore: 'Jelajahi Katalog Unit'
        },
        standard: {
          title: 'Standar Kusuma',
          subtitle: 'Setiap unit bisnis mematuhi kerangka kerja Penjaminan Kualitas universal kami yang mencakup sektor medis dan industri.',
          s1: { title: 'Terverifikasi Lab', desc: 'Pengujian setiap jam untuk konsistensi molekuler.' },
          s2: { title: 'R&D Sensorik', desc: 'Uji rasa buta ilmiah untuk optimalisasi langit-langit mulut.' },
          s3: { title: 'Logika Kustom', desc: 'Parameter manufaktur yang disesuaikan per klien.' },
          s4: { title: 'Keterlacakan', desc: 'Pelacakan batch ujung ke ujung melalui log IoT.' }
        },
        synergy: {
          title: 'Sinergi Lintas Unit',
          desc: 'Meskipun unit kami melayani audiens yang sangat berbeda, mereka berbagi inti R&D yang sama. Protokol keamanan yang kami kembangkan untuk snack modern sehat menginformasikan penanganan industri kami, sementara inovasi kuliner di divisi mi kami memungkinkan kami untuk menciptakan camilan alami yang lebih lezat bagi anak-anak.',
          storyBtn: 'Kisah Manufaktur Kami',
          b2bBtn: 'Pertanyaan B2B'
        }
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

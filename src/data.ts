import { Product } from "./types";

export const products: Record<string, Product> = {
  "baby-snacks": {
    id: "baby-snacks",
    name: "Snack Modern Sehat",
    title: "Seri Snack Modern Sehat",
    description: "Our Nutri-Bites series is meticulously crafted for the most delicate developmental stages. We prioritize clean labels, organic ingredients, and zero preservatives to ensure your little ones get only the best nutrition.",
    category: "Snack Modern Sehat",
    heroImage: "https://i.pinimg.com/736x/c3/ba/8f/c3ba8ff721a07af6b1a102d758ddb49d.jpg",
    gallery: [
      "https://i.pinimg.com/736x/c3/ba/8f/c3ba8ff721a07af6b1a102d758ddb49d.jpg",
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522836924445-4478bdeb860c?q=80&w=800&auto=format&fit=crop"
    ],
    ingredients: [
      "Organic Brown Rice",
      "Organic Sweet Potato",
      "Organic Banana Puree",
      "Calcium Carbonate",
      "Iron (Ferrous Fumarate)",
      "Vitamin B1 (Thiamin Hydrochoride)"
    ],
    nutritionalFacts: [
      { label: "Calories", value: "60 kcal" },
      { label: "Total Fat", value: "0.5g" },
      { label: "Sodium", value: "5mg" },
      { label: "Total Carbohydrate", value: "12g" },
      { label: "Dietary Fiber", value: "1g" },
      { label: "Total Sugars", value: "2g" },
      { label: "Protein", value: "1g" }
    ],
    usageInstructions: [
      "Suitable for infants from 6 months onwards.",
      "Ensure your baby is seated in an upright position.",
      "Monitor your baby while they are eating.",
      "Store in a cool, dry place. Reseal after opening to maintain crunchiness."
    ],
    testimonials: [
      {
        name: "Sarah Jenkins",
        role: "Pediatric Nutritionist",
        content: "Kusuma's baby snacks are a game-changer. The ingredient profile is exceptionally clean, and the texture is perfect for self-feeding development.",
        avatar: "https://i.pravatar.cc/150?u=sarah"
      },
      {
        name: "David Chen",
        role: "Father of Two",
        content: "My toddler loves these! I feel so much better knowing there's no added sugar or artificial junk. Highly recommended.",
        avatar: "https://i.pravatar.cc/150?u=david"
      }
    ]
  },
  "culinary-noodles": {
    id: "culinary-noodles",
    name: "Culinary Noodle Products",
    title: "Culinary Noodle Products",
    description: "Designed for the demanding environment of professional kitchens, our noodles provide consistent bite, excellent broth retention, and high heat stability. We use premium flour blends to achieve the perfect 'koshi' (chewiness).",
    category: "Culinary",
    heroImage: "https://i.pinimg.com/1200x/2d/f1/1a/2df11aa5a962ec15b5e51dbc7b5042fa.jpg",
    gallery: [
      "https://i.pinimg.com/1200x/2d/f1/1a/2df11aa5a962ec15b5e51dbc7b5042fa.jpg",
      "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591814468924-cafb19736f54?q=80&w=800&auto=format&fit=crop"
    ],
    ingredients: [
      "Premium High-Protein Wheat Flour",
      "Alkaline Water (Kansui)",
      "Sea Salt",
      "Fresh Eggs (for Egg Noodle variety)",
      "Tapioca Starch (for texture stability)"
    ],
    nutritionalFacts: [
      { label: "Calories", value: "190 kcal" },
      { label: "Total Fat", value: "1.5g" },
      { label: "Sodium", value: "320mg" },
      { label: "Total Carbohydrate", value: "38g" },
      { label: "Dietary Fiber", value: "2g" },
      { label: "Protein", value: "7g" }
    ],
    usageInstructions: [
      "Boil in high water volume (at least 1 liter per 100g of noodles).",
      "Boiling time: 1 minute 30 seconds for al dente, 2 minutes for soft.",
      "Rinse with cold water immediately after boiling to stop the cooking process (optional, depending on dish).",
      "Specifically formulated to hold up in hot broth for up to 20 minutes without becoming soggy."
    ],
    testimonials: [
      {
         name: "Chef Kenji Sato",
         role: "Executive Chef at Ramen-Ya",
         content: "Consistency is everything in a high-volume restaurant. Kusuma's noodles deliver the same perfect texture every single time. Remarkable quality control.",
         avatar: "https://i.pravatar.cc/150?u=kenji"
      },
      {
         name: "Maria Rodriguez",
         role: "F&B Consultant",
         content: "The broth absorption characteristics of these noodles are superior to any industrial brand I've tested. A must-have for professional ramen shops.",
         avatar: "https://i.pravatar.cc/150?u=maria"
      }
    ]
  },
  "city-mie-ketoprak": {
    id: "city-mie-ketoprak",
    name: "City Mie Ketoprak",
    title: "Best Seller: City Mie Ketoprak",
    description: "Our #1 best-selling product. City Mie Ketoprak is a revolutionary dish that brings together the rich, earthy flavors of traditional Jakarta Ketoprak with the refined texture of artisanal Japanese-style noodles. Approved and highly recommended by elite culinary masters.",
    category: "Culinary",
    heroImage: "https://i.pinimg.com/1200x/32/a5/18/32a5186fa8d2c6a06390913c858112da.jpg",
    gallery: [
      "https://i.pinimg.com/1200x/32/a5/18/32a5186fa8d2c6a06390913c858112da.jpg",
      "https://i.pinimg.com/1200x/6c/bf/b1/6cbfb19d976b40c8190e43f8fc81591f.jpg",
      "https://i.pinimg.com/1200x/7a/5a/f5/7a5af557ed370259c03a409443be8324.jpg"
    ],
    ingredients: [
      "Artisanal Semi-Thick Wheat Noodles",
      "Kusuma Signature Peanut Reduction",
      "Fermented Soy Cake (Tempeh) Extract",
      "Fried Tofu Essence",
      "Garlic-Infused Sweet Soy Glaze",
      "Crispy Shallot Garnish"
    ],
    nutritionalFacts: [
      { label: "Calories", value: "310 kcal" },
      { label: "Total Fat", value: "12g" },
      { label: "Sodium", value: "480mg" },
      { label: "Total Carbohydrate", value: "42g" },
      { label: "Protein", value: "9g" }
    ],
    usageInstructions: [
      "Flash-boil noodles for exactly 45 seconds.",
      "Toss immediately with the provided room-temperature peanut reduction.",
      "Garnish with fresh beansprouts and a squeeze of lime for maximum authenticity.",
      "Best served as a dry noodle dish with a side of clear vegetable broth."
    ],
    testimonials: [
      {
        name: "Chef Hideki",
        role: "3-Star Michelin Consultant",
        content: "The balance of the peanut reduction with the alkaline noodle bite is masterclass. It honors the Jakarta roots while meeting Tokyo standards. Truly an 'Approved Special' creation.",
        avatar: "https://i.pravatar.cc/150?u=hideki"
      },
      {
        name: "Food Critic Journal",
        role: "Editorial Team",
        content: "A daring creation that actually works. City Mie Ketoprak has redefined what 'industrial' food can taste like. It's high culinary art in a scalable format.",
        avatar: "https://i.pravatar.cc/150?u=journal"
      }
    ]
  }
};

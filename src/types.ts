export interface Product {
  id: string;
  name: string;
  title: string;
  description: string;
  category: string;
  heroImage: string;
  gallery?: string[];
  ingredients: string[];
  nutritionalFacts: {
    label: string;
    value: string;
  }[];
  usageInstructions: string[];
  testimonials: {
    name: string;
    role: string;
    content: string;
    avatar: string;
  }[];
}

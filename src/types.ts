export interface TimelineItem {
  id: string;
  title: string;
  institution: string;
  description: string;
  skills: string[];
  impact: string;
  year: string;
}

export interface Certification {
  id: string;
  title: string;
  authority: string;
  year: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  contributions: string[];
  metrics: { label: string; value: string }[];
  testimonial: { quote: string; author: string };
}

export interface Metric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  story: string;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  spiceLevel: 'mild' | 'medium' | 'hot';
  image: string;
  culturalStory: string;
  method: string[];
  plating: string;
  chefNote: string;
  price: string;
  stock: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
}

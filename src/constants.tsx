import { TimelineItem, Certification, Experience, Metric, Dish, BlogPost, InstagramPost } from './types';

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: '1',
    title: 'Loyola School, Jamshedpur',
    institution: 'Foundation',
    year: 'Early Years',
    description: 'Loyola School shaped my early understanding of consistency, rigor, and excellence. Academic structure and competitive spirit built the foundation of how I approach every challenge — with preparation and purpose.',
    skills: ['Consistency', 'Rigor', 'Excellence'],
    impact: 'Academic structure and competitive spirit.'
  },
  {
    id: '2',
    title: 'Economics — Understanding Systems',
    institution: 'Undergraduate',
    year: '2018 - 2021',
    description: 'Studying Economics deepened my fascination with incentives, markets, and decision-making. I learned to see patterns — not just outcomes. Strategy began here.',
    skills: ['Systems Thinking', 'Market Analysis', 'Decision Making'],
    impact: 'Strategy began here.'
  },
  {
    id: '3',
    title: 'Food Blogging Begins',
    institution: 'Creative Journey',
    year: '2020 - 2021',
    description: 'What began as casual food photography slowly evolved into storytelling. Documenting flavors became a way to document culture. Blogging wasn’t about aesthetics — it was about experience.',
    skills: ['Storytelling', 'Photography', 'Cultural Documentation'],
    impact: 'Documenting flavors as culture.'
  },
  {
    id: '4',
    title: 'MBA — IIM Lucknow',
    institution: 'Strategic Training',
    year: '2021 - 2023',
    description: 'At IIM Lucknow, frameworks met curiosity. Strategy sharpened. Finance disciplined. Leadership matured. I learned not just how to analyze ideas — but how to execute them.',
    skills: ['Finance', 'Strategy Execution', 'Leadership'],
    impact: 'Frameworks met curiosity.'
  },
  {
    id: '5',
    title: 'Deepening the Culinary Identity',
    institution: 'MBA Years',
    year: '2022 - 2023',
    description: 'During my MBA, food shifted from hobby to hypothesis. Could culinary experimentation become a structured venture? I began testing fusion concepts, documenting dishes, and designing experiences.',
    skills: ['Venture Hypothesis', 'Fusion Concepts', 'Experience Design'],
    impact: 'Food shifted from hobby to hypothesis.'
  },
  {
    id: '6',
    title: 'Launch of VIDSPICE',
    institution: 'Founder Journey',
    year: '2025',
    description: 'VIDSPICE was born at the intersection of strategy and spice. A seasonal fusion pop-up inspired by cities, stories, and structured creativity. Not just a kitchen — a narrative in motion.',
    skills: ['Venture Building', 'Culinary Innovation', 'Brand Narrative'],
    impact: 'A narrative in motion.'
  }
];

export const CERTIFICATIONS: Certification[] = [
  { id: '1', title: 'Strategic Thinking & Competitive Analysis', authority: 'Harvard Business School Online', year: '2023' },
  { id: '2', title: 'Advanced Financial Modeling & Valuation', authority: 'CFI', year: '2022' },
  { id: '3', title: 'Business Communication & Influence', authority: 'Wharton Online', year: '2023' },
  { id: '4', title: 'Entrepreneurship & Venture Building', authority: 'Stanford GSB', year: '2024' },
  { id: '5', title: 'Product Thinking & Innovation Systems', authority: 'IDEO U', year: '2024' }
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    company: 'Citi Bank',
    role: 'Investment Banking Analyst',
    contributions: [
      'Conducted detailed financial modeling for M&A transactions exceeding $500M.',
      'Prepared comprehensive investment memorandums for institutional clients.',
      'Collaborated with cross-border teams to execute complex financial strategies.'
    ],
    metrics: [
      { label: 'Deals Closed', value: '4' },
      { label: 'Analysis Accuracy', value: '99.8%' }
    ],
    testimonial: {
      quote: "She combines financial rigor with unusual creative thinking — a rare balance in early-career professionals.",
      author: "Senior Vice President, Global Markets"
    }
  },
  {
    id: '2',
    company: 'McKinsey',
    role: 'Strategy Consultant',
    contributions: [
      'Developed growth strategies for Fortune 500 retail companies.',
      'Led digital transformation initiatives across multiple sectors.',
      'Presented strategic recommendations to C-suite executives.'
    ],
    metrics: [
      { label: 'Revenue Growth', value: '12%' },
      { label: 'Projects Led', value: '8' }
    ],
    testimonial: {
      quote: "Structured, calm under pressure, and deeply analytical. She brought clarity to ambiguity and perspective to execution.",
      author: "Engagement Manager"
    }
  },
  {
    id: '3',
    company: 'Adobe',
    role: 'Product Strategy Lead',
    contributions: [
      'Defined the product roadmap for next-gen creative tools.',
      'Conducted extensive user research to drive feature prioritization.',
      'Managed cross-functional teams of engineers and designers.'
    ],
    metrics: [
      { label: 'User Adoption', value: '+25%' },
      { label: 'Feature Impact', value: 'High' }
    ],
    testimonial: {
      quote: "She doesn’t just solve problems — she reframes them. That mindset created meaningful impact across cross-functional teams.",
      author: "Product Strategy Lead"
    }
  },
  {
    id: '4',
    company: 'Zomato',
    role: 'Strategic Growth Manager',
    contributions: [
      'Optimized supply chain logistics for cloud kitchen partners.',
      'Launched regional expansion campaigns in Tier 2 cities.',
      'Analyzed consumer behavior data to refine marketing strategies.'
    ],
    metrics: [
      { label: 'Market Share', value: '+8%' },
      { label: 'Partner Growth', value: '15%' }
    ],
    testimonial: {
      quote: "Her understanding of consumer behavior and brand storytelling made her contributions both strategic and deeply intuitive.",
      author: "Growth Marketing Director"
    }
  }
];

export const METRICS: Metric[] = [
  { id: '1', label: 'Ventures Explored', value: 5, suffix: '+', story: 'From fintech prototypes to culinary pop-ups, I believe in the power of experimentation.' },
  { id: '2', label: 'Strategy Projects', value: 12, suffix: '+', story: 'Solving complex business problems across retail, finance, and technology sectors.' },
  { id: '3', label: 'Fusion Dish Experiments', value: 50, suffix: '+', story: 'Countless hours in the kitchen refining the perfect balance of global and local flavors.' },
  { id: '4', label: 'Culinary Cities Inspired', value: 3, suffix: '', story: 'Drawing inspiration from the vibrant food cultures of Mumbai, London, and Dubai.' }
];

export const DISHES: Dish[] = [
  {
    id: '1',
    name: 'Tandoori Burrata Chaat',
    description: 'A collision of Delhi’s street-side chaos and Italian indulgence. Smoked tandoori spices wrap around cool, creamy burrata, resting on crisp puris and mint chutney pearls. It’s nostalgia with refinement — bold, playful, unforgettable.',
    ingredients: ['Burrata', 'Tamarind Chutney', 'Mint Oil', 'Pomegranate', 'Crispy Sev'],
    spiceLevel: 'medium',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=800',
    culturalStory: 'Inspired by the contrast between the delicate cheeses of the Mediterranean and the bold, vibrant flavors of Old Delhi.',
    method: ['Prepare the mint oil and tamarind reduction.', 'Gently place the burrata on a bed of spiced chickpeas.', 'Drizzle with chutneys and finish with crispy elements.'],
    plating: 'Served in a shallow ceramic bowl with vibrant color splashes.',
    chefNote: 'Ensure the burrata is at room temperature for the best texture.',
    price: '₹450',
    stock: 8
  },
  {
    id: '2',
    name: 'Butter Chicken Bao Buns',
    description: 'The comfort of North India meets the softness of East Asia. Slow-simmered butter chicken folded into pillowy bao, finished with pickled onions and microgreens. Familiar — but reinvented.',
    ingredients: ['Steamed Bao', 'Pulled Butter Chicken', 'Pickled Onions', 'Cilantro'],
    spiceLevel: 'mild',
    image: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&q=80&w=800',
    culturalStory: 'A marriage of East Asian techniques and North Indian comfort food.',
    method: ['Steam the bao buns until fluffy.', 'Slow-cook the butter chicken until tender and pull it apart.', 'Stuff the buns and garnish with pickles.'],
    plating: 'Presented on a bamboo steamer for an authentic feel.',
    chefNote: 'The pickling liquid should be slightly sweet to balance the rich gravy.',
    price: '₹380',
    stock: 12
  },
  {
    id: '3',
    name: 'Malai Pesto Paneer Skewers',
    description: 'Silk meets herb. Charred paneer brushed with malai marinade and basil pesto, grilled to golden edges. A quiet balance of smoke and freshness.',
    ingredients: ['Paneer', 'Basil Pesto', 'Heavy Cream', 'Toasted Pine Nuts'],
    spiceLevel: 'mild',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=800',
    culturalStory: 'Exploring the herbal commonalities between Italian pesto and Indian malai marinades.',
    method: ['Marinate paneer cubes in the pesto-cream mixture for 4 hours.', 'Grill until charred on the edges.', 'Garnish with pine nuts.'],
    plating: 'Served on a slate board with a side of lemon-garlic aioli.',
    chefNote: 'Use fresh basil for the pesto to maintain the vibrant green color.',
    price: '₹320',
    stock: 5
  },
  {
    id: '4',
    name: 'Smoked Masala Lamb Tacos',
    description: 'Mediterranean fire, Indian soul. Slow-smoked lamb layered with masala rub, tucked into warm flatbread with yogurt tahini drizzle. Spice-forward, deeply layered, unapologetically bold.',
    ingredients: ['Lamb Shoulder', 'Garam Masala', 'Corn Tortillas', 'Radish Slaw'],
    spiceLevel: 'hot',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=800',
    culturalStory: 'A tribute to the shared love for slow-cooked meats in Mexican and Indian cuisines.',
    method: ['Rub the lamb with a dry masala spice blend.', 'Smoke for 8 hours until falling apart.', 'Serve with a fresh, zesty radish slaw.'],
    plating: 'Three tacos lined up on a rustic wooden tray.',
    chefNote: 'The smokiness of the lamb pairs beautifully with a spicy habanero-mint salsa.',
    price: '₹550',
    stock: 4
  },
  {
    id: '5',
    name: 'Coconut Jaggery Tiramisu',
    description: 'An Italian classic rewritten in tropical ink. Mascarpone infused with coconut cream, jaggery-soaked sponge, dusted with dark cocoa. Soft, earthy, unexpectedly addictive.',
    ingredients: ['Ladyfingers', 'Coconut Mascarpone', 'Jaggery Syrup', 'Coffee'],
    spiceLevel: 'mild',
    image: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&q=80&w=800',
    culturalStory: 'Reimagining the elegance of Tiramisu with the earthy sweetness of Indian jaggery.',
    method: ['Soak ladyfingers in a jaggery-infused coffee brew.', 'Layer with coconut-flavored mascarpone cream.', 'Dust with cocoa and toasted coconut flakes.'],
    plating: 'Served in a clear glass to show the beautiful layers.',
    chefNote: 'Use high-quality dark jaggery for a deeper caramel-like flavor.',
    price: '₹280',
    stock: 10
  }
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  { id: '1', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800', caption: 'Reinventing the classics. #VIDSPICE #FusionFood' },
  { id: '2', image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800', caption: 'Culture on a plate. #FounderJourney #Storytelling' },
  { id: '3', image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800', caption: 'The art of the blend. #SpiceRoute #ModernIndian' },
  { id: '4', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800', caption: 'Strategy in the kitchen. #Entrepreneurship #FoodBlogger' },
  { id: '5', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800', caption: 'Monsoon memories. #MumbaiToMed #FusionKitchen' },
  { id: '6', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800', caption: 'Bold flavors, soft textures. #CulinaryArts' },
  { id: '7', image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&q=80&w=800', caption: 'The founder’s editorial. #PersonalBrand #CreativeLife' },
  { id: '8', image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&q=80&w=800', caption: 'Next chapter: VIDSPICE. #ComingSoon' }
];

export const BLOG_POSTS: BlogPost[] = [
  { 
    id: '1', 
    title: 'Why Fusion is a Form of Memory', 
    excerpt: 'Fusion is not confusion. It is memory layered over memory — cities stitched together by taste. Every plate carries history. The spices of one culture, the technique of another. When we blend cuisines, we are not diluting identity — we are expanding it. VIDSPICE exists because food is not static. It travels. It adapts. It remembers. And so do we.', 
    date: 'Oct 12, 2024', 
    readTime: '5 min read' 
  },
  { 
    id: '2', 
    title: 'Entrepreneurship is Like Cooking', 
    excerpt: 'Entrepreneurship, like cooking, begins with uncertainty. You have ingredients — skills, ideas, ambition. But no guarantee. You test. You adjust. You taste. You burn things. You try again. In both boardrooms and kitchens, the process is the same: Structure first. Creativity second. Courage always.', 
    date: 'Sep 28, 2024', 
    readTime: '7 min read' 
  },
  { 
    id: '3', 
    title: 'Culture on a Plate', 
    excerpt: 'Travel changes the way you see food. In Mumbai, spice is celebration. In Istanbul, it is warmth. In Kyoto, it is restraint. VIDSPICE is my attempt to translate those experiences — not authentically replicate them, but reinterpret them through my own lens. Because culture is not owned. It is experienced.', 
    date: 'Aug 15, 2024', 
    readTime: '4 min read' 
  }
];

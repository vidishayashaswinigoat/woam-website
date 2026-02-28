import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Flame, Clock, Utensils, ChefHat } from 'lucide-react';
import { DISHES } from '../constants';
import { cn } from '../lib/utils';
import { useEffect } from 'react';

export function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dish = DISHES.find(d => d.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!dish) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream p-6">
        <h1 className="text-4xl font-serif font-bold text-charcoal mb-4">Recipe not found</h1>
        <Link to="/" className="text-terracotta hover:underline font-medium">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between pointer-events-none">
        <button
          onClick={() => navigate(-1)}
          className="pointer-events-auto w-12 h-12 rounded-full bg-white/80 backdrop-blur-md border border-charcoal/5 flex items-center justify-center text-charcoal hover:bg-terracotta hover:text-cream transition-all duration-300 shadow-sm"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="pointer-events-auto px-6 py-3 bg-white/80 backdrop-blur-md border border-charcoal/5 rounded-full shadow-sm">
          <span className="font-serif font-bold tracking-tighter text-xl">Vidisha Yashaswini<span className="text-terracotta">.</span></span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[80vh] overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-20">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <div className="px-6 py-2 bg-terracotta text-cream rounded-full font-bold text-xl shadow-lg">
                  {dish.price}
                </div>
                <div className={cn(
                  "px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest",
                  dish.stock < 5 ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                )}>
                  {dish.stock} Items Left
                </div>
                <div className="px-4 py-2 bg-charcoal text-cream rounded-full flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                  <Flame size={14} className="fill-cream" />
                  {dish.spiceLevel} Spice
                </div>
              </div>
              <h1 className="text-6xl md:text-9xl font-serif font-bold text-charcoal leading-none mb-8">
                {dish.name}
              </h1>
              <p className="text-xl md:text-3xl font-serif italic text-charcoal/60 max-w-3xl leading-relaxed mb-12">
                “{dish.description}”
              </p>
              
              <button className="px-12 py-5 bg-charcoal text-cream rounded-full font-bold uppercase tracking-widest hover:bg-terracotta transition-all duration-300 active:scale-95 flex items-center gap-3 shadow-xl">
                Order This Dish Now <Utensils size={20} />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Left Column: Story & Method */}
          <div className="lg:col-span-8 space-y-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-serif font-bold text-charcoal mb-8 flex items-center gap-4">
                <span className="w-12 h-px bg-terracotta/30" />
                The Cultural Inspiration
              </h2>
              <p className="text-xl font-serif italic text-charcoal/70 leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:text-terracotta">
                {dish.culturalStory}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-serif font-bold text-charcoal mb-10 flex items-center gap-4">
                <span className="w-12 h-px bg-terracotta/30" />
                Cooking Method
              </h2>
              <div className="space-y-8">
                {dish.method.map((step, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-charcoal/5 flex items-center justify-center text-charcoal/30 font-serif font-bold text-xl group-hover:bg-terracotta group-hover:text-cream transition-all duration-300">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <p className="text-lg text-charcoal/80 leading-relaxed pt-2">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 bg-white rounded-[2.5rem] border border-charcoal/5 relative overflow-hidden"
            >
              <ChefHat className="absolute -bottom-4 -right-4 text-charcoal/[0.03]" size={160} />
              <h2 className="text-2xl font-serif font-bold text-charcoal mb-6 flex items-center gap-3">
                <Utensils size={24} className="text-terracotta" />
                Chef’s Note & Plating
              </h2>
              <div className="space-y-6 relative z-10">
                <p className="text-charcoal/70 leading-relaxed italic">
                  “{dish.chefNote}”
                </p>
                <div className="pt-6 border-t border-charcoal/5">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-2">Plating Suggestion</h4>
                  <p className="text-charcoal/80">{dish.plating}</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Ingredients */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-32 p-10 bg-charcoal text-cream rounded-[2.5rem] shadow-xl"
            >
              <h3 className="text-2xl font-serif font-bold mb-8 border-b border-white/10 pb-4">Ingredients</h3>
              <ul className="space-y-6">
                {dish.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-center justify-between text-cream/80 group">
                    <span className="group-hover:text-gold transition-colors">{ing}</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-gold/30" />
                  </li>
                ))}
              </ul>
              <div className="mt-12 pt-8 border-t border-white/10">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-4">Pairs Well With</p>
                <p className="text-sm font-serif italic text-gold">A crisp, chilled Riesling or a spiced Masala Chai.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-6 bg-charcoal text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-cream mb-8">Hungry for more?</h2>
          <Link
            to="/"
            className="inline-flex items-center gap-3 px-10 py-5 bg-gold text-charcoal rounded-full font-bold uppercase tracking-widest hover:bg-cream transition-all duration-300"
          >
            Explore the Menu <ArrowLeft size={20} className="rotate-180" />
          </Link>
        </div>
      </section>
    </div>
  );
}

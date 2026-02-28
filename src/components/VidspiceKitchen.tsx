import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Flame, ArrowRight } from 'lucide-react';
import { DISHES } from '../constants';
import { cn } from '../lib/utils';

export function VidspiceKitchen() {
  return (
    <section id="vidspice" className="py-32 px-6 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-terracotta mb-4 block">The Culinary Venture</span>
          <h2 className="text-6xl md:text-8xl font-serif font-bold text-charcoal mb-8">Vidisha’s VIDSPICE</h2>
          <p className="max-w-2xl mx-auto text-lg md:text-xl font-serif italic text-charcoal/60 leading-relaxed">
            “Seasonal Fusion Pop-Up Kitchen. Indian flavors with global reinterpretation. <br />
            Week Theme: Monsoon Mumbai Meets Mediterranean.”
          </p>
        </motion.div>

        {/* Chef Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32 bg-white rounded-[3rem] overflow-hidden shadow-sm"
        >
          <div className="relative aspect-square lg:aspect-auto lg:h-[600px]">
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800&h=800"
              alt="Vidisha Yashaswini Cooking"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10" />
          </div>
          <div className="p-12 lg:p-20 space-y-8">
            <span className="text-sm font-bold uppercase tracking-[0.3em] text-terracotta">In the Kitchen</span>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-charcoal leading-tight">
              Where Strategy Meets Spice
            </h3>
            <p className="text-lg text-charcoal/70 leading-relaxed font-serif italic">
              "Cooking is my form of creative strategy. Every dish is a project — requiring precision, timing, and a deep understanding of the audience. At VIDSPICE, I’m not just serving food; I’m serving a narrative of culture and curiosity."
            </p>
            <div className="pt-6">
              <div className="flex items-center gap-4 text-charcoal/40">
                <div className="w-12 h-px bg-charcoal/10" />
                <span className="text-xs font-bold uppercase tracking-widest">Vidisha Yashaswini</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {DISHES.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative flex flex-col h-full bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-charcoal/5 transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Price Tag */}
                <div className="absolute top-6 left-6 px-4 py-2 bg-terracotta text-cream rounded-full font-bold shadow-lg">
                  {dish.price}
                </div>

                {/* Spice Indicator */}
                <div className="absolute top-6 right-6 px-4 py-2 bg-cream/90 backdrop-blur-sm rounded-full flex items-center gap-2 shadow-sm">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Flame
                        key={i}
                        size={14}
                        className={cn(
                          "transition-colors",
                          i < (dish.spiceLevel === 'mild' ? 1 : dish.spiceLevel === 'medium' ? 2 : 3)
                            ? "text-terracotta fill-terracotta"
                            : "text-charcoal/10"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-charcoal/60">{dish.spiceLevel}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow p-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-3xl font-serif font-bold text-charcoal group-hover:text-terracotta transition-colors">
                    {dish.name}
                  </h3>
                  <div className="text-right">
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md",
                      dish.stock < 5 ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                    )}>
                      {dish.stock} Left
                    </span>
                  </div>
                </div>
                
                <p className="text-charcoal/60 leading-relaxed mb-8 flex-grow">
                  {dish.description}
                </p>

                <div className="space-y-6 pt-6 border-t border-charcoal/5">
                  <div className="flex flex-col gap-4">
                    <button className="w-full py-4 bg-charcoal text-cream rounded-full font-bold uppercase tracking-widest hover:bg-terracotta transition-all duration-300 active:scale-95 flex items-center justify-center gap-2">
                      Order Now <ArrowRight size={18} />
                    </button>
                    
                    <Link
                      to={`/recipe/${dish.id}`}
                      className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest text-charcoal/40 hover:text-terracotta transition-colors"
                    >
                      View Recipe Details
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

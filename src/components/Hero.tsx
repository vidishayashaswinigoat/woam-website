import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden bg-cream">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-terracotta/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-olive/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-left space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter text-charcoal leading-none">
                Vidisha Yashaswini<span className="text-terracotta">.</span>
              </h1>
              <h2 className="text-3xl md:text-5xl font-serif font-medium text-terracotta/80">
                Founder, VIDSPICE
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm md:text-base font-medium uppercase tracking-[0.2em] text-charcoal/60">
              <span>Strategy</span>
              <span className="w-1 h-1 rounded-full bg-terracotta/30" />
              <span>Finance</span>
              <span className="w-1 h-1 rounded-full bg-terracotta/30" />
              <span>Food</span>
              <span className="w-1 h-1 rounded-full bg-terracotta/30" />
              <span>Entrepreneurship</span>
            </div>

            <p className="text-lg md:text-xl font-serif text-charcoal/80 leading-relaxed">
              "I build ideas across boardrooms and kitchens. <br className="hidden md:block" />
              An Economics graduate shaped by discipline at Loyola School, Jamshedpur, and refined through my MBA at IIM Lucknow, I approach every challenge with structured thinking and creative instinct. <br className="hidden md:block" />
              VIDSPICE is where strategy meets storytelling — a seasonal fusion kitchen inspired by culture, curiosity, and the courage to experiment."
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
              <a
                href="#journey"
                className="group relative px-8 py-4 bg-terracotta text-cream rounded-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-terracotta/20 active:scale-95 w-full sm:w-auto text-center"
              >
                <span className="relative z-10 flex items-center justify-center gap-2 font-medium">
                  View My Journey <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-charcoal translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </a>
              <a
                href="#vidspice"
                className="group px-8 py-4 border border-charcoal/10 text-charcoal rounded-full hover:bg-charcoal hover:text-cream transition-all duration-300 active:scale-95 w-full sm:w-auto text-center"
              >
                <span className="font-medium">Explore VIDSPICE</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white"
          >
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800&h=1067"
              alt="Vidisha Yashaswini"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-charcoal/40">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-charcoal/20 to-transparent" />
      </motion.div>
    </section>
  );
}

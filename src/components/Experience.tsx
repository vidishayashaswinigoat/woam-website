import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, Quote } from 'lucide-react';
import { EXPERIENCES } from '../constants';
import { Experience as ExperienceType } from '../types';
import { cn } from '../lib/utils';

export function Experience() {
  const [selectedExp, setSelectedExp] = useState<ExperienceType | null>(null);

  return (
    <section id="experience" className="py-32 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24"
        >
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.3em] text-terracotta mb-4 block">The Track Record</span>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-charcoal">Strategic Impact</h2>
          </div>
          <p className="text-charcoal/50 font-medium uppercase tracking-widest text-sm">
            4 Global Brands <span className="mx-2">|</span> 6+ Years Experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedExp(exp)}
              className="group relative bg-white border border-charcoal/5 p-10 rounded-[2.5rem] cursor-pointer hover:shadow-2xl hover:shadow-charcoal/5 transition-all duration-500 overflow-hidden"
            >
              <div className="flex items-start justify-between mb-12">
                <div>
                  <h3 className="text-4xl font-serif font-bold text-charcoal mb-2 group-hover:text-terracotta transition-colors">
                    {exp.company}
                  </h3>
                  <p className="text-sm font-bold uppercase tracking-widest text-charcoal/40">
                    {exp.role}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full border border-charcoal/10 flex items-center justify-center text-charcoal/20 group-hover:text-terracotta group-hover:border-terracotta transition-all duration-500">
                  <ArrowUpRight size={24} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                {exp.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-3xl font-serif font-bold text-charcoal mb-1">{metric.value}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40">{metric.label}</p>
                  </div>
                ))}
              </div>

              {/* Decorative Background Text */}
              <div className="absolute -bottom-4 -right-4 text-9xl font-serif font-bold text-charcoal/[0.02] select-none pointer-events-none">
                {exp.company[0]}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedExp && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedExp(null)}
              className="absolute inset-0 bg-charcoal/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl bg-cream rounded-[3rem] overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedExp(null)}
                className="absolute top-8 right-8 w-12 h-12 rounded-full bg-charcoal/5 flex items-center justify-center text-charcoal hover:bg-terracotta hover:text-cream transition-all duration-300 z-10"
              >
                <X size={24} />
              </button>

              <div className="p-12 md:p-16 max-h-[90vh] overflow-y-auto">
                <div className="mb-12">
                  <span className="text-sm font-bold uppercase tracking-[0.2em] text-terracotta mb-4 block">Case Study</span>
                  <h3 className="text-5xl md:text-6xl font-serif font-bold text-charcoal mb-4">{selectedExp.company}</h3>
                  <p className="text-xl font-serif italic text-charcoal/60">{selectedExp.role}</p>
                </div>

                <div className="space-y-12">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-6 border-b border-charcoal/10 pb-2">Key Contributions</h4>
                    <ul className="space-y-4">
                      {selectedExp.contributions.map((item, i) => (
                        <li key={i} className="flex items-start gap-4 text-charcoal/80 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-terracotta mt-2.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-8 p-8 bg-charcoal/5 rounded-3xl">
                    {selectedExp.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="text-3xl font-serif font-bold text-terracotta mb-1">{metric.value}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40">{metric.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="relative p-10 bg-white rounded-3xl border border-charcoal/5">
                    <Quote className="absolute top-6 right-8 text-terracotta/10" size={64} />
                    <p className="text-xl font-serif italic text-charcoal/80 leading-relaxed relative z-10 mb-6">
                      “{selectedExp.testimonial.quote}”
                    </p>
                    <p className="text-sm font-bold uppercase tracking-widest text-charcoal/40">
                      — {selectedExp.testimonial.author}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

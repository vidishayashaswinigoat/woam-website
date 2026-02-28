import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, Briefcase, GraduationCap, Award, Rocket } from 'lucide-react';
import { TIMELINE_DATA } from '../constants';
import { cn } from '../lib/utils';

export function JourneyTimeline() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getIcon = (title: string) => {
    if (title.includes('Academic')) return <GraduationCap size={20} />;
    if (title.includes('Strategic')) return <Briefcase size={20} />;
    if (title.includes('Leadership')) return <Award size={20} />;
    if (title.includes('Certifications')) return <Award size={20} />;
    if (title.includes('Entrepreneurial')) return <Rocket size={20} />;
    if (title.includes('Launch')) return <Rocket size={20} />;
    return <Briefcase size={20} />;
  };

  return (
    <section id="journey" className="py-32 px-6 bg-cream relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-terracotta mb-4 block">The Narrative</span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-charcoal">Vidisha’s Journey</h2>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-charcoal/10 hidden md:block" />

          <div className="space-y-12">
            {TIMELINE_DATA.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "relative flex flex-col md:flex-row items-center gap-8 md:gap-16",
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                {/* Timeline Node */}
                <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-cream border-2 border-terracotta rounded-full z-10 hidden md:flex items-center justify-center text-terracotta shadow-lg shadow-terracotta/10">
                  {getIcon(item.title)}
                </div>

                {/* Content Card */}
                <div className={cn(
                  "w-full md:w-1/2 bg-white/50 backdrop-blur-sm border border-charcoal/5 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-charcoal/5 transition-all duration-500 cursor-pointer group",
                  expandedId === item.id ? "ring-2 ring-terracotta/20" : ""
                )}
                onClick={() => toggleExpand(item.id)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-terracotta/60">{item.year}</span>
                    <div className="text-charcoal/30 group-hover:text-terracotta transition-colors">
                      {expandedId === item.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-charcoal mb-2">{item.title}</h3>
                  <p className="text-sm font-medium text-charcoal/50 mb-4">{item.institution}</p>

                  <AnimatePresence>
                    {expandedId === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 border-t border-charcoal/5 space-y-6">
                          <p className="text-charcoal/70 leading-relaxed">{item.description}</p>

                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-3">Skills Developed</h4>
                            <div className="flex flex-wrap gap-2">
                              {item.skills.map(skill => (
                                <span key={skill} className="px-3 py-1 bg-charcoal/5 text-charcoal/70 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-terracotta/5 rounded-2xl border border-terracotta/10">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-terracotta mb-2">Impact Statement</h4>
                            <p className="text-sm italic text-charcoal/80">“{item.impact}”</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Spacer for the other side on desktop */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

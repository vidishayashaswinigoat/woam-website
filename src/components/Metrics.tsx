import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { METRICS } from '../constants';
import { cn } from '../lib/utils';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function Metrics() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section className="py-32 px-6 bg-olive text-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {METRICS.map((metric) => (
            <div key={metric.id} className="relative">
              <button
                onClick={() => setExpandedId(expandedId === metric.id ? null : metric.id)}
                className="w-full text-left group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-6xl md:text-7xl font-serif font-bold tracking-tighter">
                    <Counter value={metric.value} suffix={metric.suffix} />
                  </div>
                  <div className={cn(
                    "w-8 h-8 rounded-full border border-cream/20 flex items-center justify-center transition-all duration-300",
                    expandedId === metric.id ? "bg-cream text-olive" : "group-hover:border-cream"
                  )}>
                    {expandedId === metric.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-cream/60 group-hover:text-cream transition-colors">
                  {metric.label}
                </p>
              </button>

              <AnimatePresence>
                {expandedId === metric.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 mt-6 border-t border-cream/10">
                      <p className="text-sm italic leading-relaxed text-cream/80">
                        {metric.story}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../constants';

export function Certifications() {
  return (
    <section className="py-32 px-6 bg-charcoal relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-12 h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="border-r border-cream h-full" />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-gold mb-4 block">The Credentials</span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-cream">Professional Mastery</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 hover:border-gold/30 transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="w-12 h-12 bg-gold/20 rounded-2xl flex items-center justify-center text-gold group-hover:scale-110 transition-transform duration-500">
                  <Award size={24} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-white/30">{cert.year}</span>
              </div>

              <h3 className="text-xl font-serif font-bold text-cream mb-4 leading-tight group-hover:text-gold transition-colors">
                {cert.title}
              </h3>
              <p className="text-sm font-medium text-white/50 uppercase tracking-widest mb-8">
                {cert.authority}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/20">Verified Credential</span>
                <button className="text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ExternalLink size={16} />
                </button>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-tr-3xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

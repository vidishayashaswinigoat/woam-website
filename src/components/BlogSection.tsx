import { motion } from 'motion/react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../constants';

export function BlogSection() {
  return (
    <section id="blog" className="py-32 px-6 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-terracotta mb-4 block">The Editorial Journal</span>
          <h2 className="text-6xl md:text-8xl font-serif font-bold text-charcoal">Founder’s Essays</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {BLOG_POSTS.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative flex flex-col h-full bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-charcoal/5 transition-all duration-500"
            >
              {/* Content */}
              <div className="flex flex-col flex-grow p-10">
                <div className="flex items-center gap-6 mb-8 text-[10px] font-bold uppercase tracking-widest text-charcoal/40">
                  <div className="flex items-center gap-2"><Calendar size={14} /> {post.date}</div>
                  <div className="flex items-center gap-2"><Clock size={14} /> {post.readTime}</div>
                </div>

                <h3 className="text-3xl font-serif font-bold text-charcoal mb-6 leading-tight">
                  {post.title}
                </h3>
                <p className="text-charcoal/80 leading-relaxed mb-6 italic font-serif text-lg">
                  “{post.excerpt}”
                </p>
              </div>

              {/* Decorative Background Text */}
              <div className="absolute -bottom-4 -right-4 text-9xl font-serif font-bold text-charcoal/[0.02] select-none pointer-events-none">
                {String(index + 1).padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

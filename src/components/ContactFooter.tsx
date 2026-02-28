import { motion } from 'motion/react';
import { Send, Instagram, Linkedin, Download, ArrowUpRight } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="py-32 px-6 bg-charcoal text-cream overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-gold mb-4 block">The Connection</span>
          <h2 className="text-6xl md:text-8xl font-serif font-bold text-cream mb-12">Let’s Build Something Bold.</h2>
          
          <div className="space-y-12">
            <p className="text-xl md:text-2xl font-serif italic text-cream/60 leading-relaxed max-w-lg">
              “Whether it’s a strategic venture, a culinary collaboration, or just a shared love for fusion—I’m always open to new stories.”
            </p>

            <div className="flex flex-wrap gap-6">
              <a
                href="#"
                className="group flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-gold hover:text-charcoal transition-all duration-500"
              >
                <Linkedin size={20} />
                <span className="text-sm font-bold uppercase tracking-widest">LinkedIn</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
              <a
                href="#"
                className="group flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-gold hover:text-charcoal transition-all duration-500"
              >
                <Instagram size={20} />
                <span className="text-sm font-bold uppercase tracking-widest">Instagram</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
              <a
                href="#"
                className="group flex items-center gap-3 px-8 py-4 bg-gold text-charcoal rounded-full hover:bg-cream transition-all duration-500"
              >
                <Download size={20} />
                <span className="text-sm font-bold uppercase tracking-widest">Download Resume</span>
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 p-12 md:p-16 rounded-[3rem] border border-white/10 shadow-2xl"
        >
          <form className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-4">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-cream placeholder:text-white/10 focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-4">Email Address</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-cream placeholder:text-white/10 focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-4">Your Message</label>
              <textarea
                rows={4}
                placeholder="Tell me about your vision..."
                className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-5 text-cream placeholder:text-white/10 focus:outline-none focus:border-gold/50 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full group flex items-center justify-center gap-3 px-10 py-6 bg-gold text-charcoal rounded-full font-bold uppercase tracking-widest hover:bg-cream transition-all duration-500 active:scale-95"
            >
              Send Message <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-20 px-6 bg-charcoal border-t border-white/5 text-center">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="font-serif text-4xl font-bold tracking-tighter text-cream mb-4">
            VIDSPICE<span className="text-gold">.</span>
          </h2>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-white/30">Strategy | Finance | Food | Entrepreneurship</p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-white/5">
          <p className="text-xs font-medium text-white/20 uppercase tracking-widest">
            © 2026 VIDSPICE. All Rights Reserved.
          </p>
          <div className="flex items-center gap-8 text-xs font-medium text-white/40 uppercase tracking-widest">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Back to Top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

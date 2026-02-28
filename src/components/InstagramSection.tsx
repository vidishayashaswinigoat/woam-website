import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Instagram, Heart, MessageCircle, Share2, Bookmark } from 'lucide-react';
import { INSTAGRAM_POSTS } from '../constants';

export function InstagramSection() {
  return (
    <section className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Instagram Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center gap-12 mb-20 pb-12 border-b border-charcoal/5"
        >
          <div className="relative">
            <div className="w-32 h-32 md:w-44 md:h-44 rounded-full p-1 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600">
              <div className="w-full h-full rounded-full border-4 border-white overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150"
                  alt="Vidisha Yashaswini"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white rounded-full p-1 border-4 border-white">
              <Instagram size={16} />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left space-y-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <h2 className="text-2xl font-bold text-charcoal">vidisha_yashaswini</h2>
              <div className="flex items-center justify-center gap-2">
                <button className="px-6 py-1.5 bg-terracotta text-white rounded-lg font-bold text-sm">Follow</button>
                <button className="px-6 py-1.5 bg-charcoal/5 text-charcoal rounded-lg font-bold text-sm">Message</button>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-10 text-sm">
              <div><span className="font-bold">128</span> posts</div>
              <div><span className="font-bold">12.4k</span> followers</div>
              <div><span className="font-bold">842</span> following</div>
            </div>

            <div className="space-y-1">
              <p className="font-bold">Vidisha Yashaswini</p>
              <p className="text-charcoal/60">Strategy | Finance | Food Entrepreneur</p>
              <p className="text-charcoal/60 italic">Founder @vidspice_kitchen 🌶️</p>
              <a href="#" className="text-blue-900 font-bold text-sm">vidspice.com/menu</a>
            </div>
          </div>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-3 gap-1 md:gap-8">
          {INSTAGRAM_POSTS.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.1 }}
              className="group relative aspect-square bg-charcoal/5 overflow-hidden cursor-pointer"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-8 text-white">
                <div className="flex items-center gap-2 font-bold">
                  <Heart size={24} className="fill-white" />
                  <span>1.2k</span>
                </div>
                <div className="flex items-center gap-2 font-bold">
                  <MessageCircle size={24} className="fill-white" />
                  <span>48</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-terracotta font-bold uppercase tracking-widest hover:underline"
          >
            View more on Instagram <Instagram size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { JourneyTimeline } from './components/JourneyTimeline';
import { Certifications } from './components/Certifications';
import { Experience } from './components/Experience';
import { Metrics } from './components/Metrics';
import { VidspiceKitchen } from './components/VidspiceKitchen';
import { RecipeDetail } from './components/RecipeDetail';
import { InstagramSection } from './components/InstagramSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection, Footer } from './components/ContactFooter';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <JourneyTimeline />
      <Certifications />
      <Experience />
      <Metrics />
      <VidspiceKitchen />
      <InstagramSection />
      <BlogSection />
      <ContactSection />
    </motion.div>
  );
}

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-terracotta text-cream shadow-xl flex items-center justify-center hover:bg-charcoal transition-all duration-300 active:scale-95"
        >
          <ArrowUp size={24} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-cream selection:bg-terracotta/20 selection:text-terracotta relative">
        {/* Grain Texture Overlay */}
        <div className="fixed inset-0 z-[100] pointer-events-none opacity-[0.03] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/recipe/:id" element={<RecipeDetail />} />
            <Route path="*" element={
              <div className="min-h-screen flex flex-col items-center justify-center bg-cream p-6">
                <h1 className="text-9xl font-serif font-bold text-charcoal/10 absolute select-none pointer-events-none">404</h1>
                <h2 className="text-4xl font-serif font-bold text-charcoal mb-4 relative z-10">Page Not Found</h2>
                <p className="text-charcoal/60 mb-8 relative z-10">The flavor you're looking for doesn't exist yet.</p>
                <a href="/" className="px-8 py-4 bg-terracotta text-cream rounded-full font-bold uppercase tracking-widest hover:bg-charcoal transition-all duration-300 relative z-10">Return Home</a>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </Router>
  );
}

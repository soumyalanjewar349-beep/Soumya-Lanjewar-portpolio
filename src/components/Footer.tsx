import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Sparkles, Mail, Phone, Instagram, Linkedin, Youtube } from 'lucide-react';
import { contactData } from '../data/portfolioData';

export default function Footer() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#070709] pt-16 pb-12 px-4 sm:px-6 lg:px-8 z-10 text-zinc-400">
      <div className="max-w-7xl mx-auto flex flex-col justify-between">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold text-xs">
                SL
              </div>
              <div>
                <span className="font-bold text-white text-base block tracking-tight">
                  Soumya Lanjewar
                </span>
                <span className="text-xs text-zinc-400">
                  AI Content Creator & Marketing Designer
                </span>
              </div>
            </div>
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
              Crafting photorealistic advertising campaigns, cinematic video commercials, and disruptive brand visuals powered by generative intelligence.
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Turning Ideas Into AI Reality</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-zinc-300 font-semibold">
              Explore Portfolio
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-white transition-colors">Specializations & Vision</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Commercial AI Services</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition-colors">Skills & Tool Architecture</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">Featured Campaigns</a>
              </li>
              <li>
                <a href="#achievements" className="hover:text-white transition-colors">Certifications & Highlights</a>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-zinc-300 font-semibold">
              Direct Contact
            </h4>
            <div className="space-y-2 text-xs">
              <a 
                href={`mailto:${contactData.email}`} 
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>{contactData.email}</span>
              </a>
              <a 
                href={`tel:${contactData.phone.replace(/\s+/g, '')}`} 
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-blue-400" />
                <span>{contactData.phone}</span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="pt-3 flex items-center gap-3">
              <a
                href={contactData.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full glass-card hover:text-pink-400 hover:border-white/30 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={contactData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full glass-card hover:text-blue-400 hover:border-white/30 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={contactData.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full glass-card hover:text-red-400 hover:border-white/30 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={contactData.socials.behance}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full glass-card hover:text-white hover:border-white/30 transition-colors text-xs font-bold"
                aria-label="Behance"
              >
                Bē
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Scroll-to-Top button */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-zinc-500">
            © {new Date().getFullYear()} Soumya Lanjewar. All rights reserved. Designed with Frosted Glass Aesthetics.
          </p>

          {/* Scroll to Top with Circular Progress */}
          <button
            id="btn-scroll-to-top"
            onClick={scrollToTop}
            className="pill hover:border-white/40 text-zinc-300 hover:text-white flex items-center gap-2 cursor-pointer"
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <div className="relative w-4 h-4 flex items-center justify-center">
              <svg className="w-4 h-4 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-zinc-700"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-white transition-all duration-150"
                  strokeDasharray={`${scrollProgress}, 100`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <ArrowUp className="w-2.5 h-2.5 absolute text-white" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
}

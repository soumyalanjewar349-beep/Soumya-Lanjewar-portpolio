import { useState, useEffect, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Menu, X, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { contactData } from '../data/portfolioData';

interface NavbarProps {
  onNotify: (msg: string) => void;
}

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#product-studio' },
  { label: 'Videos', href: '#ai-videos' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Works', href: '#projects' },
  { label: 'Highlights', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNotify }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check which section is in view
      const sections = ['about', 'services', 'skills', 'projects', 'achievements', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(contactData.email);
    onNotify('Email copied to clipboard!');
  };

  return (
    <header
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3.5 bg-[#050505]/75 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          id="nav-logo"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex items-center gap-3 text-white no-underline cursor-pointer"
        >
          <div className="relative w-9 h-9 rounded-xl bg-white/[0.04] border border-white/15 backdrop-blur-md flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-white/30 group-hover:bg-white/[0.08]">
            <span className="font-extrabold text-white text-sm tracking-tighter">
              SL
            </span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm tracking-tight text-white group-hover:text-zinc-300 transition-colors">
                Soumya Lanjewar
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            </div>
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-medium">
              AI Marketing Designer
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.03] backdrop-blur-md border border-white/10">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.label}
                id={`nav-link-${item.label.toLowerCase()}`}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative px-4 py-1.5 text-xs uppercase tracking-wider font-medium transition-all duration-200 rounded-full cursor-pointer ${
                  isActive
                    ? 'text-white bg-white/10 shadow-[0_0_12px_rgba(255,255,255,0.1)]'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action Button & Quick Contact */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            id="nav-copy-email-btn"
            onClick={copyEmail}
            title="Click to copy email address"
            className="pill hover:border-white/30 hover:text-white transition-all flex items-center gap-2 cursor-pointer"
          >
            <Mail className="w-3 h-3 text-zinc-400" />
            <span>{contactData.email}</span>
          </button>

          <a
            id="nav-contact-cta"
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="btn-primary text-xs py-2 px-5 font-medium cursor-pointer"
          >
            <span>Contact Me</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            id="btn-mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl glass-card text-zinc-300 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-b border-white/10 bg-[#050505]/95 backdrop-blur-2xl px-6 py-6 overflow-hidden"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  id={`mobile-nav-link-${item.label.toLowerCase()}`}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex items-center justify-between py-2 text-sm uppercase tracking-wider font-medium text-zinc-300 hover:text-white border-b border-white/[0.04]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500" />
                </a>
              ))}
              
              <div className="pt-4 flex flex-col gap-3">
                <button
                  id="mobile-copy-email-btn"
                  onClick={copyEmail}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full glass-card text-xs text-zinc-300 hover:text-white"
                >
                  <Mail className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{contactData.email}</span>
                </button>

                <a
                  id="mobile-contact-cta"
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="btn-primary w-full text-center py-3 text-xs"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

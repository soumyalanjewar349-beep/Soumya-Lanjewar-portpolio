import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Play, CheckCircle2, ChevronDown, Layers, Wand2, Star } from 'lucide-react';
import { contactData, heroStats } from '../data/portfolioData';

const dynamicTaglines = [
  "Turning Ideas Into AI Reality",
  "High-Converting AI Advertising",
  "Next-Gen Commercial Visuals",
  "Cinematic AI Video Campaigns"
];

export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % dynamicTaglines.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-center items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background ambient luxury lighting orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-cyan-500/15 via-indigo-600/10 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-cyan-900/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Pattern overlay with soft radial fade */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" 
      />

      <div className="relative max-w-5xl mx-auto w-full text-center flex flex-col items-center z-10">
        
        {/* Availability / Tag Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 pill mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
          </span>
          <span className="text-white font-semibold">Available for Global Projects</span>
          <span className="text-zinc-500">•</span>
          <span>AI Marketing Designer</span>
        </motion.div>

        {/* Name Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-4"
        >
          <div className="text-xs uppercase tracking-widest text-zinc-500 mb-3 font-medium">
            AI Content Creator & Marketing Designer
          </div>
          <h1 className="font-extrabold text-5xl sm:text-7xl md:text-8xl tracking-tight text-white leading-[1.05]">
            Soumya <span className="text-white">Lanjewar</span>
          </h1>
        </motion.div>

        {/* Title Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-6 flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-zinc-400"
        >
          <span className="pill">
            AI Video Production
          </span>
          <span className="pill">
            Commercial Advertising
          </span>
          <span className="pill">
            Visual Storytelling
          </span>
        </motion.div>

        {/* Dynamic Tagline Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="h-14 sm:h-16 flex items-center justify-center mb-6"
        >
          <div className="relative px-6 py-2.5 rounded-full glass-card border border-white/10">
            <span className="text-base sm:text-xl font-bold tracking-tight text-white">
              “{dynamicTaglines[taglineIndex]}”
            </span>
          </div>
        </motion.div>

        {/* Professional Intro Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-2xl text-zinc-400 text-sm sm:text-base sm:leading-relaxed mb-10 text-center font-normal"
        >
          Turning Ideas Into AI Reality. Specializing in high-end AI visuals, cinematic video campaigns, 
          hyper-converting product advertisements, and unforgettable brand identities.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mb-16"
        >
          <button
            id="hero-btn-view-portfolio"
            onClick={() => scrollTo('projects')}
            className="btn-primary w-full sm:w-auto gap-2 group text-sm"
          >
            <span>View Portfolio</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            id="hero-btn-contact-me"
            onClick={() => scrollTo('contact')}
            className="btn-secondary w-full sm:w-auto gap-2 text-sm"
          >
            <span>Contact Me</span>
          </button>
        </motion.div>

        {/* Live Counters Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl"
        >
          {heroStats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl glass-card glass-card-hover text-center flex flex-col items-center justify-center group"
            >
              <div className="flex items-baseline justify-center gap-0.5 mb-1">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-blue-400 font-bold text-lg sm:text-xl">{stat.suffix}</span>
              </div>
              <span className="text-xs text-zinc-400 font-medium leading-tight">{stat.label}</span>
            </div>
          ))}
        </motion.div>

      </div>

      {/* Down indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-12 text-slate-500 hover:text-cyan-400 cursor-pointer transition-colors z-10"
        onClick={() => scrollTo('about')}
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Layers, Sliders, Maximize2, Check, Copy, Package, ShieldCheck, ArrowUpRight, Zap } from 'lucide-react';
import { aiProductShots } from '../data/portfolioData';
import { AIProductShot } from '../types';

interface AIProductStudioProps {
  onSelectProduct?: (productShot: AIProductShot) => void;
  onInquireProduct?: (productTitle: string) => void;
}

export default function AIProductStudio({ onSelectProduct, onInquireProduct }: AIProductStudioProps) {
  const [activeShot, setActiveShot] = useState<AIProductShot>(aiProductShots[0]);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [zoomActive, setZoomActive] = useState(false);

  const handleCopyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2500);
  };

  return (
    <section id="product-studio" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Background ambient gradient */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[550px] h-[550px] bg-blue-600/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="pill mb-4 inline-flex items-center gap-2">
              <Package className="w-3.5 h-3.5 text-blue-400" />
              <span>Zero-Cost Virtual Photoshoots</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              AI Product Studio
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mt-3">
              Hyper-realistic 8K commercial product staging, liquid splash dynamics, and studio lighting without physical sets, cameras, or location rentals.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-full glass-card border border-white/15 text-xs text-zinc-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Commercial Ready · 8K Master Files</span>
            </div>
          </div>
        </div>

        {/* Interactive Staging Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Visual Staging Screen (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-3xl glass-card border border-white/20 overflow-hidden group bg-zinc-950">
              <motion.img
                key={activeShot.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: zoomActive ? 1.25 : 1 }}
                transition={{ duration: 0.4 }}
                src={activeShot.image}
                alt={activeShot.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  zoomActive ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={() => setZoomActive(!zoomActive)}
              />

              {/* Ambient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              {/* Top status bar */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                <span className="pill text-[11px] bg-black/70 backdrop-blur-md border-white/25 text-white font-medium">
                  {activeShot.category}
                </span>

                <button
                  id="btn-toggle-zoom"
                  onClick={() => setZoomActive(!zoomActive)}
                  className="pointer-events-auto p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-zinc-300 hover:text-white hover:border-white/40 transition-all cursor-pointer"
                  title="Toggle 8K Macro Detail Zoom"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom detail pill */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2 pointer-events-none">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-400 block font-medium">
                    {activeShot.brand}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {activeShot.title}
                  </h3>
                </div>

                <span className="text-[10px] px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 font-mono">
                  {activeShot.dimensions}
                </span>
              </div>
            </div>

            {/* Thumbnail Carousel Bar */}
            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {aiProductShots.map((shot) => {
                const isActive = activeShot.id === shot.id;
                return (
                  <button
                    key={shot.id}
                    id={`thumb-shot-${shot.id}`}
                    onClick={() => {
                      setActiveShot(shot);
                      setZoomActive(false);
                    }}
                    className={`relative aspect-[16/10] rounded-2xl overflow-hidden glass-card transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'ring-2 ring-white border-transparent shadow-[0_0_16px_rgba(255,255,255,0.2)]'
                        : 'opacity-60 hover:opacity-100 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <img
                      src={shot.image}
                      alt={shot.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technical Specs & Prompt Breakdown (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 sm:p-7 rounded-3xl glass-card border border-white/15 space-y-6">
              
              {/* Active Product Title & Brand */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs uppercase tracking-widest text-blue-400 font-semibold">
                    Virtual Photoshoot Spec
                  </span>
                  <span className="pill text-[10px] bg-white/[0.05]">
                    {activeShot.renderEngine}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {activeShot.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Commissioned for <span className="text-white font-medium">{activeShot.brand}</span>
                </p>
              </div>

              {/* Environmental & Lighting Matrix */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl glass-card-subtle">
                  <span className="text-[10px] uppercase tracking-wider text-zinc-500 block mb-1">
                    Lighting Archetype
                  </span>
                  <span className="text-xs font-semibold text-zinc-200">
                    {activeShot.lightingStyle}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl glass-card-subtle">
                  <span className="text-[10px] uppercase tracking-wider text-zinc-500 block mb-1">
                    Environment Staging
                  </span>
                  <span className="text-xs font-semibold text-zinc-200">
                    {activeShot.environment}
                  </span>
                </div>
              </div>

              {/* Prompt Syntax Inspection */}
              <div className="p-4 rounded-2xl glass-card-subtle border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-zinc-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    <span>Prompt Architecture</span>
                  </span>
                  <button
                    id="btn-copy-product-prompt"
                    onClick={() => handleCopyPrompt(activeShot.promptSnippet)}
                    className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedPrompt ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Prompt</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-zinc-300 font-mono bg-black/40 p-3 rounded-xl border border-white/5 leading-relaxed">
                  "{activeShot.promptSnippet}"
                </p>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-zinc-500 block">
                  Material & Style Tags
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeShot.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="pill text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct CTA */}
              <div className="pt-2">
                <button
                  id="btn-inquire-product-shot"
                  onClick={() => {
                    if (onInquireProduct) {
                      onInquireProduct(activeShot.title);
                    } else {
                      const contactEl = document.getElementById('contact');
                      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="btn-primary w-full text-xs py-3 gap-2"
                >
                  <span>Request AI Product Photoshoot</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

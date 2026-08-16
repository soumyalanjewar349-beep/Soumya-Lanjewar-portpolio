import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Video, Sparkles, TrendingUp, Share2, Package, Film, ArrowRight, Zap, Target, Cpu, Check } from 'lucide-react';
import { specializations } from '../data/portfolioData';

const iconMap: Record<string, ReactNode> = {
  Video: <Video className="w-5 h-5 text-blue-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-purple-400" />,
  TrendingUp: <TrendingUp className="w-5 h-5 text-emerald-400" />,
  Share2: <Share2 className="w-5 h-5 text-amber-400" />,
  Package: <Package className="w-5 h-5 text-indigo-400" />,
  Film: <Film className="w-5 h-5 text-sky-400" />,
};

const workflowSteps = [
  {
    step: "01",
    title: "Brand Strategy & Prompt Architecture",
    desc: "Deconstruct your campaign objectives, target audience psychology, and establish precision generative prompt tokens and LoRA styles."
  },
  {
    step: "02",
    title: "Multi-Model AI Synthesis",
    desc: "Generate hundreds of high-potential visual iterations across Midjourney v6, Flux, Runway Gen-3, and Kling AI."
  },
  {
    step: "03",
    title: "8K Post-Production & Color Grading",
    desc: "Refine compositions in Photoshop & After Effects with custom typography, packshot alignment, lossless upscaling, and motion pacing."
  },
  {
    step: "04",
    title: "Omni-Channel Conversion Delivery",
    desc: "Deliver optimized multi-aspect ratio assets (9:16, 1:1, 16:9) ready for paid media deployment and viral organic growth."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="pill mb-4 inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-blue-400" />
            <span>Creative AI Vision</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Reimagining Digital Advertising Through Generative Mastery
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            I combine rigorous marketing strategy with cutting-edge AI generative models to help brands produce commercial-grade visual assets in hours instead of months.
          </p>
        </div>

        {/* Core Specializations Grid (6 items) */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mb-1 font-medium">Core Capabilities</div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                AI Specializations
              </h3>
            </div>
            <span className="pill">
              6 Core Domains
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specializations.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative p-6 sm:p-7 rounded-3xl glass-card glass-card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-5 group-hover:scale-105 group-hover:border-white/30 transition-all duration-300">
                    {iconMap[spec.icon] || <Sparkles className="w-5 h-5 text-blue-400" />}
                  </div>

                  <h4 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-zinc-200 transition-colors">
                    {spec.title}
                  </h4>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {spec.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-400 font-medium">
                  <span className="flex items-center gap-1.5 text-blue-400">
                    <Check className="w-3.5 h-3.5" /> High Commercial ROAS
                  </span>
                  <span className="text-[11px] text-zinc-500">0{index + 1}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Workflow Pipeline */}
        <div className="p-8 sm:p-10 lg:p-12 rounded-3xl glass-card relative overflow-hidden">
          <div className="max-w-3xl mb-10">
            <div className="text-xs uppercase tracking-widest text-zinc-500 mb-2 font-medium">The Production Pipeline</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
              How Ideas Transform Into Photorealistic Commercial Reality
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Eliminating the overhead of studio rentals, set construction, and multi-week render farms with a frictionless AI-first design pipeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step, idx) => (
              <div key={idx} className="relative p-5 rounded-2xl glass-card-subtle hover:border-white/30 transition-all">
                <span className="font-extrabold text-2xl sm:text-3xl text-zinc-600 mb-2 block">
                  {step.step}
                </span>
                <h4 className="font-semibold text-white text-base mb-2">{step.title}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

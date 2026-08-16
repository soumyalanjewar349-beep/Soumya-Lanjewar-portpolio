import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Award, Trophy, TrendingUp, Mic, Star, Sparkles, CheckCircle2, Quote } from 'lucide-react';
import { achievementsData, testimonialsData } from '../data/portfolioData';

const iconMap: Record<string, ReactNode> = {
  Award: <Award className="w-5 h-5 text-amber-400" />,
  Trophy: <Trophy className="w-5 h-5 text-blue-400" />,
  TrendingUp: <TrendingUp className="w-5 h-5 text-emerald-400" />,
  Mic: <Mic className="w-5 h-5 text-purple-400" />
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/3 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="pill mb-4 inline-flex items-center gap-2">
            <Award className="w-3 h-3 text-blue-400" />
            <span>Honors & Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Certifications & Highlights
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            Demonstrated mastery across international AI benchmarks, curator galleries, and multi-million impression campaigns.
          </p>
        </div>

        {/* 4 Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {achievementsData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="p-7 rounded-3xl glass-card glass-card-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                    {iconMap[item.iconName] || <Award className="w-5 h-5 text-blue-400" />}
                  </div>
                  <span className="pill">
                    {item.badgeText}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">
                  {item.title}
                </h3>
                <span className="text-xs text-zinc-400 block mb-3 font-medium">
                  {item.issuer} · {item.year}
                </span>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-2 text-xs text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span className="font-medium">Verified Industry Credential</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Testimonials */}
        <div className="p-8 sm:p-12 rounded-3xl glass-card">
          <div className="max-w-3xl mb-10">
            <div className="text-xs uppercase tracking-widest text-zinc-500 mb-2 font-medium">
              Client Feedback
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">
              What Founders & Creative Directors Say
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialsData.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-2xl glass-card-subtle hover:border-white/30 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Star Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6 italic">
                    "{t.feedback}"
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white">{t.name}</h4>
                    <span className="text-[11px] text-zinc-400 block">{t.role}, {t.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
